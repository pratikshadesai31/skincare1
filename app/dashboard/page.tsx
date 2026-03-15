/**
 * User Dashboard
 * Displays user profile, skin analysis summary, and quick actions
 */

'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/hooks/use-auth'
import { getSkinAnalysis } from '@/lib/onboarding-service'
import { logOut } from '@/lib/auth-service'
import { Header } from '@/components/layout/header'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'

interface SkinAnalysis {
  gender: string
  skinType: string
  concerns: string[]
  skinCondition: string
  lifestyle: string
  budget: string
  climate: string
  completedAt: Date
}

export default function DashboardPage() {
  const router = useRouter()
  const { user, loading } = useAuth()
  const [analysis, setAnalysis] = useState<SkinAnalysis | null>(null)
  const [pageLoading, setPageLoading] = useState(true)
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  /**
   * Load user profile and skin analysis
   */
  useEffect(() => {
    async function loadDashboard() {
      if (!loading && !user) {
        router.push('/auth/login')
        return
      }

      if (!loading) {
        try {
          const userAnalysis = await getSkinAnalysis()
          setAnalysis(userAnalysis)
        } catch (error) {
          console.error('[v0] Error loading analysis:', error)
        } finally {
          setPageLoading(false)
        }
      }
    }

    loadDashboard()
  }, [user, loading, router])

  /**
   * Handle user logout
   */
  const handleLogout = async () => {
    setIsLoggingOut(true)
    try {
      await logOut()
      router.push('/auth/login')
    } catch (error) {
      console.error('[v0] Logout error:', error)
      alert('Failed to log out. Please try again.')
      setIsLoggingOut(false)
    }
  }

  if (loading || pageLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-secondary/5 flex items-center justify-center">
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            className="inline-block"
          >
            <div className="h-12 w-12 border-4 border-primary border-t-accent rounded-full"></div>
          </motion.div>
          <p className="mt-4 text-muted-foreground">Loading your dashboard...</p>
        </div>
      </div>
    )
  }

  /**
   * Format concern names for display
   */
  const formatConcerns = (concerns: string[]) => {
    return concerns
      .map((c) => c.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase()))
      .join(', ')
  }

  /**
   * Format date for display
   */
  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-secondary/5 to-background">
      <Header />
      <div className="p-4 py-12">
      <div className="max-w-4xl mx-auto">
        {/* Header with Logout */}
        <motion.div
          className="flex justify-between items-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div>
            <h1 className="text-4xl font-bold text-foreground">
              Welcome back, {user?.displayName || 'Guest'}!
            </h1>
            <p className="text-muted-foreground mt-2">{user?.email}</p>
          </div>
          <motion.button
            onClick={handleLogout}
            disabled={isLoggingOut}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2 rounded-lg bg-destructive text-destructive-foreground hover:bg-destructive/90 disabled:opacity-50 transition-colors"
          >
            {isLoggingOut ? 'Logging out...' : 'Logout'}
          </motion.button>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Skin Profile Card */}
          <motion.div
            className="md:col-span-2 bg-card rounded-2xl border border-border p-8 shadow-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h2 className="text-2xl font-bold text-foreground mb-6">Your Skin Profile</h2>

            {analysis ? (
              <div className="space-y-6">
                {/* Skin Type */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <p className="text-sm font-semibold text-muted-foreground uppercase mb-2">
                    Skin Type
                  </p>
                  <p className="text-2xl font-bold text-primary capitalize">
                    {analysis.skinType}
                  </p>
                </motion.div>

                {/* Skin Condition */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 }}
                >
                  <p className="text-sm font-semibold text-muted-foreground uppercase mb-2">
                    Current Condition
                  </p>
                  <p className="text-lg text-foreground capitalize">
                    {analysis.skinCondition}
                  </p>
                </motion.div>

                {/* Main Concerns */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <p className="text-sm font-semibold text-muted-foreground uppercase mb-2">
                    Main Concerns
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {analysis.concerns.map((concern) => (
                      <span
                        key={concern}
                        className="px-3 py-1 bg-secondary/20 text-secondary-foreground rounded-full text-sm font-medium"
                      >
                        {concern.replace(/-/g, ' ')}
                      </span>
                    ))}
                  </div>
                </motion.div>

                {/* Analysis Date */}
                <motion.div
                  className="pt-4 border-t border-border"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.35 }}
                >
                  <p className="text-xs text-muted-foreground">
                    Analysis completed: {formatDate(analysis.completedAt)}
                  </p>
                </motion.div>
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-muted-foreground mb-4">
                  Complete your skin analysis to get started.
                </p>
                <Link href="/onboarding">
                  <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                    Start Analysis
                  </Button>
                </Link>
              </div>
            )}
          </motion.div>

          {/* Quick Stats Sidebar */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {/* Stats Card 1 */}
            <div className="bg-card rounded-2xl border border-border p-6 shadow-lg">
              <h3 className="text-sm font-semibold text-muted-foreground uppercase mb-3">
                Preferences
              </h3>
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-muted-foreground">Budget</p>
                  <p className="font-bold text-foreground capitalize">
                    {analysis?.budget.replace(/([a-z])([A-Z])/g, '$1 $2') || 'Not set'}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Climate</p>
                  <p className="font-bold text-foreground capitalize">
                    {analysis?.climate || 'Not set'}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Activity Level</p>
                  <p className="font-bold text-foreground capitalize">
                    {analysis?.lifestyle || 'Not set'}
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Actions Card */}
            <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl border border-primary/20 p-6">
              <h3 className="text-sm font-semibold text-primary uppercase mb-4">
                Quick Actions
              </h3>
              <div className="space-y-2">
                <Link href="/results" className="block">
                  <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 justify-start">
                    View Recommendations
                  </Button>
                </Link>
                <Link href="/onboarding" className="block">
                  <Button className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 justify-start">
                    Retake Analysis
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Info Card */}
        {analysis && (
          <motion.div
            className="mt-6 bg-card rounded-2xl border border-border p-6 shadow-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="font-semibold text-foreground mb-2">Analysis Summary</h3>
            <p className="text-muted-foreground">
              Based on your {analysis.skinType} skin type with concerns in{' '}
              <span className="text-primary font-semibold">{formatConcerns(analysis.concerns)}</span>, we've customized
              product recommendations in your{' '}
              <span className="text-primary font-semibold">
                {analysis.budget}
              </span>{' '}
              budget range. Regular analysis updates help us keep your recommendations fresh
              and relevant.
            </p>
          </motion.div>
        )}
      </div>
      </div>
    </main>
  )
}
