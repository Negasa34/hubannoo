'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import {
  Eye,
  EyeOff,
  UserPlus,
  LogIn,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Shield,
  Lock,
  Mail,
  User,
  Globe,
} from 'lucide-react'
import { useAuthStore, type User } from '@/stores/auth-store'

// ─── Types ─────────────────────────────────────────────────────────
type AuthMode = 'login' | 'signup'

interface AuthFormProps {
  defaultMode?: AuthMode
  onSuccess?: () => void
  compact?: boolean
}

interface FormErrors {
  [key: string]: string[]
}

// ─── Password Strength Indicator ───────────────────────────────────
function PasswordStrength({ password }: { password: string }) {
  const checks = [
    { label: '8+ characters', pass: password.length >= 8 },
    { label: 'Uppercase', pass: /[A-Z]/.test(password) },
    { label: 'Lowercase', pass: /[a-z]/.test(password) },
    { label: 'Number', pass: /[0-9]/.test(password) },
  ]

  const strength = checks.filter((c) => c.pass).length
  const color =
    strength <= 1
      ? 'bg-red-500'
      : strength <= 2
        ? 'bg-amber-500'
        : strength <= 3
          ? 'bg-blue-500'
          : 'bg-emerald-500'

  const label =
    strength <= 1
      ? 'Weak'
      : strength <= 2
        ? 'Fair'
        : strength <= 3
          ? 'Good'
          : 'Strong'

  if (!password) return null

  return (
    <div className="space-y-2 mt-2">
      <div className="flex gap-1">
        {[1, 2, 3, 4].map((level) => (
          <div
            key={level}
            className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
              strength >= level ? color : 'bg-muted'
            }`}
          />
        ))}
        <span
          className={`text-xs ml-2 font-medium ${
            strength >= 3 ? 'text-emerald-600' : strength >= 2 ? 'text-amber-600' : 'text-red-600'
          }`}
        >
          {label}
        </span>
      </div>
      <div className="grid grid-cols-2 gap-1">
        {checks.map((check) => (
          <div
            key={check.label}
            className={`flex items-center gap-1 text-xs transition-colors ${
              check.pass ? 'text-emerald-600' : 'text-muted-foreground'
            }`}
          >
            {check.pass ? (
              <CheckCircle2 className="h-3 w-3" />
            ) : (
              <div className="h-3 w-3 rounded-full border border-muted-foreground/30" />
            )}
            {check.label}
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Error Display ─────────────────────────────────────────────────
function ErrorAlert({ errors }: { errors: FormErrors }) {
  const allErrors = Object.values(errors).flat()
  if (allErrors.length === 0) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-lg p-3"
    >
      <div className="flex items-center gap-2 text-red-700 dark:text-red-400">
        <AlertCircle className="h-4 w-4 shrink-0" />
        <span className="text-sm font-medium">
          {allErrors[0]}
        </span>
      </div>
    </motion.div>
  )
}

// ─── Main Auth Form Component ─────────────────────────────────────
export function AuthForm({ defaultMode = 'login', onSuccess, compact = false }: AuthFormProps) {
  const [mode, setMode] = useState<AuthMode>(defaultMode)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState<FormErrors>({})
  const [successMessage, setSuccessMessage] = useState('')

  const { login } = useAuthStore()

  // ── Form State ──
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    languagePreference: 'en' as 'or' | 'en' | 'am',
  })

  // ── Update field ──
  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => {
      const next = { ...prev }
      delete next[field]
      return next
    })
  }

  // ── Handle Submit ──
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setErrors({})
    setSuccessMessage('')

    try {
      if (mode === 'signup') {
        // Client-side validation
        if (formData.password !== formData.confirmPassword) {
          setErrors({ confirmPassword: ['Passwords do not match'] })
          setIsSubmitting(false)
          return
        }

        const res = await fetch('/api/auth/signup', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            username: formData.username,
            email: formData.email,
            password: formData.password,
            languagePreference: formData.languagePreference,
          }),
        })

        const data = await res.json()

        if (!data.success) {
          setErrors(data.errors || { general: [data.message] })
          return
        }

        // Auto-login after signup
        login(data.user, data.token)
        setSuccessMessage('Account created! Welcome aboard.')
        onSuccess?.()
      } else {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: formData.email,
            password: formData.password,
          }),
        })

        const data = await res.json()

        if (!data.success) {
          setErrors(data.errors || { general: [data.message] })
          return
        }

        login(data.user, data.token)
        setSuccessMessage('Welcome back!')
        onSuccess?.()
      }
    } catch {
      setErrors({ general: ['Network error. Please try again.'] })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <Tabs
        value={mode}
        onValueChange={(v) => {
          setMode(v as AuthMode)
          setErrors({})
          setSuccessMessage('')
        }}
      >
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="login" className="flex items-center gap-2">
            <LogIn className="h-4 w-4" />
            Login
          </TabsTrigger>
          <TabsTrigger value="signup" className="flex items-center gap-2">
            <UserPlus className="h-4 w-4" />
            Sign Up
          </TabsTrigger>
        </TabsList>

        {/* ── LOGIN TAB ── */}
        <TabsContent value="login">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="h-5 w-5 text-primary" />
                Welcome Back
              </CardTitle>
              <CardDescription>
                Sign in to access your career guidance results
              </CardDescription>
            </CardHeader>
            <form onSubmit={handleSubmit}>
              <CardContent className="space-y-4">
                <AnimatePresence>
                  {Object.keys(errors).length > 0 && (
                    <ErrorAlert errors={errors} />
                  )}
                </AnimatePresence>

                <div className="space-y-2">
                  <Label htmlFor="login-email" className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    Email
                  </Label>
                  <Input
                    id="login-email"
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    required
                    autoComplete="email"
                    className="h-11"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="login-password" className="flex items-center gap-2">
                    <Shield className="h-4 w-4 text-muted-foreground" />
                    Password
                  </Label>
                  <div className="relative">
                    <Input
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter your password"
                      value={formData.password}
                      onChange={(e) => updateField('password', e.target.value)}
                      required
                      autoComplete="current-password"
                      className="h-11 pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                      tabIndex={-1}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                <AnimatePresence>
                  {successMessage && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2 text-emerald-600 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 rounded-lg p-3"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                      <span className="text-sm font-medium">{successMessage}</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </CardContent>

              <CardFooter>
                <Button
                  type="submit"
                  className="w-full h-11"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Signing in...
                    </>
                  ) : (
                    <>
                      <LogIn className="h-4 w-4 mr-2" />
                      Sign In
                    </>
                  )}
                </Button>
              </CardFooter>
            </form>
          </Card>
        </TabsContent>

        {/* ── SIGNUP TAB ── */}
        <TabsContent value="signup">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <UserPlus className="h-5 w-5 text-primary" />
                Create Account
              </CardTitle>
              <CardDescription>
                Join to save your quiz results and track your career path
              </CardDescription>
            </CardHeader>
            <form onSubmit={handleSubmit}>
              <CardContent className="space-y-4">
                <AnimatePresence>
                  {Object.keys(errors).length > 0 && (
                    <ErrorAlert errors={errors} />
                  )}
                </AnimatePresence>

                <div className="space-y-2">
                  <Label htmlFor="signup-username" className="flex items-center gap-2">
                    <User className="h-4 w-4 text-muted-foreground" />
                    Username
                  </Label>
                  <Input
                    id="signup-username"
                    type="text"
                    placeholder="cool_student"
                    value={formData.username}
                    onChange={(e) => updateField('username', e.target.value)}
                    required
                    minLength={3}
                    maxLength={30}
                    autoComplete="username"
                    className="h-11"
                  />
                  <p className="text-xs text-muted-foreground">
                    3-30 characters. Letters, numbers, and underscores only.
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="signup-email" className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    Email
                  </Label>
                  <Input
                    id="signup-email"
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    required
                    autoComplete="email"
                    className="h-11"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="signup-password" className="flex items-center gap-2">
                    <Shield className="h-4 w-4 text-muted-foreground" />
                    Password
                  </Label>
                  <div className="relative">
                    <Input
                      id="signup-password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Create a strong password"
                      value={formData.password}
                      onChange={(e) => updateField('password', e.target.value)}
                      required
                      minLength={8}
                      autoComplete="new-password"
                      className="h-11 pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                      tabIndex={-1}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                  <PasswordStrength password={formData.password} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="signup-confirm" className="flex items-center gap-2">
                    <Shield className="h-4 w-4 text-muted-foreground" />
                    Confirm Password
                  </Label>
                  <div className="relative">
                    <Input
                      id="signup-confirm"
                      type={showConfirmPassword ? 'text' : 'password'}
                      placeholder="Confirm your password"
                      value={formData.confirmPassword}
                      onChange={(e) =>
                        updateField('confirmPassword', e.target.value)
                      }
                      required
                      autoComplete="new-password"
                      className={`h-11 pr-10 ${
                        formData.confirmPassword &&
                        formData.password !== formData.confirmPassword
                          ? 'border-red-500 focus-visible:ring-red-500'
                          : ''
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                      tabIndex={-1}
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <Globe className="h-4 w-4 text-muted-foreground" />
                    Language Preference
                  </Label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { value: 'en', label: 'English' },
                      { value: 'or', label: 'Afaan Oromoo' },
                      { value: 'am', label: 'አማርኛ' },
                    ].map((lang) => (
                      <button
                        key={lang.value}
                        type="button"
                        onClick={() =>
                          updateField('languagePreference', lang.value)
                        }
                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-all border ${
                          formData.languagePreference === lang.value
                            ? 'bg-primary text-primary-foreground border-primary'
                            : 'bg-background border-border hover:bg-accent'
                        }`}
                      >
                        {lang.label}
                      </button>
                    ))}
                  </div>
                </div>

                <AnimatePresence>
                  {successMessage && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2 text-emerald-600 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 rounded-lg p-3"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                      <span className="text-sm font-medium">{successMessage}</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </CardContent>

              <CardFooter>
                <Button
                  type="submit"
                  className="w-full h-11"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Creating account...
                    </>
                  ) : (
                    <>
                      <UserPlus className="h-4 w-4 mr-2" />
                      Create Account
                    </>
                  )}
                </Button>
              </CardFooter>
            </form>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
