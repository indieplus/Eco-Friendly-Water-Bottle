'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

interface ABTestContextType {
  getVariant: (testName: string) => string
  trackConversion: (testName: string, variant: string, action: string) => void
  getTestData: (testName: string) => any
}

const ABTestContext = createContext<ABTestContextType | undefined>(undefined)

interface ABTestProviderProps {
  children: ReactNode
}

// A/B Test configurations
const abTests = {
  headline: {
    variants: ['A', 'B'],
    weights: [0.5, 0.5], // 50/50 split
    description: 'Headline A/B test for conversion optimization'
  },
  ctaButton: {
    variants: ['primary', 'secondary'],
    weights: [0.6, 0.4], // 60/40 split
    description: 'CTA button color test'
  },
  pricing: {
    variants: ['standard', 'discount'],
    weights: [0.7, 0.3], // 70/30 split
    description: 'Pricing display test'
  }
}

export function ABTestProvider({ children }: ABTestProviderProps) {
  const [testAssignments, setTestAssignments] = useState<Record<string, string>>({})
  const [conversions, setConversions] = useState<Record<string, any[]>>({})

  useEffect(() => {
    // Initialize A/B test assignments
    const assignments: Record<string, string> = {}
    
    Object.entries(abTests).forEach(([testName, config]) => {
      // Check if user already has an assignment (persistent across sessions)
      const storedAssignment = localStorage.getItem(`ab_test_${testName}`)
      
      if (storedAssignment) {
        assignments[testName] = storedAssignment
      } else {
        // Assign variant based on weights
        const random = Math.random()
        let cumulativeWeight = 0
        
        for (let i = 0; i < config.variants.length; i++) {
          cumulativeWeight += config.weights[i]
          if (random <= cumulativeWeight) {
            assignments[testName] = config.variants[i]
            localStorage.setItem(`ab_test_${testName}`, config.variants[i])
            break
          }
        }
      }
    })
    
    setTestAssignments(assignments)
    
    // Track test exposure
    Object.entries(assignments).forEach(([testName, variant]) => {
      trackEvent('ab_test_exposure', { testName, variant })
    })
  }, [])

  const getVariant = (testName: string): string => {
    return testAssignments[testName] || 'A' // Default to variant A
  }

  const trackConversion = (testName: string, variant: string, action: string) => {
    const conversionData = {
      testName,
      variant,
      action,
      timestamp: new Date().toISOString(),
      userId: getUserId(),
      sessionId: getSessionId()
    }

    // Store locally
    setConversions(prev => ({
      ...prev,
      [testName]: [...(prev[testName] || []), conversionData]
    }))

    // Send to analytics (simulate)
    trackEvent('ab_test_conversion', conversionData)
    
    // Send to backend for analysis
    sendConversionToBackend(conversionData)
  }

  const getTestData = (testName: string) => {
    return {
      variant: getVariant(testName),
      conversions: conversions[testName] || [],
      config: abTests[testName as keyof typeof abTests]
    }
  }

  // Helper functions
  const getUserId = () => {
    let userId = localStorage.getItem('user_id')
    if (!userId) {
      userId = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
      localStorage.setItem('user_id', userId)
    }
    return userId
  }

  const getSessionId = () => {
    let sessionId = sessionStorage.getItem('session_id')
    if (!sessionId) {
      sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
      sessionStorage.setItem('session_id', sessionId)
    }
    return sessionId
  }

  const trackEvent = (eventName: string, data: any) => {
    // Simulate analytics tracking
    console.log(`Analytics Event: ${eventName}`, data)
    
    // In production, send to your analytics service
    // analytics.track(eventName, data)
  }

  const sendConversionToBackend = async (data: any) => {
    try {
      // Simulate API call to backend
      await fetch('/api/ab-test/conversion', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
      })
    } catch (error) {
      console.error('Failed to send conversion data:', error)
    }
  }

  const value: ABTestContextType = {
    getVariant,
    trackConversion,
    getTestData
  }

  return (
    <ABTestContext.Provider value={value}>
      {children}
    </ABTestContext.Provider>
  )
}

export function useABTest() {
  const context = useContext(ABTestContext)
  if (context === undefined) {
    throw new Error('useABTest must be used within an ABTestProvider')
  }
  return context
}
