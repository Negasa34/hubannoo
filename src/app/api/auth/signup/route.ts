import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { db } from '@/lib/db'
import { hashPassword, signToken } from '@/lib/jwt'

// ─── Input Validation Schema ──────────────────────────────────────
const signupSchema = z.object({
  username: z
    .string()
    .min(3, 'Username must be at least 3 characters')
    .max(30, 'Username must be at most 30 characters')
    .regex(/^[a-zA-Z0-9_]+$/, 'Username can only contain letters, numbers, and underscores'),
  email: z.string().email('Please enter a valid email address'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number'),
  languagePreference: z.enum(['or', 'en', 'am']).optional().default('en'),
})

// ─── POST /api/auth/signup ────────────────────────────────────────
export async function POST(request: NextRequest) {
  try {
    // 1. Parse and validate request body
    const body = await request.json()
    const result = signupSchema.safeParse(body)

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

    const { username, email, password, languagePreference } = result.data

    // 2. Check if user already exists
    const existingUser = await db.user.findFirst({
      where: {
        OR: [{ email }, { username }],
      },
    })

    if (existingUser) {
      const field = existingUser.email === email ? 'email' : 'username'
      return NextResponse.json(
        {
          success: false,
          message: `An account with this ${field} already exists`,
          errors: { [field]: [`This ${field} is already taken`] },
        },
        { status: 409 }
      )
    }

    // 3. Hash password with bcrypt
    const passwordHash = await hashPassword(password)

    // 4. Create user in database
    const user = await db.user.create({
      data: {
        username,
        email,
        passwordHash,
        languagePreference,
      },
      select: {
        id: true,
        username: true,
        email: true,
        languagePreference: true,
        createdAt: true,
      },
    })

    // 5. Generate JWT token
    const { token, expiresIn } = signToken({
      userId: user.id,
      email: user.email,
      username: user.username,
    })

    // 6. Set HTTP-only cookie with JWT
    const response = NextResponse.json(
      {
        success: true,
        message: 'Account created successfully',
        user,
        token,
        expiresIn,
      },
      { status: 201 }
    )

    response.cookies.set('auth-token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60, // 7 days in seconds
      path: '/',
    })

    return response
  } catch (error) {
    console.error('[AUTH] Signup error:', error)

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
