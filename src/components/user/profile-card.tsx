import { useEffect, useRef, useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { Coins, LogOut } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { Navii } from '@usenavii/react'
import { useQuery } from 'convex/react'
import { api } from '../../../convex/_generated/api'
import { useAuth } from '#/context/auth.context'
import { authClient } from '#/lib/auth-client'

export const ProfileCard = () => {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const { data: session } = authClient.useSession()
  const tokenCount = useQuery(api.tokens.getTokenCount)
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  useEffect(() => {
    if (!isOpen) return

    function handleClickOutside(event: MouseEvent) {
      if (!menuRef.current?.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') setIsOpen(false)
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen])

  const handleLogout = async () => {
    setIsLoggingOut(true)
    await authClient.signOut()
    setIsOpen(false)
    navigate({ to: '/' })
  }

  return (
    <div ref={menuRef} className="relative flex items-center gap-2 text-sm">
      <button
        type="button"
        onClick={() => setIsOpen((previous) => !previous)}
        className="rounded-full transition-transform duration-(--duration-base) hover:scale-105"
        aria-label="Open profile menu"
        aria-expanded={isOpen}
        aria-haspopup="menu"
      >
        <Navii
          seed={user?.id ?? 'guest'}
          size={32}
          title="Profile"
          className="rounded-full"
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.96 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="absolute right-0 top-full z-(--z-dropdown) mt-3 w-60 origin-top-right rounded-overlay border border-border bg-surface p-2 shadow-popover flex flex-col gap-1"
            role="menu"
          >
            <div className="flex items-center gap-3 p-2">
              <Navii
                seed={user?.id ?? 'guest'}
                size={48}
                title="Profile"
                className="rounded-full border border-border"
              />
              <div className="flex flex-col overflow-hidden">
                <span className="truncate text-sm font-medium">
                  {session?.user.name}
                </span>
                <span className="truncate text-xs text-secondary">
                  {session?.user.email}
                </span>
              </div>
            </div>
            <div className="flex w-full items-center gap-2 rounded-control border-t border-border px-3 py-2 text-left text-sm text-primary">
              <span className="flex items-center gap-1">
                <Coins size={16} />
                AI Token
              </span>
              <span className="ml-auto font-medium tabular-nums">
                {tokenCount ?? '—'}
              </span>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="flex w-full items-center gap-2 rounded-control px-3 py-2 text-left text-sm text-danger transition-colors hover:bg-danger-soft disabled:cursor-not-allowed disabled:opacity-60"
              role="menuitem"
            >
              <LogOut size={16} />
              {isLoggingOut ? 'Logging out…' : 'Log out'}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
