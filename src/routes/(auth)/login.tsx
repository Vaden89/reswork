import { LoginForm } from '#/components/auth/forms/login-form'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/(auth)/login')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="w-full h-dvh flex items-center justify-center">
      <div className="w-full flex justify-center max-w-112.5">
        <LoginForm />
      </div>
    </div>
  )
}
