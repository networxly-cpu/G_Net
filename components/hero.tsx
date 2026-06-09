'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { ChevronRight, Zap, Shield, Wifi } from 'lucide-react'

// 3 Premium Photos for the slider
const heroImages = [
  "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&h=900&fit=crop",
  "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&h=900&fit=crop",
  "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=900&fit=crop"
]

export default function Hero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  // Infinite slow slider logic
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length)
    }, 6000) // 6 seconds speed (ekdum slow)
    return () => clearInterval(timer)
  }, [])

  // Modal open function
  const openModal = () => {
    window.dispatchEvent(new Event('open-contact-modal'))
  }

  return (
    <section id="home" className="relative bg-gradient-to-b from-white via-blue-50 to-cyan-50 overflow-hidden pt-0">
      <div className="absolute top-20 right-10 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-bounce-slow"></div>
      <div className="absolute bottom-20 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-bounce-slow" style={{ animationDelay: '1s' }}></div>

      <div className="w-full px-4 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center min-h-[600px] md:min-h-[700px]">
          
          {/* Left side - Content */}
          <div className="px-4 sm:px-6 lg:px-8 py-12 md:py-0 animate-slide-in-left">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full mb-6 text-sm font-semibold">
              <Wifi size={16} />
              Fast, Reliable, Secure
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 leading-tight text-balance">
              Seamless{' '}
              <span className="text-gradient">Connectivity.</span>{' '}
              <span className="text-blue-600">Unmatched</span> Reliability.
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed max-w-xl text-pretty">
              Expert Wi-Fi installation and networking solutions for homes and
              businesses. Experience dead-zone-free, high-speed internet with G Net.
            </p>

            {/* CTA Buttons - Activated! */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button 
                onClick={openModal} 
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-400 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 group glow-effect"
              >
                <Zap size={20} className="group-hover:animate-bounce" />
                Book an Installation
                <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              
              <Link 
                href="/services" 
                className="px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold border-2 border-blue-200 hover:border-blue-400 hover:shadow-lg transition-all duration-300 transform hover:scale-105 flex justify-center items-center"
              >
                View Our Services
              </Link>
            </div>

            {/* Trust metrics */}
            <div className="flex gap-8 mt-10 flex-wrap">
              <div><div className="text-3xl font-bold text-blue-600">500+</div><p className="text-gray-600 text-sm">Happy Customers</p></div>
              <div><div className="text-3xl font-bold text-purple-600">24/7</div><p className="text-gray-600 text-sm">Support Available</p></div>
              <div><div className="text-3xl font-bold text-cyan-600">99.9%</div><p className="text-gray-600 text-sm">Uptime Guarantee</p></div>
            </div>
          </div>

          {/* Right side - Image Slider */}
          <div className="px-4 sm:px-6 lg:px-8 py-12 md:py-0 h-full animate-slide-in-right">
            <div className="relative h-[400px] md:h-[600px] bg-gradient-to-br from-blue-50 via-cyan-50 to-blue-100 rounded-3xl overflow-hidden shadow-2xl glow-effect-lg transform hover:scale-105 transition-transform duration-500">
              
              {/* Smooth Image Fading logic */}
              {heroImages.map((src, idx) => (
                <div 
                  key={idx}
                  className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${idx === currentImageIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                >
                  <Image src={src} alt="Networking setup" fill className="object-cover scale-105 hover:scale-110 transition-transform duration-[10000ms]" priority={idx === 0} />
                </div>
              ))}

              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/30 to-transparent z-20 pointer-events-none"></div>
            </div>

            <div className="absolute bottom-8 left-8 md:left-auto md:bottom-20 md:right-10 bg-white rounded-2xl shadow-lg p-6 max-w-xs animate-bounce-slow z-30 pointer-events-none">
              <div className="flex items-center gap-3 mb-2">
                <Shield size={24} className="text-green-500" />
                <div>
                  <p className="font-bold text-gray-900">100% Secure</p>
                  <p className="text-sm text-gray-600">Enterprise-grade security</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}