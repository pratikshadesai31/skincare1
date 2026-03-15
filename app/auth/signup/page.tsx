/**
 * Sign Up Page
 * Allows new users to create an account with email and password
 * Redirects to onboarding after successful signup
 */

'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { AuthForm } from '@/components/auth/auth-form'
import { signUpWithEmail } from '@/lib/auth-service'

export default function SignupPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  /**
   * Handle signup submission
   * Creates new user account and redirects to onboarding
   */
  const handleSignup = async (data: {
    email: string
    password: string
    displayName: string
  }) => {
    setIsLoading(true)
    try {
      await signUpWithEmail(data.email, data.password, data.displayName)
      router.push('/onboarding')
    } catch (error: any) {
      const message = error?.code === 'auth/email-already-in-use'
        ? 'This email is already registered. Please log in instead.'
        : error?.code === 'auth/weak-password'
        ? 'Password is too weak. Please use a stronger password.'
        : error?.message || 'Sign up failed. Please try again.'
      throw new Error(message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-secondary/5 to-background flex items-center justify-center p-4">
      <motion.div
        className="w-full max-w-md"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Header */}
        <div className="text-center mb-8">
          <motion.h1
            className="text-4xl font-bold text-foreground mb-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Get Started
          </motion.h1>
          <motion.p
            className="text-muted-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Create your SkinGenius account today
          </motion.p>
        </div>

        {/* Form Card */}
        <motion.div
          className="bg-card rounded-2xl border border-border p-6 shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
        >
          <AuthForm
            type="signup"
            onSubmit={handleSignup}
            isLoading={isLoading}
          />
        </motion.div>

        {/* Login Link */}
        <motion.div
          className="text-center mt-6 text-muted-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          Already have an account?{' '}
          <Link
            href="/auth/login"
            className="text-primary hover:text-primary/90 font-semibold transition-colors"
          >
            Sign in here
          </Link>
        </motion.div>
      </motion.div>
    </main>
  )
}
