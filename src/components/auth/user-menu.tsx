'use client'

import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Badge } from '@/components/ui/badge'
import {
  LogOut,
  User,
  BarChart3,
  Settings,
  ChevronDown,
  Shield,
} from 'lucide-react'
import { useAuthStore, getAuthHeaders } from '@/stores/auth-store'

// ─── User Menu (shown when logged in) ─────────────────────────────
export function UserMenu() {
  const { user, logout, isAuthenticated } = useAuthStore()
  const router = useRouter()

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/me', {
        method: 'POST',
        headers: getAuthHeaders(),
      })
    } catch {
      // Continue with client-side logout even if API call fails
    }
    logout()
    router.refresh()
  }

  if (!isAuthenticated || !user) return null

  // Get initials from username
  const initials = user.username
    .slice(0, 2)
    .toUpperCase()

  const langLabels: Record<string, string> = {
    en: 'EN',
    or: 'OR',
    am: 'AM',
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-auto py-1.5 px-2 gap-2">
          <Avatar className="h-8 w-8">
            <AvatarFallback className="bg-primary text-primary-foreground text-xs font-bold">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="hidden sm:flex flex-col items-start">
            <span className="text-sm font-medium leading-tight">
              {user.username}
            </span>
            <span className="text-xs text-muted-foreground leading-tight">
              {user.email}
            </span>
          </div>
          <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-64">
        {/* User info header */}
        <div className="px-2 py-1.5">
          <div className="flex items-center gap-2">
            <Avatar className="h-9 w-9">
              <AvatarFallback className="bg-primary text-primary-foreground text-xs font-bold">
                {initials}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{user.username}</p>
              <p className="text-xs text-muted-foreground truncate">
                {user.email}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 mt-2">
            <Badge variant="secondary" className="text-xs">
              <Shield className="h-3 w-3 mr-1" />
              Verified
            </Badge>
            <Badge variant="outline" className="text-xs">
              {langLabels[user.languagePreference] || user.languagePreference}
            </Badge>
            {user._count && user._count.quizResults > 0 && (
              <Badge variant="outline" className="text-xs">
                <BarChart3 className="h-3 w-3 mr-1" />
                {user._count.quizResults} quiz{user._count.quizResults > 1 ? 'zes' : ''}
              </Badge>
            )}
          </div>
        </div>

        <DropdownMenuSeparator />

        <DropdownMenuItem className="cursor-pointer">
          <User className="h-4 w-4 mr-2" />
          Profile
        </DropdownMenuItem>

        <DropdownMenuItem className="cursor-pointer">
          <BarChart3 className="h-4 w-4 mr-2" />
          Quiz Results
        </DropdownMenuItem>

        <DropdownMenuItem className="cursor-pointer">
          <Settings className="h-4 w-4 mr-2" />
          Settings
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          onClick={handleLogout}
          className="cursor-pointer text-red-600 dark:text-red-400 focus:text-red-600 dark:focus:text-red-400"
        >
          <LogOut className="h-4 w-4 mr-2" />
          Sign Out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

// ─── Auth Buttons (shown when logged out) ─────────────────────────
export function AuthButtons({
  onLoginClick,
  onSignupClick,
}: {
  onLoginClick?: () => void
  onSignupClick?: () => void
}) {
  return (
    <div className="flex items-center gap-2">
      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
        <Button variant="ghost" size="sm" onClick={onLoginClick}>
          <LogOut className="h-4 w-4 mr-1.5 rotate-180" />
          Sign In
        </Button>
      </motion.div>
      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
        <Button size="sm" onClick={onSignupClick}>
          <User className="h-4 w-4 mr-1.5" />
          Sign Up
        </Button>
      </motion.div>
    </div>
  )
}
