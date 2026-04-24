import { create } from 'zustand'

// ─── Types ─────────────────────────────────────────────────────────
export interface User {
  id: string
  username: string
  email: string
  languagePreference: string
  createdAt: string
  _count?: { quizResults: number }
}

interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null

  // Actions
  setUser: (user: User | null) => void
  setToken: (token: string | null) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  login: (user: User, token: string) => void
  logout: () => void
  hydrate: () => Promise<void>
}

// ─── Store ─────────────────────────────────────────────────────────
export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: true,
  error: null,

  setUser: (user) =>
    set({
      user,
      isAuthenticated: !!user,
    }),

  setToken: (token) => set({ token }),

  setLoading: (isLoading) => set({ isLoading }),

  setError: (error) => set({ error }),

  login: (user, token) => {
    // Store token in localStorage for client-side API calls
    if (typeof window !== 'undefined') {
      localStorage.setItem('auth-token', token)
    }
    set({
      user,
      token,
      isAuthenticated: true,
      error: null,
    })
  },

  logout: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('auth-token')
    }
    set({
      user: null,
      token: null,
      isAuthenticated: false,
      error: null,
    })
  },

  // Check existing session on app load
  hydrate: async () => {
    set({ isLoading: true })
    try {
      const storedToken =
        typeof window !== 'undefined'
          ? localStorage.getItem('auth-token')
          : null

      if (!storedToken) {
        set({ isLoading: false })
        return
      }

      const res = await fetch('/api/auth/me', {
        headers: {
          Authorization: `Bearer ${storedToken}`,
        },
      })

      const data = await res.json()

      if (data.success && data.user) {
        set({
          user: data.user,
          token: storedToken,
          isAuthenticated: true,
        })
      } else {
        // Token is invalid/expired — clear it
        localStorage.removeItem('auth-token')
      }
    } catch {
      localStorage.removeItem('auth-token')
    } finally {
      set({ isLoading: false })
    }
  },
}))

// ─── Helper: Get auth headers for client-side fetch ───────────────
export function getAuthHeaders(): Record<string, string> {
  const token =
    typeof window !== 'undefined'
      ? localStorage.getItem('auth-token')
      : null

  return token
    ? { Authorization: `Bearer ${token}` }
    : {}
}
