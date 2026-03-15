/**
 * Results & Recommendations Page
 * Displays personalized skincare recommendations based on user's analysis
 */

'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/hooks/use-auth'
import { Header } from '@/components/layout/header'
import { getSkinAnalysis } from '@/lib/onboarding-service'
import { getRecommendations, SkinAnalysis as Product } from '@/lib/products'
import { ProductCard } from '@/components/products/product-card'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'

interface SkinAnalysis {
  gender: string
  skinType: string
  concerns: string[]
  skinCondition: string
  lifestyle: string
  budget: string
  climate: string
}

export default function ResultsPage() {
  const router = useRouter()
  const { user, loading } = useAuth()
  const [analysis, setAnalysis] = useState<SkinAnalysis | null>(null)
  const [recommendations, setRecommendations] = useState<any[]>([])
  const [pageLoading, setPageLoading] = useState(true)

  /**
   * Load skin analysis and generate recommendations
   */
  useEffect(() => {
    async function loadResults() {
      if (!loading && !user) {
        router.push('/auth/login')
        return
      }

      if (!loading) {
        try {
          const userAnalysis = await getSkinAnalysis()
          if (userAnalysis) {
            setAnalysis(userAnalysis)
            // Generate recommendations based on analysis
            const recs = getRecommendations(
              userAnalysis.skinType,
              userAnalysis.concerns,
              userAnalysis.budget,
              userAnalysis.climate
            )
            setRecommendations(recs)
          }
        } catch (error) {
          console.error('[v0] Error loading results:', error)
        } finally {
          setPageLoading(false)
        }
      }
    }

    loadResults()
  }, [user, loading, router])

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
          <p className="mt-4 text-muted-foreground">Analyzing your skin...</p>
        </div>
      </div>
    )
  }

  if (!analysis) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-secondary/5 flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <h1 className="text-2xl font-bold text-foreground mb-4">No Analysis Found</h1>
          <p className="text-muted-foreground mb-6">
            Please complete the skin analysis first.
          </p>
          <Link href="/onboarding">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              Start Analysis
            </Button>
          </Link>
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

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-secondary/5 to-background">
      <Header />
      <div className="max-w-6xl mx-auto p-4 py-12">
        {/* Header Section */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-5xl font-bold text-foreground mb-4">
            Your Personalized Skincare Plan
          </h1>
          <p className="text-xl text-muted-foreground mb-2">
            Based on your skin analysis, here are our top recommendations
          </p>
        </motion.div>

        {/* Analysis Summary */}
        <motion.div
          className="bg-card rounded-2xl border border-border p-8 mb-12 shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-2xl font-bold text-foreground mb-6">Your Profile</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {/* Skin Type */}
            <div className="space-y-2">
              <p className="text-sm font-semibold text-muted-foreground uppercase">
                Skin Type
              </p>
              <p className="text-lg font-bold text-foreground capitalize">
                {analysis.skinType}
              </p>
            </div>

            {/* Skin Condition */}
            <div className="space-y-2">
              <p className="text-sm font-semibold text-muted-foreground uppercase">
                Condition
              </p>
              <p className="text-lg font-bold text-foreground capitalize">
                {analysis.skinCondition}
              </p>
            </div>

            {/* Budget */}
            <div className="space-y-2">
              <p className="text-sm font-semibold text-muted-foreground uppercase">
                Budget
              </p>
              <p className="text-lg font-bold text-foreground capitalize">
                {analysis.budget.replace(/([a-z])([A-Z])/g, '$1 $2')}
              </p>
            </div>

            {/* Climate */}
            <div className="space-y-2">
              <p className="text-sm font-semibold text-muted-foreground uppercase">
                Climate
              </p>
              <p className="text-lg font-bold text-foreground capitalize">
                {analysis.climate}
              </p>
            </div>

            {/* Concerns */}
            <div className="space-y-2 col-span-full">
              <p className="text-sm font-semibold text-muted-foreground uppercase">
                Main Concerns
              </p>
              <p className="text-foreground">{formatConcerns(analysis.concerns)}</p>
            </div>
          </div>
        </motion.div>

        {/* Recommendations Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-3xl font-bold text-foreground mb-8">
            Recommended Products
          </h2>

          {recommendations.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence>
                {recommendations.map((product, index) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    index={index}
                  />
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <motion.div
              className="text-center py-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <p className="text-muted-foreground text-lg">
                No products found matching your criteria. Try adjusting your preferences.
              </p>
            </motion.div>
          )}
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          className="flex gap-4 justify-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Link href="/dashboard">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-3 rounded-lg font-semibold">
              View My Dashboard
            </Button>
          </Link>
          <Link href="/onboarding">
            <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90 px-6 py-3 rounded-lg font-semibold">
              Retake Analysis
            </Button>
          </Link>
        </motion.div>
      </div>
    </main>
  )
}
