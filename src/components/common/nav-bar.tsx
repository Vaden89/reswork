import { Link, useRouterState } from '@tanstack/react-router'
import { ProfileCard } from '../user/profile-card'
import { desktopMenu } from '#/data/constants/menu'
import { MobileMenu } from '../nav/mobile-menu'
import { buttonStyles } from './button'
import { useAuth } from '#/context/auth.context'

export const NavBar = () => {
  const isResumeBuilderRoute = useRouterState({
    select: (state) =>
      state.matches.some((match) => match.routeId === '/builder/$id'),
  })

  return (
    <nav className="w-full border-b border-border">
      <div
        className={`${isResumeBuilderRoute ? 'w-full px-(--gutter)' : 'page-container'} h-nav flex items-center justify-between`}
      >
        <Link to="/" className="text-heading-3 font-semibold">
          Reswork
        </Link>
        <DesktopMenu />
        <div className="flex items-center gap-2 relative">
          <AuthActions />
          <MobileMenu />
        </div>
      </div>
    </nav>
  )
}

function AuthActions() {
  const { user, isLoading } = useAuth()

  if (isLoading) return null

  if (user?.type === 'authenticated') return <ProfileCard />

  return (
    <div className="hidden sm:flex items-center gap-4">
      <Link
        to="/login"
        className="nav-link text-sm text-secondary hover:text-primary"
      >
        Log in
      </Link>
      <Link to="/sign-up" className={buttonStyles({ size: 'sm' })}>
        Sign up
      </Link>
    </div>
  )
}

function DesktopMenu() {
  return (
    <div className="hidden sm:flex items-center gap-6 text-sm text-secondary">
      {desktopMenu.map((link) => (
        <Link
          key={link.label}
          to={link.path}
          className="nav-link hover:text-primary transition-colors"
          activeOptions={{ exact: true }}
          activeProps={{ className: 'text-primary' }}
        >
          {link.label}
        </Link>
      ))}
    </div>
  )
}
