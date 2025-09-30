'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Leaf, Thermometer, Shield, Droplets, Zap, Recycle } from 'lucide-react'

const features = [
  {
    icon: <Leaf className="w-12 h-12" />,
    title: "100% Eco-Friendly",
    description: "Made from sustainable materials that are completely recyclable and biodegradable.",
    gradient: "from-green-400 to-green-600",
    color: "#10B981"
  },
  {
    icon: <Shield className="w-12 h-12" />,
    title: "Leak-Proof Design",
    description: "Advanced sealing technology ensures zero leaks, even when upside down.",
    gradient: "from-blue-500 to-blue-700",
    color: "#3B82F6"
  },
  {
    icon: <Thermometer className="w-12 h-12" />,
    title: "Temperature Control",
    description: "Keeps drinks hot for 12 hours or cold for 24 hours with double-wall insulation.",
    gradient: "from-red-400 to-red-600",
    color: "#EF4444"
  },
  {
    icon: <Droplets className="w-12 h-12" />,
    title: "BPA-Free Materials",
    description: "Safe, non-toxic materials that won't leach harmful chemicals into your drinks.",
    gradient: "from-purple-400 to-purple-600",
    color: "#8B5CF6"
  },
  {
    icon: <Zap className="w-12 h-12" />,
    title: "Quick Temperature",
    description: "Rapid heating and cooling technology for instant temperature changes.",
    gradient: "from-yellow-400 to-orange-500",
    color: "#F59E0B"
  },
  {
    icon: <Recycle className="w-12 h-12" />,
    title: "Recyclable Packaging",
    description: "100% recyclable packaging made from post-consumer recycled materials.",
    gradient: "from-teal-400 to-teal-600",
    color: "#14B8A6"
  }
]

export function FeaturesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Why Choose Our
            <span className="text-eco-green block">Eco Bottles?</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience the perfect blend of sustainability, functionality, and style with our premium eco-friendly water bottles.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 h-full">
                {/* Icon */}
                <div className={`w-20 h-20 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <div className="text-white">
                    {feature.icon}
                  </div>
                </div>
                
                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
