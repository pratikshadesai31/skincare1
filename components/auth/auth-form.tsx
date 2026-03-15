/**
 * Authentication Form Component
 * Reusable form for login and signup with validation
 * Uses React Hook Form for state management and validation
 */

'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { motion } from 'framer-motion'

/**
 * Validation schemas for login and signup
 */
const loginSchema = z.object({
  email: z.string().email('Please enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

const signupSchema = loginSchema.extend({
  displayName: z.string().min(2, 'Name must be at least 2 characters'),
  confirmPassword: z.string().min(6, 'Password must be at least 6 characters'),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
})

type LoginFormData = z.infer<typeof loginSchema>
type SignupFormData = z.infer<typeof signupSchema>

/**
 * AuthForm Component
 * @param type - 'login' or 'signup' to determine form fields and submission
 * @param onSubmit - Callback function with form data
 * @param isLoading - Loading state for submit button
 */
interface AuthFormProps {
  type: 'login' | 'signup'
  onSubmit: (data: LoginFormData | SignupFormData) => Promise<void>
  isLoading?: boolean
}

export function AuthForm({ type, onSubmit, isLoading = false }: AuthFormProps) {
  const schema = type === 'login' ? loginSchema : signupSchema
  const [error, setError] = useState<string>('')

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  })

  /**
   * Handle form submission with error handling
   */
  const handleFormSubmit = async (data: any) => {
    setError('')
    try {
      await onSubmit(data)
    } catch (err: any) {
      const errorMessage =
        err?.message || 'An error occurred. Please try again.'
      setError(errorMessage)
      console.error('[v0] Auth error:', errorMessage)
    }
  }

  return (
    <motion.form
      onSubmit={handleSubmit(handleFormSubmit)}
      className="space-y-4 w-full"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Error Message Display */}
      {error && (
        <motion.div
          className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {error}
        </motion.div>
      )}

      {/* Display Name Field - Signup Only */}
      {type === 'signup' && (
        <div className="space-y-1">
          <Label htmlFor="displayName" className="text-foreground">
            Full Name
          </Label>
          <Input
            id="displayName"
            placeholder="Enter your name"
            className="bg-background border-border"
            {...register('displayName')}
          />
          {errors.displayName && (
            <p className="text-red-500 text-sm">{errors.displayName.message as string}</p>
          )}
        </div>
      )}

      {/* Email Field */}
      <div className="space-y-1">
        <Label htmlFor="email" className="text-foreground">
          Email
        </Label>
        <Input
          id="email"
          type="email"
          placeholder="your@email.com"
          className="bg-background border-border"
          {...register('email')}
        />
        {errors.email && (
          <p className="text-red-500 text-sm">{errors.email.message as string}</p>
        )}
      </div>

      {/* Password Field */}
      <div className="space-y-1">
        <Label htmlFor="password" className="text-foreground">
          Password
        </Label>
        <Input
          id="password"
          type="password"
          placeholder="Enter your password"
          className="bg-background border-border"
          {...register('password')}
        />
        {errors.password && (
          <p className="text-red-500 text-sm">{errors.password.message as string}</p>
        )}
      </div>

      {/* Confirm Password Field - Signup Only */}
      {type === 'signup' && (
        <div className="space-y-1">
          <Label htmlFor="confirmPassword" className="text-foreground">
            Confirm Password
          </Label>
          <Input
            id="confirmPassword"
            type="password"
            placeholder="Confirm your password"
            className="bg-background border-border"
            {...register('confirmPassword')}
          />
          {errors.confirmPassword && (
            <p className="text-red-500 text-sm">{errors.confirmPassword.message as string}</p>
          )}
        </div>
      )}

      {/* Submit Button */}
      <Button
        type="submit"
        disabled={isLoading}
        className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
      >
        {isLoading ? 'Loading...' : type === 'login' ? 'Sign In' : 'Create Account'}
      </Button>
    </motion.form>
  )
}
