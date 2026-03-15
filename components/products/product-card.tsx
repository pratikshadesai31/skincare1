/**
 * Product Card Component
 * Displays individual product with details and benefits
 */

'use client'

import { motion } from 'framer-motion'
import { Product } from '@/lib/products'

interface ProductCardProps {
  product: Product
  index: number
}

export function ProductCard({ product, index }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="bg-card rounded-xl border border-border p-6 shadow-md hover:shadow-lg transition-shadow"
    >
      {/* Product Image Emoji */}
      <div className="text-5xl mb-4 text-center">{product.image}</div>

      {/* Product Name & Brand */}
      <h3 className="font-bold text-lg text-foreground mb-1">{product.name}</h3>
      <p className="text-sm text-muted-foreground mb-3">{product.brand}</p>

      {/* Price */}
      <div className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
        {product.price}
      </div>

      {/* Description */}
      <p className="text-sm text-muted-foreground mb-4">{product.description}</p>

      {/* Benefits */}
      <div className="mb-4">
        <p className="text-xs font-semibold text-foreground uppercase mb-2 opacity-70">Benefits</p>
        <div className="flex flex-wrap gap-2">
          {product.benefits.map((benefit) => (
            <span
              key={benefit}
              className="text-xs bg-secondary/20 text-secondary-foreground px-2 py-1 rounded-full"
            >
              {benefit}
            </span>
          ))}
        </div>
      </div>

      {/* Skin Types & Concerns */}
      <div className="pt-4 border-t border-border space-y-2">
        <div>
          <p className="text-xs font-semibold text-muted-foreground mb-1">Best For</p>
          <p className="text-xs text-muted-foreground">
            {product.skinTypes.join(', ')}
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold text-muted-foreground mb-1">Addresses</p>
          <p className="text-xs text-muted-foreground">
            {product.concerns.join(', ')}
          </p>
        </div>
      </div>

      {/* Category Badge */}
      <div className="mt-4 pt-4 border-t border-border">
        <span className="inline-block px-2 py-1 bg-accent/20 text-accent-foreground text-xs rounded-md capitalize">
          {product.category}
        </span>
      </div>
    </motion.div>
  )
}
