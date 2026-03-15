/**
 * Onboarding Service
 * Handles skin analysis data collection and storage in Firestore
 */

import { db, auth } from '@/lib/firebase'
import { doc, setDoc, getDoc } from 'firebase/firestore'

/**
 * Skin analysis data structure
 */
export interface SkinAnalysis {
  gender: string
  skinType: 'oily' | 'dry' | 'combination' | 'sensitive' | 'normal'
  concerns: string[]
  skinCondition: string
  lifestyle: string
  budget: string
  climate: string
  completedAt: Date
}

/**
 * Save skin analysis to Firestore
 * Creates or updates the user's profile with their analysis
 * Uses merge: true to avoid overwriting existing data
 */
export async function saveSkinAnalysis(analysis: SkinAnalysis): Promise<void> {
  const user = auth.currentUser
  if (!user) {
    throw new Error('User must be logged in')
  }

  try {
    const userDocRef = doc(db, 'users', user.uid)
    
    // Merge skin analysis with existing user document
    // This creates the document if it doesn't exist or updates if it does
    await setDoc(userDocRef, {
      gender: analysis.gender,
      skinType: analysis.skinType,
      concerns: analysis.concerns,
      skinCondition: analysis.skinCondition,
      lifestyle: analysis.lifestyle,
      budget: analysis.budget,
      climate: analysis.climate,
      analysisCompletedAt: analysis.completedAt,
      updatedAt: new Date(),
    }, { merge: true })
  } catch (error) {
    console.error('[v0] Error saving skin analysis:', error)
    throw error
  }
}

/**
 * Get user's skin analysis from Firestore
 */
export async function getSkinAnalysis(): Promise<SkinAnalysis | null> {
  const user = auth.currentUser
  if (!user) {
    throw new Error('User must be logged in')
  }

  try {
    const userDoc = await getDoc(doc(db, 'users', user.uid))
    if (!userDoc.exists()) {
      return null
    }

    const data = userDoc.data()
    if (!data.skinType) {
      return null
    }

    return {
      gender: data.gender,
      skinType: data.skinType,
      concerns: data.concerns || [],
      skinCondition: data.skinCondition,
      lifestyle: data.lifestyle,
      budget: data.budget,
      climate: data.climate,
      completedAt: data.analysisCompletedAt?.toDate() || new Date(),
    }
  } catch (error) {
    console.error('[v0] Error getting skin analysis:', error)
    return null
  }
}
