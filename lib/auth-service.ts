/**
 * Firebase Authentication Service
 * Handles user login, signup, logout, and password reset operations
 */

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  updateProfile,
} from 'firebase/auth'
import { auth, db } from '@/lib/firebase'
import { setDoc, doc } from 'firebase/firestore'

/**
 * User profile interface for Firestore storage
 */
export interface UserProfile {
  email: string
  displayName?: string
  createdAt: Date
  updatedAt: Date
  skinType?: string
  skinConcerns?: string[]
  gender?: string
}

/**
 * Sign up a new user with email and password
 * Creates user account and stores profile data in Firestore
 */
export async function signUpWithEmail(
  email: string,
  password: string,
  displayName?: string
): Promise<void> {
  try {
    // Create user account in Firebase Auth
    const userCredential = await createUserWithEmailAndPassword(auth, email, password)
    const user = userCredential.user

    // Update user profile with display name if provided
    if (displayName) {
      await updateProfile(user, { displayName })
    }

    // Store user profile in Firestore
    const userProfile: UserProfile = {
      email,
      displayName: displayName || email.split('@')[0],
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    await setDoc(doc(db, 'users', user.uid), userProfile)
  } catch (error) {
    throw error
  }
}

/**
 * Sign in user with email and password
 */
export async function signInWithEmail(email: string, password: string): Promise<void> {
  try {
    await signInWithEmailAndPassword(auth, email, password)
  } catch (error) {
    throw error
  }
}

/**
 * Sign out current user
 */
export async function logOut(): Promise<void> {
  try {
    await signOut(auth)
  } catch (error) {
    throw error
  }
}

/**
 * Send password reset email to user
 */
export async function resetPassword(email: string): Promise<void> {
  try {
    await sendPasswordResetEmail(auth, email)
  } catch (error) {
    throw error
  }
}
