'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { ShoppingCart, Star, Zap, Shield, Droplets, Thermometer, Leaf, Lock } from 'lucide-react'

const products = [
  {
    id: 1,
    name: "EcoClassic Pro",
    price: 29.99,
    originalPrice: 39.99,
    rating: 4.9,
    reviews: 1247,
    gradient: "from-emerald-400 via-emerald-500 to-emerald-600",
    accentColor: "#10B981",
    colors: ["#10B981", "#3B82F6", "#6B7280"],
    colorNames: ["Forest Green", "Ocean Blue", "Charcoal Gray"],
    features: ["12hr Temperature", "Leak-Proof", "BPA-Free"],
    badge: "Best Seller",
    description: "Premium stainless steel with double-wall insulation",
    icon: <Thermometer className="w-12 h-12" />
  },
  {
    id: 2,
    name: "EcoSport Ultra",
    price: 39.99,
    originalPrice: 49.99,
    rating: 4.8,
    reviews: 892,
    gradient: "from-slate-600 via-slate-700 to-slate-800",
    accentColor: "#1F2937",
    colors: ["#1F2937", "#FFFFFF", "#EF4444"],
    colorNames: ["Midnight Black", "Pearl White", "Crimson Red"],
    features: ["24hr Temperature", "Shock-Resistant", "Quick-Fill"],
    badge: "Premium",
    description: "Athletic-grade construction for active lifestyles",
    icon: <Shield className="w-12 h-12" />
  },
  {
    id: 3,
    name: "EcoMini Compact",
    price: 19.99,
    originalPrice: 24.99,
    rating: 4.7,
    reviews: 634,
    gradient: "from-pink-400 via-pink-500 to-pink-600",
    accentColor: "#EC4899",
    colors: ["#EC4899", "#8B5CF6", "#F59E0B"],
    colorNames: ["Rose Pink", "Lavender Purple", "Sunset Yellow"],
    features: ["8hr Temperature", "Lightweight", "Portable"],
    badge: "Compact",
    description: "Perfect size for on-the-go hydration",
    icon: <Leaf className="w-12 h-12" />
  }
]

export function ProductShowcase() {
  const [selectedProduct, setSelectedProduct] = useState(products[0])
  const [selectedColor, setSelectedColor] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const handleAddToCart = async () => {
    setIsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsLoading(false)
  }

  return (
    <section ref={ref} className="py-24 bg-gradient-to-br from-slate-50 via-white to-blue-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-r from-emerald-200/30 to-blue-200/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-r from-pink-200/30 to-purple-200/30 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-yellow-200/20 to-orange-200/20 rounded-full blur-2xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-emerald-100 to-blue-100 px-6 py-3 rounded-full text-emerald-700 font-medium mb-6">
            <Star className="w-5 h-5 fill-current" />
            <span>Premium Quality</span>
          </div>
          <h2 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Choose Your Perfect
            <span className="bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent block">Eco Bottle</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Premium quality, sustainable materials, and innovative design for every lifestyle
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Product Display */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20">
              <motion.div
                animate={{ 
                  y: [0, -10, 0],
                  rotate: [0, 2, 0]
                }}
                transition={{ 
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="relative aspect-square rounded-2xl overflow-hidden"
              >
                {/* Main Product Shape */}
                <div className={`w-full h-full bg-gradient-to-br ${selectedProduct.gradient} rounded-2xl relative`}>
                  {/* Geometric Pattern Overlay */}
                  <div className="absolute inset-0 opacity-30">
                    <div className="absolute top-8 left-8 w-20 h-20 bg-white/40 rounded-full"></div>
                    <div className="absolute top-16 right-12 w-12 h-12 bg-white/30 rounded-full"></div>
                    <div className="absolute bottom-12 left-12 w-16 h-16 bg-white/35 rounded-full"></div>
                    <div className="absolute bottom-8 right-8 w-8 h-8 bg-white/40 rounded-full"></div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-white/25 rounded-full"></div>
                  </div>
                  
                  {/* Product Icon */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-32 h-32 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg">
                      <div className="text-white drop-shadow-lg">
                        {selectedProduct.icon}
                      </div>
                    </div>
                  </div>
                  
                  {/* Floating Elements */}
                  <motion.div
                    animate={{ y: [0, -20, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -top-4 -right-4 w-20 h-20 bg-white/30 rounded-full blur-sm"
                  />
                  <motion.div
                    animate={{ y: [0, 20, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -bottom-4 -left-4 w-24 h-24 bg-white/20 rounded-full blur-sm"
                  />
                </div>
              </motion.div>
              
              {/* Product Info */}
              <div className="mt-8 text-center">
                <h3 className="text-3xl font-bold text-gray-900 mb-3">
                  {selectedProduct.name}
                </h3>
                <p className="text-gray-600 mb-6 text-lg">
                  {selectedProduct.description}
                </p>
                
                {/* Color Selection */}
                <div className="flex justify-center space-x-4 mb-8">
                  {selectedProduct.colors.map((color, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedColor(index)}
                      className={`w-10 h-10 rounded-full border-3 transition-all duration-300 ${
                        selectedColor === index 
                          ? 'border-gray-400 scale-110 shadow-lg' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      style={{ backgroundColor: color }}
                      title={selectedProduct.colorNames[index]}
                    />
                  ))}
                </div>
                
                {/* Price */}
                <div className="flex items-center justify-center space-x-4 mb-8">
                  <span className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
                    ${selectedProduct.price}
                  </span>
                  <span className="text-2xl text-gray-400 line-through">
                    ${selectedProduct.originalPrice}
                  </span>
                </div>
                
                {/* Add to Cart Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleAddToCart}
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600 text-white font-semibold px-8 py-4 rounded-2xl transition-all duration-300 transform hover:shadow-xl disabled:opacity-50 flex items-center justify-center space-x-2"
                >
                  {isLoading ? (
                    <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <ShoppingCart className="w-6 h-6" />
                      <span className="text-lg">Add to Cart</span>
                    </>
                  )}
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Product Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            {products.map((product, index) => (
              <motion.button
                key={product.id}
                onClick={() => setSelectedProduct(product)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full p-6 rounded-2xl transition-all duration-300 ${
                  selectedProduct.id === product.id
                    ? 'bg-gradient-to-r from-emerald-500 to-blue-500 text-white shadow-xl'
                    : 'bg-white text-gray-900 hover:shadow-lg border border-gray-100'
                }`}
              >
                <div className="flex items-center space-x-6">
                  <div className="relative w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0">
                    <div className={`w-full h-full bg-gradient-to-br ${product.gradient} rounded-2xl flex items-center justify-center`}>
                      <div className="text-white/90">
                        {product.icon}
                      </div>
                    </div>
                    <div className={`absolute top-2 left-2 px-3 py-1 rounded-full text-xs font-medium ${
                      selectedProduct.id === product.id
                        ? 'bg-white text-emerald-600'
                        : 'bg-emerald-500 text-white'
                    }`}>
                      {product.badge}
                    </div>
                  </div>
                  
                  <div className="flex-1 text-left">
                    <h4 className="font-bold text-xl mb-2">
                      {product.name}
                    </h4>
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-5 h-5 ${
                              i < Math.floor(product.rating)
                                ? 'fill-current text-yellow-400'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span className={`text-sm font-medium ${
                        selectedProduct.id === product.id ? 'text-white/80' : 'text-gray-600'
                      }`}>
                        {product.rating} ({product.reviews} reviews)
                      </span>
                    </div>
                    <div className="flex items-center space-x-4">
                      <span className={`text-2xl font-bold ${
                        selectedProduct.id === product.id ? 'text-white' : 'text-emerald-600'
                      }`}>
                        ${product.price}
                      </span>
                      <span className={`text-lg line-through ${
                        selectedProduct.id === product.id ? 'text-white/60' : 'text-gray-400'
                      }`}>
                        ${product.originalPrice}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.button>
            ))}
          </motion.div>
        </div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid md:grid-cols-3 gap-8 mt-24"
        >
          {[
            {
              icon: <Zap className="w-10 h-10" />,
              title: "Fast Shipping",
              description: "Free 2-day delivery on all orders",
              gradient: "from-yellow-400 to-orange-500"
            },
            {
              icon: <Shield className="w-10 h-10" />,
              title: "Lifetime Warranty",
              description: "30-day money-back guarantee",
              gradient: "from-blue-500 to-blue-600"
            },
            {
              icon: <Droplets className="w-10 h-10" />,
              title: "Eco-Friendly",
              description: "100% sustainable materials",
              gradient: "from-green-400 to-green-600"
            }
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
              className="text-center p-8 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-white/20"
            >
              <div className={`w-20 h-20 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center mx-auto mb-6 text-white shadow-lg`}>
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-lg">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
