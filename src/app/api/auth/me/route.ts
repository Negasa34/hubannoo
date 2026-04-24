import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { verifyToken, extractBearerToken } from '@/lib/jwt'

// ─── GET /api/auth/me ─────────────────────────────────────────────
// Verifies the JWT token and returns the current authenticated user.
// Supports two methods of token delivery:
//   1. Authorization: Bearer <token> header
//   2. auth-token HTTP-only cookie (set on login/signup)
export async function GET(request: NextRequest) {
  try {
    // 1. Extract token from Authorization header or cookie
    const authHeader = request.headers.get('authorization')
    const cookieToken = request.cookies.get('auth-token')?.value
    const token = extractBearerToken(authHeader) || cookieToken

    if (!token) {
      return NextResponse.json(
        {
          success: false,
          message: 'Authentication required',
          errors: { auth: ['No token provided. Please log in.'] },
        },
        { status: 401 }
      )
    }

    // 2. Verify JWT token
    const payload = verifyToken(token)

    if (!payload) {
      return NextResponse.json(
        {
          success: false,
          message: 'Invalid or expired token',
          errors: { auth: ['Your session has expired. Please log in again.'] },
        },
        { status: 401 }
      )
    }

    // 3. Fetch user from database (token could be valid but user deleted)
    const user = await db.user.findUnique({
      where: { id: payload.userId },
      select: {
        id: true,
        username: true,
        email: true,
        languagePreference: true,
        createdAt: true,
        _count: {
          select: { quizResults: true },
        },
      },
    })

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: 'User not found',
          errors: { auth: ['Account no longer exists. Please sign up.'] },
        },
        { status: 401 }
      )
    }

    // 4. Return authenticated user data
    return NextResponse.json({
      success: true,
      message: 'Authentication verified',
      user,
    })
  } catch (error) {
    console.error('[AUTH] Verify error:', error)
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    )
  }
}

// ─── POST /api/auth/me (logout) ───────────────────────────────────
// Clears the auth cookie to log the user out
export async function POST(request: NextRequest) {
  const response = NextResponse.json(
    {
      success: true,
      message: 'Logged out successfully',
    },
    { status: 200 }
  )

  response.cookies.set('auth-token', '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 0,
    path: '/',
  })

  return response
}
