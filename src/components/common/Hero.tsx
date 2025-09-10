"use client"

import { useState, useEffect } from 'react'
import { Star, Heart, ShoppingCart, Award, Clock, Users, Sparkles, Gift } from 'lucide-react'
import Image from 'next/image'
import { Button } from '@/components/ui/Button'
import { useCart, useNotifications } from '@/store/useStore'

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const { addItem } = useCart()
  const { addNotification } = useNotifications()

  const handleOrderNow = () => {
    const product = {
      id: '1',
      name: 'سيروم كيكة بفيتامين E',
      price: 350,
      image: '/serum-product.svg',
      quantity: 1
    }
    
    addItem(product)
    addNotification({
      id: Date.now().toString(),
      type: 'success',
      message: 'تم إضافة المنتج إلى السلة بنجاح!'
    })
  }

  return (
    <section id="home" className="pt-20 pb-16 section-padding overflow-hidden">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className={`space-y-8 ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}>
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 rtl:space-x-reverse bg-gradient-to-r from-primary-100 to-secondary-100 dark:from-primary-900 dark:to-secondary-900 px-4 py-2 rounded-full animate-pulse-gentle shadow-lg">
              <Sparkles className="w-5 h-5 text-primary-600 dark:text-primary-400 animate-spin-slow" />
              <span className="text-sm font-medium text-primary-700 dark:text-primary-300">
                منتج مميز وحصري ✨
              </span>
            </div>

            {/* Title */}
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white font-display leading-tight">
                سيروم 
                <span className="text-gradient">كيكة</span>
                <br />
                بفيتامين E
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
                سيروم طبيعي مميز بفيتامين E لتغذية البشرة وإشراقها الطبيعي.
              </p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-white/50 dark:bg-gray-800/50 rounded-lg backdrop-blur-sm">
                <Clock className="w-6 h-6 text-primary-600 dark:text-primary-400 mx-auto mb-2" />
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">تحضير طازج</p>
              </div>
              <div className="text-center p-4 bg-white/50 dark:bg-gray-800/50 rounded-lg backdrop-blur-sm">
                <Heart className="w-6 h-6 text-primary-600 dark:text-primary-400 mx-auto mb-2" />
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">مكونات طبيعية</p>
              </div>
              <div className="text-center p-4 bg-white/50 dark:bg-gray-800/50 rounded-lg backdrop-blur-sm">
                <Users className="w-6 h-6 text-primary-600 dark:text-primary-400 mx-auto mb-2" />
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">رضا العملاء</p>
              </div>
            </div>

            {/* Price & Rating */}
            <div className="flex items-center justify-between bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 hover:shadow-2xl transition-all duration-300">
              <div>
                <div className="flex items-center space-x-1 rtl:space-x-reverse mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400 animate-twinkle" style={{animationDelay: `${i * 0.1}s`}} />
                  ))}
                  <span className="text-sm text-gray-600 dark:text-gray-400 mr-2">(4.9)</span>
                </div>
                <div className="flex items-baseline space-x-2 rtl:space-x-reverse">
                  <span className="text-3xl font-bold text-primary-600 dark:text-primary-400 animate-number-glow">350</span>
                  <span className="text-lg text-gray-600 dark:text-gray-400">جنيهًا مصريًا</span>
                  <span className="text-sm line-through text-gray-400">450 جنيهًا</span>
                </div>
                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                  <Gift className="w-4 h-4 text-green-600 dark:text-green-400" />
                  <p className="text-sm text-green-600 dark:text-green-400 font-medium">وفر 100 جنيهًا!</p>
                </div>
              </div>
              
              <Button 
                onClick={handleOrderNow}
                variant="gradient"
                size="xl"
                leftIcon={<ShoppingCart className="h-5 w-5" />}
                className="text-lg font-bold"
              >
                اطلب الآن
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center space-x-6 rtl:space-x-reverse text-sm text-gray-600 dark:text-gray-400">
              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>متوفر الآن</span>
              </div>
              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span>توصيل مجاني</span>
              </div>
              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span>ضمان الجودة</span>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className={`relative ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
            <div className="relative w-full h-[600px] rounded-3xl overflow-hidden shadow-2xl">
              {/* Placeholder for cake image */}
              <Image
                src="/serum-product.svg"
                alt="سيروم كيكة بفيتامين E للعناية بالبشرة"
                fill
                className="object-contain"
                priority
              />
              
              {/* Floating elements */}
              <div className="absolute top-4 right-4 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-full p-3 animate-bounce-gentle">
                <Heart className="w-6 h-6 text-red-500" />
              </div>
              
              <div className="absolute bottom-4 left-4 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-lg p-3">
                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-bold text-gray-900 dark:text-white">4.9</span>
                </div>
              </div>
            </div>
            
            {/* Background decoration */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary-200 dark:bg-primary-800 rounded-full opacity-50 animate-float"></div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-secondary-200 dark:bg-secondary-800 rounded-full opacity-50 animate-float" style={{animationDelay: '1s'}}></div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero