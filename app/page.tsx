'use client'

import { useEffect, useState } from 'react'
import Navbar from '@/components/navbar'
import Hero from '@/components/hero'
import TrustBanner from '@/components/trust-banner'
import Services from '@/components/services'
import Features from '@/components/features'
import About from '@/components/about'
import Reviews from '@/components/reviews'
import CTA from '@/components/cta'
import Footer from '@/components/footer'
import ContactModal from '@/components/contact-modal' // Navin modal import

export default function Page() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className={`w-full min-h-screen bg-white transition-opacity duration-500 ${isLoading ? 'opacity-0' : 'opacity-100'}`}>
      <Navbar />
      <Hero />
      <TrustBanner />
      <Services />
      <Features />
      <About />
      <Reviews />
      <CTA />
      <Footer />
      <ContactModal /> {/* Modal add kela jene karun to kuthunhi open hoil */}
    </div>
  )
}