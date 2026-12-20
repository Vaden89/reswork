import { Link, useLocation, useNavigate } from '@tanstack/react-router'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { mobileMenu } from '#/data/constants/menu'
import { MobileNavLink } from './mobile-nav-link'
import { AnimatePresence, motion } from 'motion/react'
import { Button, buttonStyles } from '../common/button'
import { useAuth } from '#/context/auth.context'
import { authClient } from '#/lib/auth-client'

export const MobileMenu = () => {
  const { user } = useAuth()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const isAuthenticated = user?.type === 'authenticated'

  const listVariant = {
    animate: {
      transition: {
        delayChildren: 0.1,
        staggerChildren: 0.07,
      },
    },
    exit: {
      transition: {
        staggerChildren: 0.05,
        staggerDirection: -1,
      },
    },
  }

  const handleLogout = async () => {
    await authClient.signOut()
    navigate({ to: '/' })
    setIsMenuOpen(false)
  }

  return (
    <>
      <button
        type="button"
        aria-label="Toogle menu"
        aria-expanded={isMenuOpen}
        className="sm:hidden flex size-10 items-center justify-center rounded-control hover:bg-surface-hover"
        onClick={() => setIsMenuOpen((p) => !p)}
      >
        <Menu size={20} />
      </button>
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { delay: 0.2, duration: 0.5 } }}
            className="w-screen h-full bg-canvas fixed inset-0 flex flex-col justify-between p-4 z-(--z-overlay)"
          >
            <div className="w-full flex items-center justify-between">
              <Link to="/">
                <span className="text-heading-3 font-semibold">Reswork</span>
              </Link>
              <button
                type="button"
                aria-label="Close menu"
                className="flex size-10 items-center justify-center rounded-control hover:bg-surface-hover"
                onClick={() => setIsMenuOpen(false)}
              >
                <X size={24} />
              </button>
            </div>
            <motion.div
              variants={listVariant}
              initial="initial"
              animate="animate"
              exit="exit"
              className="flex flex-col gap-4"
            >
              {mobileMenu.map((link) => (
                <MobileNavLink
                  key={link.label}
                  link={link}
                  active={pathname === link.path}
                  onNavigate={() => setIsMenuOpen(false)}
                />
              ))}
            </motion.div>

            {isAuthenticated ? (
              <div className="border-t pt-5 border-border">
                <Button
                  text="Log out"
                  variants="danger"
                  size="lg"
                  onClick={handleLogout}
                  className="w-full"
                />
              </div>
            ) : (
              <GuestFooter onClick={() => setIsMenuOpen(false)} />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function GuestFooter({ onClick }: { onClick: () => void }) {
  return (
    <div className="flex flex-col gap-4 pt-5 pb-2 border-t border-border">
      <span className="eyebrow text-accent">
        Sync your resumes · Free AI tokens
      </span>
      <div className="flex items-center gap-3">
        <Link
          to="/sign-up"
          onClick={onClick}
          className={buttonStyles({ size: 'lg', className: 'flex-1' })}
        >
          Create account
        </Link>
        <Link
          to="/login"
          onClick={onClick}
          className={buttonStyles({
            variant: 'outline',
            size: 'lg',
            className: 'flex-1',
          })}
        >
          Log in
        </Link>
      </div>
    </div>
  )
}
