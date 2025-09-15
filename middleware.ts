import { NextRequest, NextResponse } from 'next/server'
import { logger } from './lib/logger'

// Generate unique request ID
function generateRequestId(): string {
  return `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}

// Extract client IP address
function getClientIP(request: NextRequest): string {
  return (
    request.headers.get('x-forwarded-for')?.split(',')[0] ||
    request.headers.get('x-real-ip') ||
    request.headers.get('cf-connecting-ip') ||
    'unknown'
  )
}

export function middleware(request: NextRequest) {
  const startTime = Date.now()
  const requestId = generateRequestId()
  const ip = getClientIP(request)
  const userAgent = request.headers.get('user-agent') || 'unknown'
  const method = request.method
  const url = request.url

  // Log incoming request
  logger.info('Incoming request', {
    requestId,
    method,
    url: request.nextUrl.pathname,
    userAgent,
    ip,
    referer: request.headers.get('referer') || 'direct'
  })

  // Clone the request to add custom headers
  const response = NextResponse.next()

  // Add request ID to response headers for client-side debugging
  response.headers.set('x-request-id', requestId)

  // Add security headers
  response.headers.set('x-frame-options', 'DENY')
  response.headers.set('x-content-type-options', 'nosniff')
  response.headers.set('referrer-policy', 'strict-origin-when-cross-origin')
  response.headers.set('permissions-policy', 'camera=(), microphone=(), geolocation=()')
  
  // Add CSP header for security
  const cspDirectives = [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' 'unsafe-eval' *.googletagmanager.com *.googleapis.com",
    "style-src 'self' 'unsafe-inline' fonts.googleapis.com",
    "font-src 'self' fonts.gstatic.com",
    "img-src 'self' data: *.googleusercontent.com",
    "connect-src 'self' *.googleapis.com *.google.com",
    "frame-src 'self' *.google.com"
  ]
  response.headers.set('content-security-policy', cspDirectives.join('; '))

  // Log response (this happens after the request is processed)
  const duration = Date.now() - startTime
  
  // We can't easily get the response status here in middleware,
  // so we'll log completion in API routes instead
  logger.debug('Request processed', {
    requestId,
    method,
    url: request.nextUrl.pathname,
    duration,
    ip
  })

  return response
}

// Configure which routes to apply middleware to
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
}

// API Request/Response logging helper
export function logApiRequest(method: string, path: string, userId?: string, requestId?: string) {
  logger.info('API Request', {
    method,
    path,
    userId,
    requestId,
    timestamp: new Date().toISOString()
  })
}

export function logApiResponse(
  method: string,
  path: string,
  statusCode: number,
  duration: number,
  userId?: string,
  requestId?: string,
  error?: string
) {
  const level = statusCode >= 400 ? 'error' : statusCode >= 300 ? 'warn' : 'info'
  
  logger[level]('API Response', {
    method,
    path,
    statusCode,
    duration,
    userId,
    requestId,
    error,
    timestamp: new Date().toISOString()
  })
}

// Performance monitoring
export class PerformanceMonitor {
  private static instance: PerformanceMonitor
  private metrics: Map<string, number[]> = new Map()

  static getInstance(): PerformanceMonitor {
    if (!PerformanceMonitor.instance) {
      PerformanceMonitor.instance = new PerformanceMonitor()
    }
    return PerformanceMonitor.instance
  }

  recordMetric(name: string, value: number) {
    if (!this.metrics.has(name)) {
      this.metrics.set(name, [])
    }
    
    const values = this.metrics.get(name)!
    values.push(value)
    
    // Keep only last 100 measurements
    if (values.length > 100) {
      values.shift()
    }

    // Log slow operations
    if (name.includes('db_query') && value > 1000) {
      logger.warn('Slow database query detected', {
        operation: name,
        duration: value
      })
    }

    if (name.includes('api_response') && value > 5000) {
      logger.warn('Slow API response detected', {
        operation: name,
        duration: value
      })
    }
  }

  getMetrics() {
    const summary: Record<string, { avg: number; min: number; max: number; count: number }> = {}
    
    for (const [name, values] of this.metrics.entries()) {
      if (values.length === 0) continue
      
      summary[name] = {
        avg: values.reduce((a, b) => a + b, 0) / values.length,
        min: Math.min(...values),
        max: Math.max(...values),
        count: values.length
      }
    }
    
    return summary
  }

  logMetricsSummary() {
    const summary = this.getMetrics()
    logger.info('Performance metrics summary', { metrics: summary })
  }
}

// Global performance monitor instance
export const performanceMonitor = PerformanceMonitor.getInstance()

// Log metrics summary every 5 minutes in production
if (process.env.NODE_ENV === 'production') {
  setInterval(() => {
    performanceMonitor.logMetricsSummary()
  }, 5 * 60 * 1000) // 5 minutes
}
