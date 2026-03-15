/**
 * Login Page
 * Allows existing users to sign in with email and password
 * Redirects to onboarding after successful login
 */

'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { AuthForm } from '@/components/auth/auth-form'
import { signInWithEmail } from '@/lib/auth-service'

export default function LoginPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  /**
   * Handle login submission
   * Signs in user and redirects to onboarding or dashboard
   */
  const handleLogin = async (data: { email: string; password: string }) => {
    setIsLoading(true)
    try {
      await signInWithEmail(data.email, data.password)
      router.push('/onboarding')
    } catch (error: any) {
      const message = error?.code === 'auth/user-not-found'
        ? 'Email not found. Please sign up first.'
        : error?.code === 'auth/wrong-password'
        ? 'Incorrect password. Please try again.'
        : error?.message || 'Login failed. Please try again.'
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
            Welcome Back
          </motion.h1>
          <motion.p
            className="text-muted-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Sign in to your SkinGenius account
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
            type="login"
            onSubmit={handleLogin}
            isLoading={isLoading}
          />
        </motion.div>

        {/* Signup Link */}
        <motion.div
          className="text-center mt-6 text-muted-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          Don't have an account?{' '}
          <Link
            href="/auth/signup"
            className="text-primary hover:text-primary/90 font-semibold transition-colors"
          >
            Sign up here
          </Link>
        </motion.div>
      </motion.div>
    </main>
  )
}
