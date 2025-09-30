'use client'

import { useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Play, Star, CheckCircle, Droplets, Thermometer, Leaf, Zap } from 'lucide-react'
import { useABTest } from '@/contexts/ABTestContext'

export function HeroSection() {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 500], [0, -150])
  const opacity = useTransform(scrollY, [0, 300], [1, 0])
  
  const { getVariant } = useABTest()
  const headlineVariant = getVariant('headline')

  const headlines = {
    A: {
      title: "Sustainable Hydration",
      subtitle: "Made Simple",
      description: "Join thousands of eco-conscious individuals who've made the switch to sustainable hydration."
    },
    B: {
      title: "Eco-Friendly",
      subtitle: "Water Bottles",
      description: "Premium quality, sustainable materials, and innovative design for the modern lifestyle."
    }
  }

  const currentHeadline = headlines[headlineVariant as keyof typeof headlines]

  return (
    <section id="home" className="relative min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 overflow-hidden">
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0">
        <motion.div
          style={{ y }}
          className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-r from-emerald-200/40 to-blue-200/40 rounded-full blur-3xl"
        />
        <motion.div
          style={{ y: useTransform(scrollY, [0, 500], [0, -100]) }}
          className="absolute top-40 right-20 w-80 h-80 bg-gradient-to-r from-pink-200/40 to-purple-200/40 rounded-full blur-3xl"
        />
        <motion.div
          style={{ y: useTransform(scrollY, [0, 500], [0, -200]) }}
          className="absolute bottom-20 left-1/4 w-72 h-72 bg-gradient-to-r from-yellow-200/40 to-orange-200/40 rounded-full blur-3xl"
        />
        
        {/* Additional floating elements */}
        <motion.div
          animate={{ 
            y: [0, -30, 0],
            x: [0, 20, 0]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/3 right-1/3 w-32 h-32 bg-white/30 rounded-full blur-sm"
        />
        <motion.div
          animate={{ 
            y: [0, 20, 0],
            x: [0, -15, 0]
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/3 left-1/4 w-24 h-24 bg-white/20 rounded-full blur-sm"
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-20 lg:pt-32 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[80vh]">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            style={{ opacity }}
            className="space-y-10"
          >
            {/* Enhanced Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center space-x-3 bg-white/90 backdrop-blur-sm px-8 py-4 rounded-full text-sm font-medium text-emerald-700 shadow-lg border border-white/20"
            >
              <Star className="w-5 h-5 fill-current" />
              <span>4.9/5 Customer Rating</span>
              <CheckCircle className="w-5 h-5 text-green-500" />
            </motion.div>

            {/* Enhanced Headlines */}
            <div className="space-y-8">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-6xl lg:text-7xl xl:text-8xl font-bold text-gray-900 leading-tight"
              >
                {currentHeadline.title}
                <br />
                <span className="bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">{currentHeadline.subtitle}</span>
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-2xl text-gray-600 max-w-lg leading-relaxed"
              >
                {currentHeadline.description}
              </motion.p>
            </div>

            {/* Enhanced CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-6"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600 text-white font-semibold px-10 py-5 rounded-2xl transition-all duration-300 transform hover:shadow-xl flex items-center justify-center space-x-3 text-xl"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-6 h-6" />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white/90 backdrop-blur-sm border-2 border-emerald-500 text-emerald-600 hover:bg-emerald-500 hover:text-white font-semibold px-10 py-5 rounded-2xl transition-all duration-300 transform hover:shadow-xl flex items-center justify-center space-x-3 text-xl"
              >
                <Play className="w-6 h-6" />
                <span>Watch Demo</span>
              </motion.button>
            </motion.div>

            {/* Enhanced Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="grid grid-cols-3 gap-8 pt-8"
            >
              <div className="text-center">
                <div className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">50K+</div>
                <div className="text-sm text-gray-600 font-medium">Happy Customers</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">99%</div>
                <div className="text-sm text-gray-600 font-medium">Satisfaction Rate</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">5★</div>
                <div className="text-sm text-gray-600 font-medium">Average Rating</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Enhanced Product Display */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10">
              <motion.div
                animate={{ 
                  y: [0, -20, 0],
                  rotate: [0, 5, 0]
                }}
                transition={{ 
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="w-full max-w-lg mx-auto"
              >
                <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-10 shadow-2xl border border-white/20">
                  {/* Main Product Shape */}
                  <div className="aspect-square bg-gradient-to-br from-emerald-400 via-emerald-500 to-emerald-600 rounded-2xl relative overflow-hidden">
                    {/* Geometric Pattern */}
                    <div className="absolute inset-0 opacity-30">
                      <div className="absolute top-12 left-12 w-24 h-24 bg-white/40 rounded-full"></div>
                      <div className="absolute top-20 right-16 w-16 h-16 bg-white/30 rounded-full"></div>
                      <div className="absolute bottom-16 left-16 w-20 h-20 bg-white/35 rounded-full"></div>
                      <div className="absolute bottom-12 right-12 w-12 h-12 bg-white/40 rounded-full"></div>
                      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white/25 rounded-full"></div>
                    </div>
                    
                    {/* Product Icon */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-40 h-40 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg">
                        <Droplets className="w-20 h-20 text-white drop-shadow-lg" />
                      </div>
                    </div>
                    
                    {/* Product Badge */}
                    <div className="absolute top-6 right-6 bg-white/90 text-emerald-600 px-4 py-2 rounded-full text-sm font-medium shadow-lg">
                      Best Seller
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
            
            {/* Enhanced Floating Elements */}
            <motion.div
              animate={{ y: [0, -30, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-6 -right-6 w-20 h-20 bg-emerald-400/30 rounded-full blur-sm"
            />
            <motion.div
              animate={{ y: [0, 30, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 w-24 h-24 bg-blue-400/30 rounded-full blur-sm"
            />
            <motion.div
              animate={{ 
                y: [0, -20, 0],
                x: [0, 15, 0]
              }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/4 -left-10 w-16 h-16 bg-white/40 rounded-full blur-sm"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
