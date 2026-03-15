/**
 * Product Catalog
 * Mock product database with personalized recommendation logic
 */

export interface Product {
  id: string
  name: string
  brand: string
  category: 'cleanser' | 'toner' | 'serum' | 'moisturizer' | 'sunscreen' | 'mask' | 'exfoliant'
  price: string
  skinTypes: string[]
  concerns: string[]
  budget: 'budget' | 'mid' | 'premium'
  description: string
  benefits: string[]
  image: string
}

/**
 * Product database with various skincare products
 */
export const PRODUCTS: Product[] = [
  // Cleansers
  {
    id: '1',
    name: 'Gentle Gel Cleanser',
    brand: 'SkinLab',
    category: 'cleanser',
    price: '$12',
    skinTypes: ['oily', 'combination', 'normal'],
    concerns: ['acne', 'texture'],
    budget: 'budget',
    description: 'A lightweight gel cleanser that removes oil and impurities without stripping the skin.',
    benefits: ['Non-stripping', 'Oil control', 'Clear pores'],
    image: '🧼',
  },
  {
    id: '2',
    name: 'Creamy Milk Cleanser',
    brand: 'LuxSkin',
    category: 'cleanser',
    price: '$28',
    skinTypes: ['dry', 'sensitive'],
    concerns: ['dryness', 'sensitivity'],
    budget: 'mid',
    description: 'A rich, creamy cleanser that gently removes makeup and impurities while moisturizing.',
    benefits: ['Moisturizing', 'Makeup removal', 'Gentle formula'],
    image: '🥛',
  },

  // Toners
  {
    id: '3',
    name: 'Brightening Essence Toner',
    brand: 'GlowBeauty',
    category: 'toner',
    price: '$18',
    skinTypes: ['combination', 'normal'],
    concerns: ['dark-spots', 'texture'],
    budget: 'budget',
    description: 'A hydrating toner with brightening ingredients to even out skin tone.',
    benefits: ['Brightening', 'Hydration', 'Even tone'],
    image: '✨',
  },
  {
    id: '4',
    name: 'Calming Rose Water Toner',
    brand: 'PureEssence',
    category: 'toner',
    price: '$22',
    skinTypes: ['sensitive', 'dry'],
    concerns: ['redness', 'sensitivity'],
    budget: 'mid',
    description: 'A soothing toner with rose water and chamomile for sensitive skin.',
    benefits: ['Anti-inflammatory', 'Soothing', 'Hydrating'],
    image: '🌹',
  },

  // Serums
  {
    id: '5',
    name: 'Vitamin C Brightening Serum',
    brand: 'RadiantSkin',
    category: 'serum',
    price: '$35',
    skinTypes: ['all'],
    concerns: ['dark-spots', 'aging', 'dryness'],
    budget: 'mid',
    description: 'A potent vitamin C serum that brightens and protects against environmental damage.',
    benefits: ['Brightening', 'Antioxidant', 'Anti-aging'],
    image: '🍊',
  },
  {
    id: '6',
    name: 'Hyaluronic Acid Serum',
    brand: 'DeepHydrate',
    category: 'serum',
    price: '$15',
    skinTypes: ['dry', 'combination'],
    concerns: ['dryness', 'texture'],
    budget: 'budget',
    description: 'A hydration serum that plumps skin and reduces the appearance of fine lines.',
    benefits: ['Hydration', 'Plumping', 'Fine line reduction'],
    image: '💧',
  },
  {
    id: '7',
    name: 'Retinol Pro Serum',
    brand: 'PremiumCare',
    category: 'serum',
    price: '$65',
    skinTypes: ['oily', 'combination', 'normal'],
    concerns: ['aging', 'texture', 'acne'],
    budget: 'premium',
    description: 'A professional-grade retinol serum for anti-aging and skin renewal.',
    benefits: ['Anti-aging', 'Cell renewal', 'Texture refinement'],
    image: '💎',
  },

  // Moisturizers
  {
    id: '8',
    name: 'Lightweight Oil-Free Moisturizer',
    brand: 'MatteGlow',
    category: 'moisturizer',
    price: '$16',
    skinTypes: ['oily', 'combination'],
    concerns: ['acne'],
    budget: 'budget',
    description: 'A fast-absorbing, oil-free moisturizer that hydrates without clogging pores.',
    benefits: ['Oil-free', 'Non-comedogenic', 'Lightweight'],
    image: '☁️',
  },
  {
    id: '9',
    name: 'Rich Nourishing Cream',
    brand: 'LuxureySkin',
    category: 'moisturizer',
    price: '$45',
    skinTypes: ['dry', 'sensitive'],
    concerns: ['dryness', 'sensitivity'],
    budget: 'mid',
    description: 'A rich, nourishing cream that deeply hydrates and protects the skin barrier.',
    benefits: ['Deep hydration', 'Barrier repair', 'Soothing'],
    image: '🧴',
  },

  // Sunscreen
  {
    id: '10',
    name: 'Daily UV Protection SPF 30',
    brand: 'SunShield',
    category: 'sunscreen',
    price: '$14',
    skinTypes: ['all'],
    concerns: ['aging', 'dark-spots'],
    budget: 'budget',
    description: 'A lightweight daily sunscreen that protects against UVA and UVB rays.',
    benefits: ['UV protection', 'Lightweight', 'Daily use'],
    image: '☀️',
  },

  // Masks
  {
    id: '11',
    name: 'Clay Detox Mask',
    brand: 'ClearPore',
    category: 'mask',
    price: '$12',
    skinTypes: ['oily', 'combination'],
    concerns: ['acne', 'pores'],
    budget: 'budget',
    description: 'A detoxifying clay mask that deeply cleanses and minimizes pores.',
    benefits: ['Deep cleansing', 'Pore minimizing', 'Oil control'],
    image: '🟫',
  },
  {
    id: '12',
    name: 'Hydrating Sheet Mask',
    brand: 'HydroLux',
    category: 'mask',
    price: '$8',
    skinTypes: ['dry', 'sensitive'],
    concerns: ['dryness', 'texture'],
    budget: 'budget',
    description: 'A hydrating sheet mask infused with essence for instant moisture.',
    benefits: ['Instant hydration', 'Soothing', 'Convenient'],
    image: '🧴',
  },

  // Exfoliants
  {
    id: '13',
    name: 'Gentle AHA Exfoliant',
    brand: 'GlowExpert',
    category: 'exfoliant',
    price: '$22',
    skinTypes: ['combination', 'normal', 'dry'],
    concerns: ['texture', 'dark-spots'],
    budget: 'mid',
    description: 'A gentle chemical exfoliant with AHA that smooths and brightens skin.',
    benefits: ['Exfoliation', 'Brightening', 'Gentle'],
    image: '✨',
  },
]

/**
 * Get product recommendations based on user's skin analysis
 */
export function getRecommendations(
  skinType: string,
  concerns: string[],
  budget: string,
  climate: string
): Product[] {
  // Score products based on matching criteria
  const scored = PRODUCTS.map((product) => {
    let score = 0

    // Skin type match
    if (product.skinTypes.includes(skinType) || product.skinTypes.includes('all')) {
      score += 3
    }

    // Concerns match
    const concernMatches = product.concerns.filter((c) => concerns.includes(c)).length
    score += concernMatches * 2

    // Budget match
    if (product.budget === budget) {
      score += 2
    }

    // Climate-specific recommendations
    if (climate === 'dry' && product.benefits.includes('Hydration')) {
      score += 1
    }
    if (climate === 'humid' && product.benefits.includes('Oil control')) {
      score += 1
    }

    return { product, score }
  })

  // Filter and sort by score, return top recommendations
  return scored
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 6)
    .map(({ product }) => product)
}
