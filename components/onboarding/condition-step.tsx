/**
 * Skin Condition Assessment Step
 * Fourth step: users assess their current skin condition
 */

'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'

interface ConditionStepProps {
  value: string
  onChange: (value: string) => void
  onNext: () => void
}

const conditions = [
  { id: 'clear', label: 'Clear & Healthy', emoji: '✨' },
  { id: 'mild', label: 'Mild Issues', emoji: '😊' },
  { id: 'moderate', label: 'Moderate Issues', emoji: '😐' },
  { id: 'severe', label: 'Severe Issues', emoji: '😟' },
]

export function ConditionStep({ value, onChange, onNext }: ConditionStepProps) {
  return (
    <div className="space-y-6">
      <p className="text-muted-foreground text-lg">
        How would you rate your current skin condition?
      </p>

      <div className="grid grid-cols-2 gap-4">
        {conditions.map((condition, index) => (
          <motion.button
            key={condition.id}
            onClick={() => onChange(condition.id)}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className={`p-6 rounded-xl border-2 transition-all flex flex-col items-center gap-3 ${
              value === condition.id
                ? 'border-primary bg-primary/10'
                : 'border-border bg-background hover:border-primary/50'
            }`}
          >
            <span className="text-3xl">{condition.emoji}</span>
            <span className="font-semibold text-foreground text-center text-sm">
              {condition.label}
            </span>
          </motion.button>
        ))}
      </div>

      <Button
        onClick={onNext}
        disabled={!value}
        className="w-full mt-8 bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed h-12 rounded-lg font-semibold"
      >
        Continue
      </Button>
    </div>
  )
}
