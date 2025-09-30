'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Environmental Activist",
    location: "San Francisco, CA",
    avatar: "👩‍💼",
    rating: 5,
    text: "I've been using EcoBottle for 6 months now and it's completely changed my daily routine. The temperature retention is incredible - my coffee stays hot for hours! Plus, knowing I'm reducing plastic waste makes me feel great about my purchase.",
    verified: true
  },
  {
    id: 2,
    name: "Mike Chen",
    role: "Fitness Enthusiast",
    location: "Austin, TX",
    avatar: "👨‍💻",
    rating: 5,
    text: "As someone who works out daily, I need a bottle that can keep up. The EcoSport Ultra is perfect - leak-proof, durable, and keeps my water cold even during intense workouts. The design is sleek too!",
    verified: true
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "Busy Mom",
    location: "Denver, CO",
    avatar: "👩‍👧‍👦",
    rating: 5,
    text: "Perfect for my busy lifestyle! The EcoMini fits perfectly in my purse and the kids love the fun colors. It's lightweight but sturdy enough to handle being dropped (which happens a lot with toddlers around).",
    verified: true
  },
  {
    id: 4,
    name: "David Park",
    role: "Office Worker",
    location: "Seattle, WA",
    avatar: "👨‍💼",
    rating: 5,
    text: "I was skeptical about the price at first, but this bottle has paid for itself. I've saved so much money on bottled water and the quality is outstanding. The customer service team is also fantastic!",
    verified: true
  },
  {
    id: 5,
    name: "Lisa Thompson",
    role: "Travel Blogger",
    location: "Portland, OR",
    avatar: "👩‍✈️",
    rating: 5,
    text: "I travel constantly and this bottle has been a game-changer. It's TSA-friendly, keeps liquids at perfect temperature, and the leak-proof design means no more spills in my backpack. Highly recommend!",
    verified: true
  },
  {
    id: 6,
    name: "James Wilson",
    role: "Student",
    location: "Boston, MA",
    avatar: "👨‍🎓",
    rating: 5,
    text: "As a college student, I needed something affordable but reliable. The EcoClassic Pro exceeded my expectations. Great value for money and it's helped me stay hydrated during long study sessions.",
    verified: true
  }
]

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const currentTestimonial = testimonials[currentIndex]

  return (
    <section id="reviews" ref={ref} className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            What Our Customers
            <span className="text-eco-green"> Are Saying</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join thousands of satisfied customers who've made the switch to sustainable hydration.
          </p>
        </motion.div>

        {/* Main Testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 lg:p-12 shadow-xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial.id}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="text-center"
              >
                {/* Quote Icon */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2 }}
                  className="w-16 h-16 bg-eco-green/10 rounded-full flex items-center justify-center mx-auto mb-8"
                >
                  <Quote className="w-8 h-8 text-eco-green" />
                </motion.div>

                {/* Rating */}
                <div className="flex justify-center space-x-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-6 h-6 text-yellow-400 fill-current"
                    />
                  ))}
                </div>

                {/* Testimonial Text */}
                <blockquote className="text-xl lg:text-2xl text-gray-700 leading-relaxed mb-8 font-medium">
                  "{currentTestimonial.text}"
                </blockquote>

                {/* Customer Info */}
                <div className="flex items-center justify-center space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-eco-green to-eco-green-light rounded-full flex items-center justify-center text-2xl">
                    {currentTestimonial.avatar}
                  </div>
                  <div className="text-left">
                    <h4 className="text-lg font-semibold text-gray-900">
                      {currentTestimonial.name}
                    </h4>
                    <p className="text-gray-600">{currentTestimonial.role}</p>
                    <p className="text-sm text-gray-500">{currentTestimonial.location}</p>
                    {currentTestimonial.verified && (
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 mt-1">
                        ✓ Verified Purchase
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-center space-x-4 mt-8">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={prevTestimonial}
                className="p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-shadow"
              >
                <ChevronLeft className="w-6 h-6 text-gray-600" />
              </motion.button>

              {/* Dots */}
              <div className="flex space-x-2">
                {testimonials.map((_, index) => (
                  <motion.button
                    key={index}
                    whileHover={{ scale: 1.2 }}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentIndex
                        ? 'bg-eco-green'
                        : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                  />
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={nextTestimonial}
                className="p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-shadow"
              >
                <ChevronRight className="w-6 h-6 text-gray-600" />
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-16"
        >
          <div className="text-center">
            <div className="text-3xl font-bold text-eco-green mb-2">50,000+</div>
            <div className="text-gray-600">Happy Customers</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-eco-green mb-2">4.9/5</div>
            <div className="text-gray-600">Average Rating</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-eco-green mb-2">98%</div>
            <div className="text-gray-600">Would Recommend</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-eco-green mb-2">24/7</div>
            <div className="text-gray-600">Customer Support</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
