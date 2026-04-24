import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'

// ─── Configuration ─────────────────────────────────────────────────
const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret-change-in-production'
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d'
const BCRYPT_ROUNDS = 12

// ─── Types ─────────────────────────────────────────────────────────
export interface JwtPayload {
  userId: string
  email: string
  username: string
}

export interface AuthToken {
  token: string
  expiresIn: string
}

// ─── Password Hashing (bcrypt) ────────────────────────────────────
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, BCRYPT_ROUNDS)
}

export async function verifyPassword(
  password: string,
  hash: string
): Promise<boolean> {
  return bcrypt.compare(password, hash)
}

// ─── JWT Token Operations ─────────────────────────────────────────
export function signToken(payload: JwtPayload): AuthToken {
  const token = jwt.sign(payload, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN,
  })

  return {
    token,
    expiresIn: JWT_EXPIRES_IN,
  }
}

export function verifyToken(token: string): JwtPayload | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload
    return decoded
  } catch {
    return null
  }
}

// ─── Token Extraction Helper ──────────────────────────────────────
// Supports both "Bearer <token>" and raw token formats
export function extractBearerToken(authHeader: string | null): string | null {
  if (!authHeader) return null

  const parts = authHeader.split(' ')
  if (parts.length === 2 && parts[0] === 'Bearer') {
    return parts[1]
  }

  // Allow raw token without "Bearer" prefix
  return authHeader.trim() || null
}
