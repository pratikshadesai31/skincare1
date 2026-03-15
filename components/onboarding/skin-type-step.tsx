/**
 * Skin Type Selection Step
 * Second step: users select their skin type
 */

'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'

interface SkinTypeStepProps {
  value: string
  onChange: (value: string) => void
  onNext: () => void
}

const skinTypes = [
  { id: 'oily', label: 'Oily', description: 'Shiny and prone to breakouts' },
  { id: 'dry', label: 'Dry', description: 'Tight and flaky' },
  { id: 'combination', label: 'Combination', description: 'Oily T-zone, dry elsewhere' },
  { id: 'sensitive', label: 'Sensitive', description: 'Easily irritated' },
  { id: 'normal', label: 'Normal', description: 'Balanced and healthy' },
]

export function SkinTypeStep({ value, onChange, onNext }: SkinTypeStepProps) {
  return (
    <div className="space-y-6">
      <p className="text-muted-foreground text-lg">
        Understanding your skin type helps us recommend the best products and routines.
      </p>

      <div className="space-y-3">
        {skinTypes.map((type, index) => (
          <motion.button
            key={type.id}
            onClick={() => onChange(type.id)}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
              value === type.id
                ? 'border-primary bg-primary/10'
                : 'border-border bg-background hover:border-primary/50'
            }`}
          >
            <div className="font-semibold text-foreground">{type.label}</div>
            <div className="text-sm text-muted-foreground mt-1">{type.description}</div>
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
