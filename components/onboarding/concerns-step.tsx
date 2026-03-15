/**
 * Skin Concerns Selection Step
 * Third step: users select multiple skin concerns (checkboxes)
 */

'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'

interface ConcernsStepProps {
  value: string[]
  onChange: (value: string[]) => void
  onNext: () => void
}

const concerns = [
  { id: 'acne', label: 'Acne & Breakouts' },
  { id: 'aging', label: 'Fine Lines & Wrinkles' },
  { id: 'dark-spots', label: 'Dark Spots & Hyperpigmentation' },
  { id: 'redness', label: 'Redness & Rosacea' },
  { id: 'dryness', label: 'Dryness & Dehydration' },
  { id: 'sensitivity', label: 'Sensitivity' },
  { id: 'texture', label: 'Uneven Texture' },
  { id: 'pores', label: 'Large Pores' },
]

export function ConcernsStep({ value, onChange, onNext }: ConcernsStepProps) {
  const toggleConcern = (id: string) => {
    if (value.includes(id)) {
      onChange(value.filter((c) => c !== id))
    } else {
      onChange([...value, id])
    }
  }

  return (
    <div className="space-y-6">
      <p className="text-muted-foreground text-lg">
        Select all that apply. We'll focus on solutions for these concerns.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {concerns.map((concern, index) => (
          <motion.label
            key={concern.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
              value.includes(concern.id)
                ? 'border-primary bg-primary/10'
                : 'border-border bg-background hover:border-primary/50'
            }`}
          >
            <input
              type="checkbox"
              checked={value.includes(concern.id)}
              onChange={() => toggleConcern(concern.id)}
              className="w-5 h-5 rounded accent-primary cursor-pointer"
            />
            <span className="font-medium text-foreground">{concern.label}</span>
          </motion.label>
        ))}
      </div>

      <Button
        onClick={onNext}
        disabled={value.length === 0}
        className="w-full mt-8 bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed h-12 rounded-lg font-semibold"
      >
        Continue
      </Button>
    </div>
  )
}
