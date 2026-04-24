import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { db } from '@/lib/db'
import { verifyPassword, signToken } from '@/lib/jwt'

// ─── Input Validation Schema ──────────────────────────────────────
const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
})

// ─── POST /api/auth/login ─────────────────────────────────────────
export async function POST(request: NextRequest) {
  try {
    // 1. Parse and validate request body
    const body = await request.json()
    const result = loginSchema.safeParse(body)

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          message: 'Validation failed',
          errors: result.error.flatten().fieldErrors,
        },
        { status: 400 }
      )
    }

    const { email, password } = result.data

    // 2. Find user by email
    const user = await db.user.findUnique({
      where: { email },
      select: {
        id: true,
        username: true,
        email: true,
        passwordHash: true,
        languagePreference: true,
        createdAt: true,
      },
    })

    if (!user) {
      // Don't reveal whether the email exists (prevent user enumeration)
      return NextResponse.json(
        {
          success: false,
          message: 'Invalid email or password',
          errors: { credential: ['The email or password you entered is incorrect'] },
        },
        { status: 401 }
      )
    }

    // 3. Compare password with stored bcrypt hash
    const isPasswordValid = await verifyPassword(password, user.passwordHash)

    if (!isPasswordValid) {
      return NextResponse.json(
        {
          success: false,
          message: 'Invalid email or password',
          errors: { credential: ['The email or password you entered is incorrect'] },
        },
        { status: 401 }
      )
    }

    // 4. Generate JWT token
    const { token, expiresIn } = signToken({
      userId: user.id,
      email: user.email,
      username: user.username,
    })

    // 5. Return response (exclude passwordHash)
    const { passwordHash: _, ...userWithoutPassword } = user

    const response = NextResponse.json(
      {
        success: true,
        message: 'Login successful',
        user: userWithoutPassword,
        token,
        expiresIn,
      },
      { status: 200 }
    )

    // 6. Set HTTP-only cookie with JWT
    response.cookies.set('auth-token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60, // 7 days in seconds
      path: '/',
    })

    return response
  } catch (error) {
    console.error('[AUTH] Login error:', error)

    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { success: false, message: 'Invalid JSON in request body' },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    )
  }
}
