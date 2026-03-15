/**
 * Home / Landing Page
 * Introduces users to SkinGenius and guides them to authentication or dashboard
 */

'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/hooks/use-auth'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Header } from '@/components/layout/header'

const features = [
  {
    icon: '🧬',
    title: 'AI Skin Analysis',
    description: 'Advanced questionnaire to understand your unique skin needs',
  },
  {
    icon: '🛍️',
    title: 'Personalized Recommendations',
    description: 'Curated product suggestions tailored to your skin profile',
  },
  {
    icon: '💰',
    title: 'Budget-Friendly',
    description: 'Products at every price point to fit your lifestyle',
  },
  {
    icon: '📱',
    title: 'Easy Tracking',
    description: 'Track your skin journey with our intuitive dashboard',
  },
]

export default function HomePage() {
  const router = useRouter()
  const { user, loading } = useAuth()

  // Redirect to dashboard if already logged in
  useEffect(() => {
    if (!loading && user) {
      router.push('/dashboard')
    }
  }, [user, loading, router])

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-secondary/10 to-accent/5">
      <Header />

      {/* Hero Section */}
      <section className="px-4 md:px-8 py-20 max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <motion.h2
            className="text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Your Personalized{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Skincare Guide
            </span>
          </motion.h2>

          <motion.p
            className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Discover the perfect skincare routine tailored to your unique skin type,
            concerns, and lifestyle with our AI-powered analysis.
          </motion.p>

          <motion.div
            className="flex gap-4 justify-center flex-wrap"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Link href="/auth/signup">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg rounded-lg">
                Start Your Analysis
              </Button>
            </Link>
            <Link href="/auth/login">
              <Button className="border-2 border-primary text-primary hover:bg-primary/10 px-8 py-6 text-lg rounded-lg">
                Sign In
              </Button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Hero Image Placeholder */}
        <motion.div
          className="relative w-full aspect-video bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl border border-primary/30 flex items-center justify-center overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <motion.div
            className="text-6xl"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            🌸
          </motion.div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="px-4 md:px-8 py-20 bg-card/50 border-y border-border">
        <div className="max-w-6xl mx-auto">
          <motion.h3
            className="text-4xl font-bold text-foreground text-center mb-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Why Choose SkinGenius?
          </motion.h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                className="bg-background rounded-xl border border-border p-6 text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h4 className="font-bold text-foreground mb-2">{feature.title}</h4>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 md:px-8 py-20 max-w-6xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <h3 className="text-4xl font-bold text-foreground mb-6">
            Ready to Transform Your Skincare?
          </h3>
          <p className="text-lg text-muted-foreground mb-8">
            Join thousands of users discovering their perfect skincare routine
          </p>
          <Link href="/auth/signup">
            <Button className="bg-gradient-to-r from-primary to-accent text-primary-foreground hover:opacity-90 px-8 py-6 text-lg rounded-lg">
              Begin Your Journey
            </Button>
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 text-center text-muted-foreground text-sm">
        <p>SkinGenius © 2024 - Your personalized skincare companion</p>
      </footer>
    </main>
  )
}
