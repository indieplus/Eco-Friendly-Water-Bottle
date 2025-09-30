'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { HeroSection } from '@/components/HeroSection'
import { FeaturesSection } from '@/components/FeaturesSection'
import { ProductShowcase } from '@/components/ProductShowcase'
import { TestimonialsSection } from '@/components/TestimonialsSection'
import { NewsletterForm } from '@/components/NewsletterForm'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { LoadingSpinner } from '@/components/LoadingSpinner'
import { ABTestProvider } from '@/contexts/ABTestContext'

export default function HomePage() {
  const [isLoading, setIsLoading] = useState(true)
  
  // Simulate page load with realistic timing
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1500)
    
    return () => clearTimeout(timer)
  }, [])

  // Performance monitoring
  useEffect(() => {
    if (typeof window !== 'undefined') {
      // Track page load performance
      const perfData = performance.getEntriesByType('navigation')[0]
      console.log('Page Load Time:', perfData?.loadEventEnd - perfData?.navigationStart, 'ms')
    }
  }, [])

  if (isLoading) {
    return <LoadingSpinner />
  }

  return (
    <ABTestProvider>
      <div className="min-h-screen bg-white">
        <Header />
        
        <main className="relative">
          <HeroSection />
          <FeaturesSection />
          <ProductShowcase />
          <TestimonialsSection />
          <NewsletterForm />
        </main>
        
        <Footer />
      </div>
    </ABTestProvider>
  )
}
