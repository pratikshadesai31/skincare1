'use client'

import { motion } from 'framer-motion'
import { pageVariants } from '@/lib/animations'
import React from 'react'

/**
 * AnimatedLayout
 * Wraps page content with smooth entrance animations
 *
 * @param children - Page content to animate
 */
export function AnimatedLayout({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="w-full"
    >
      {children}
    </motion.div>
  )
}

/**
 * AnimatedContainer
 * Creates staggered animations for child elements
 *
 * @param children - Child elements to animate
 * @param className - Additional CSS classes
 */
export function AnimatedContainer({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  const { containerVariants, itemVariants } = require('@/lib/animations')

  return (
    <motion.div
      variants={containerVariants}
      initial="initial"
      animate="animate"
      className={className}
    >
      {React.Children.map(children, (child) => (
        <motion.div variants={itemVariants} key={child?.key}>
          {child}
        </motion.div>
      ))}
    </motion.div>
  )
}
