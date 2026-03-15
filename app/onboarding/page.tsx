/**
 * Onboarding Flow Page
 * Multi-step skin analysis questionnaire
 * Collects gender, skin type, concerns, and lifestyle information
 */

'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/use-auth'
import { motion, AnimatePresence } from 'framer-motion'
import { GenderStep } from '@/components/onboarding/gender-step'
import { SkinTypeStep } from '@/components/onboarding/skin-type-step'
import { ConcernsStep } from '@/components/onboarding/concerns-step'
import { ConditionStep } from '@/components/onboarding/condition-step'
import { LifestyleStep } from '@/components/onboarding/lifestyle-step'
import { saveSkinAnalysis } from '@/lib/onboarding-service'

/**
 * Step definitions for the onboarding flow
 */
const STEPS = [
  { id: 'gender', title: 'What is your gender?' },
  { id: 'skinType', title: 'What is your skin type?' },
  { id: 'concerns', title: 'What are your skin concerns?' },
  { id: 'condition', title: 'What is your skin condition?' },
  { id: 'lifestyle', title: 'Tell us about your lifestyle' },
]

interface FormData {
  gender: string
  skinType: string
  concerns: string[]
  skinCondition: string
  lifestyle: string
  budget: string
  climate: string
}

export default function OnboardingPage() {
  const router = useRouter()
  const { user, loading } = useAuth()
  const [currentStep, setCurrentStep] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState<FormData>({
    gender: '',
    skinType: '',
    concerns: [],
    skinCondition: '',
    lifestyle: '',
    budget: '',
    climate: '',
  })

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!loading && !user) {
      router.push('/auth/login')
    }
  }, [user, loading, router])

  /**
   * Handle step navigation
   */
  const goToNextStep = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const goToPreviousStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  /**
   * Handle form data updates
   */
  const updateFormData = (field: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  /**
   * Handle form submission
   * Saves analysis to Firestore and redirects to results
   */
  const handleSubmit = async () => {
    setIsSubmitting(true)
    try {
      await saveSkinAnalysis({
        gender: formData.gender,
        skinType: formData.skinType as any,
        concerns: formData.concerns,
        skinCondition: formData.skinCondition,
        lifestyle: formData.lifestyle,
        budget: formData.budget,
        climate: formData.climate,
        completedAt: new Date(),
      })
      router.push('/results')
    } catch (error) {
      console.error('[v0] Error submitting analysis:', error)
      alert('Failed to save your analysis. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-secondary/5 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          <p className="mt-4 text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-secondary/5 to-background p-4">
      <div className="max-w-2xl mx-auto pt-8">
        {/* Progress Bar */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-2xl font-bold text-foreground">
              Let's Analyze Your Skin
            </h1>
            <span className="text-sm text-muted-foreground">
              Step {currentStep + 1} of {STEPS.length}
            </span>
          </div>
          <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-primary to-accent"
              initial={{ width: '0%' }}
              animate={{ width: `${((currentStep + 1) / STEPS.length) * 100}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>
        </motion.div>

        {/* Steps Container */}
        <div className="bg-card rounded-2xl border border-border p-8 shadow-lg min-h-96">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {currentStep === 0 && (
                <GenderStep
                  value={formData.gender}
                  onChange={(value) => updateFormData('gender', value)}
                  onNext={goToNextStep}
                />
              )}
              {currentStep === 1 && (
                <SkinTypeStep
                  value={formData.skinType}
                  onChange={(value) => updateFormData('skinType', value)}
                  onNext={goToNextStep}
                />
              )}
              {currentStep === 2 && (
                <ConcernsStep
                  value={formData.concerns}
                  onChange={(value) => updateFormData('concerns', value)}
                  onNext={goToNextStep}
                />
              )}
              {currentStep === 3 && (
                <ConditionStep
                  value={formData.skinCondition}
                  onChange={(value) => updateFormData('skinCondition', value)}
                  onNext={goToNextStep}
                />
              )}
              {currentStep === 4 && (
                <LifestyleStep
                  gender={formData.gender}
                  skinType={formData.skinType}
                  concerns={formData.concerns}
                  condition={formData.skinCondition}
                  lifestyle={formData.lifestyle}
                  budget={formData.budget}
                  climate={formData.climate}
                  onLifestyleChange={(value) => updateFormData('lifestyle', value)}
                  onBudgetChange={(value) => updateFormData('budget', value)}
                  onClimateChange={(value) => updateFormData('climate', value)}
                  onNext={goToNextStep}
                  onSubmit={handleSubmit}
                  isSubmitting={isSubmitting}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Buttons */}
        <motion.div
          className="flex gap-4 mt-8 justify-between"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <button
            onClick={goToPreviousStep}
            disabled={currentStep === 0}
            className="px-6 py-3 rounded-lg bg-muted text-muted-foreground hover:bg-muted/80 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
          >
            Back
          </button>
          {currentStep < STEPS.length - 1 ? (
            <button
              onClick={goToNextStep}
              disabled={
                (currentStep === 0 && !formData.gender) ||
                (currentStep === 1 && !formData.skinType) ||
                (currentStep === 2 && formData.concerns.length === 0) ||
                (currentStep === 3 && !formData.skinCondition)
              }
              className="px-6 py-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
            >
              Next
            </button>
          ) : null}
        </motion.div>
      </div>
    </main>
  )
}
