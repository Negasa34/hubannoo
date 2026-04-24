import { NextRequest, NextResponse } from 'next/server'
import { verifyToken, extractBearerToken } from '@/lib/jwt'
import type { JwtPayload } from '@/lib/jwt'

// ─── Auth Middleware ───────────────────────────────────────────────
// Use this in protected API routes to verify the JWT token.
//
// Usage in API route:
//   import { authenticate } from '@/lib/auth-middleware'
//
//   export async function GET(request: NextRequest) {
//     const auth = authenticate(request)
//     if (!auth) return auth.response
//     const { userId, email, username } = auth.payload
//     // ... proceed with authenticated logic
//   }

interface AuthResult {
  payload: JwtPayload
}

interface AuthFailure {
  response: NextResponse
}

export function authenticate(
  request: NextRequest
): AuthResult | AuthFailure | null {
  // 1. Extract token from Authorization header or cookie
  const authHeader = request.headers.get('authorization')
  const cookieToken = request.cookies.get('auth-token')?.value
  const token = extractBearerToken(authHeader) || cookieToken

  if (!token) {
    return {
      response: NextResponse.json(
        {
          success: false,
          message: 'Authentication required',
          errors: { auth: ['No token provided. Please log in.'] },
        },
        { status: 401 }
      ),
    }
  }

  // 2. Verify JWT token
  const payload = verifyToken(token)

  if (!payload) {
    return {
      response: NextResponse.json(
        {
          success: false,
          message: 'Invalid or expired token',
          errors: { auth: ['Your session has expired. Please log in again.'] },
        },
        { status: 401 }
      ),
    }
  }

  return { payload }
}
