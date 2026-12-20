import { useState } from 'react'
import { authClient } from '#/lib/auth-client'
import { Button } from '#/components/common/button'
import { FormField } from '#/components/common/form'
import { Link, useNavigate } from '@tanstack/react-router'

import type { SubmitEvent } from 'react'
import { useToast } from '#/context/toast.context'
import { Eye, EyeOff } from 'lucide-react'

export function SignupForm() {
  const navigate = useNavigate()
  const { error } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isPasswordVisible, setIsPasswordVisible] = useState(false)

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const email = String(formData.get('email') ?? '').trim()
    const password = String(formData.get('password') ?? '')
    const name = String(formData.get('username') ?? '')

    if (!email || !password || !name) {
      error('Enter your email, password, and name to continue.')
      return
    }

    setIsSubmitting(true)

    try {
      const { error: signInError } = await authClient.signUp.email({
        email,
        password,
        name,
      })

      if (signInError) {
        error(
          signInError.message ??
            'Unable to create account with those credentials.',
        )
        return
      }

      await navigate({ to: '/resumes' })
    } catch (caughtError) {
      error(
        caughtError instanceof Error
          ? caughtError.message
          : 'Something went wrong.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form
      className="px-4 flex flex-col gap-4 text-center"
      onSubmit={handleSubmit}
    >
      <h1 className="text-heading-1 font-semibold">Hey, There!</h1>
      <p className="-mt-2 mb-2 text-secondary text-sm">
        Welcome to reswork. Where you get to easily and freely manage and build
        out your resumes.
      </p>
      <FormField
        label="Username"
        name="username"
        placeholder="Enter your username"
      />
      <FormField label="Email" name="email" placeholder="Enter your email" />
      <FormField
        name="password"
        type={isPasswordVisible ? 'text' : 'password'}
        label="Password"
        extra={
          <button
            type="button"
            aria-label={isPasswordVisible ? 'Hide password' : 'Show password'}
            className="flex text-secondary hover:text-primary"
            onClick={() => setIsPasswordVisible((prev) => !prev)}
          >
            {isPasswordVisible ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        }
        placeholder="Enter your password"
      />
      <Button
        type="submit"
        text={isSubmitting ? 'Registering…' : 'Register'}
        className="w-full"
        disabled={isSubmitting}
      />

      <div className="text-sm">
        <span className="text-secondary">Already have an account? </span>
        <Link
          to="/login"
          className="underline underline-offset-2 font-semibold"
        >
          Login
        </Link>
      </div>
    </form>
  )
}
