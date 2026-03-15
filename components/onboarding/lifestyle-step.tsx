/**
 * Lifestyle & Preferences Final Step
 * Fifth step: users provide lifestyle details, budget, and climate preferences
 */

'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'

interface LifestyleStepProps {
  gender: string
  skinType: string
  concerns: string[]
  condition: string
  lifestyle: string
  budget: string
  climate: string
  onLifestyleChange: (value: string) => void
  onBudgetChange: (value: string) => void
  onClimateChange: (value: string) => void
  onNext: () => void
  onSubmit: () => Promise<void>
  isSubmitting: boolean
}

const lifestyleOptions = [
  { id: 'sedentary', label: 'Sedentary (low activity)' },
  { id: 'moderate', label: 'Moderate activity' },
  { id: 'active', label: 'Very active' },
]

const budgetOptions = [
  { id: 'budget', label: 'Budget-friendly ($)' },
  { id: 'mid', label: 'Mid-range ($$)' },
  { id: 'premium', label: 'Premium ($$$)' },
]

const climateOptions = [
  { id: 'dry', label: 'Dry & Hot' },
  { id: 'humid', label: 'Humid & Tropical' },
  { id: 'temperate', label: 'Temperate & Mild' },
  { id: 'cold', label: 'Cold & Dry' },
]

export function LifestyleStep({
  lifestyle,
  budget,
  climate,
  onLifestyleChange,
  onBudgetChange,
  onClimateChange,
  onSubmit,
  isSubmitting,
}: LifestyleStepProps) {
  return (
    <div className="space-y-8">
      <p className="text-muted-foreground text-lg">
        Almost done! Tell us about your lifestyle and preferences.
      </p>

      {/* Lifestyle Activity Level */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <h3 className="font-semibold text-foreground mb-3">Activity Level</h3>
        <div className="space-y-2">
          {lifestyleOptions.map((option) => (
            <label key={option.id} className="flex items-center gap-3 cursor-pointer p-3 rounded-lg hover:bg-muted transition-colors">
              <input
                type="radio"
                name="lifestyle"
                value={option.id}
                checked={lifestyle === option.id}
                onChange={(e) => onLifestyleChange(e.target.value)}
                className="w-4 h-4 accent-primary"
              />
              <span className="text-foreground">{option.label}</span>
            </label>
          ))}
        </div>
      </motion.div>

      {/* Budget */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h3 className="font-semibold text-foreground mb-3">Budget</h3>
        <div className="space-y-2">
          {budgetOptions.map((option) => (
            <label key={option.id} className="flex items-center gap-3 cursor-pointer p-3 rounded-lg hover:bg-muted transition-colors">
              <input
                type="radio"
                name="budget"
                value={option.id}
                checked={budget === option.id}
                onChange={(e) => onBudgetChange(e.target.value)}
                className="w-4 h-4 accent-primary"
              />
              <span className="text-foreground">{option.label}</span>
            </label>
          ))}
        </div>
      </motion.div>

      {/* Climate */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h3 className="font-semibold text-foreground mb-3">Climate</h3>
        <div className="grid grid-cols-2 gap-2">
          {climateOptions.map((option) => (
            <label key={option.id} className="flex items-center gap-3 cursor-pointer p-3 rounded-lg hover:bg-muted transition-colors">
              <input
                type="radio"
                name="climate"
                value={option.id}
                checked={climate === option.id}
                onChange={(e) => onClimateChange(e.target.value)}
                className="w-4 h-4 accent-primary"
              />
              <span className="text-foreground text-sm">{option.label}</span>
            </label>
          ))}
        </div>
      </motion.div>

      {/* Submit Button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <Button
          onClick={onSubmit}
          disabled={isSubmitting || !lifestyle || !budget || !climate}
          className="w-full bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed h-12 rounded-lg font-semibold"
        >
          {isSubmitting ? 'Analyzing Your Skin...' : 'Get My Recommendations'}
        </Button>
      </motion.div>
    </div>
  )
}
