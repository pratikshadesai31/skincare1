/**
 * Gender Selection Step
 * First step in the onboarding questionnaire
 */

'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'

interface GenderStepProps {
  value: string
  onChange: (value: string) => void
  onNext: () => void
}

const genderOptions = [
  { id: 'female', label: 'Female', emoji: '👩' },
  { id: 'male', label: 'Male', emoji: '👨' },
  { id: 'other', label: 'Other', emoji: '🤝' },
  { id: 'prefer-not', label: "Prefer Not to Say", emoji: '✨' },
]

export function GenderStep({ value, onChange, onNext }: GenderStepProps) {
  return (
    <div className="space-y-6">
      <p className="text-muted-foreground text-lg">
        This helps us provide personalized recommendations for your skin type.
      </p>

      <div className="grid grid-cols-2 gap-4">
        {genderOptions.map((option, index) => (
          <motion.button
            key={option.id}
            onClick={() => onChange(option.id)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`p-6 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${
              value === option.id
                ? 'border-primary bg-primary/10'
                : 'border-border bg-background hover:border-primary/50'
            }`}
          >
            <span className="text-3xl">{option.emoji}</span>
            <span className="font-semibold text-foreground">{option.label}</span>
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
