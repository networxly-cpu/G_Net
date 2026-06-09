'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X, Wifi } from 'lucide-react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  // Form open function
  const openModal = () => window.dispatchEvent(new Event('open-contact-modal'))

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-lg w-full">
      <div className="w-full px-4 sm:px-8 lg:px-12">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex-shrink-0 flex items-center gap-2 group">
            <div className="p-2 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg group-hover:shadow-lg transition-all">
              <Wifi size={24} className="text-white" />
            </div>
            <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">G Net</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-gray-700 hover:text-blue-600 transition-colors font-medium relative group">Home<span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 group-hover:w-full transition-all duration-300"></span></Link>
            <Link href="/services" className="text-gray-700 hover:text-blue-600 transition-colors font-medium relative group">Services<span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 group-hover:w-full transition-all duration-300"></span></Link>
            <Link href="/about" className="text-gray-700 hover:text-blue-600 transition-colors font-medium relative group">About Us<span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 group-hover:w-full transition-all duration-300"></span></Link>
            <Link href="/contact" className="text-gray-700 hover:text-blue-600 transition-colors font-medium relative group">Contact<span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 group-hover:w-full transition-all duration-300"></span></Link>
          </div>

          {/* Activated CTA Button */}
          <button onClick={openModal} className="hidden md:inline-block px-6 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-400 transition-all duration-300 transform hover:scale-105 group">
            Get a Free Consultation
            <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">→</span>
          </button>

          <button className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4 space-y-3 animate-slide-in-down">
            <Link href="/" className="block text-gray-700 hover:text-blue-600 font-medium py-2">Home</Link>
            <Link href="/services" className="block text-gray-700 hover:text-blue-600 font-medium py-2">Services</Link>
            <Link href="/about" className="block text-gray-700 hover:text-blue-600 font-medium py-2">About Us</Link>
            <Link href="/contact" className="block text-gray-700 hover:text-blue-600 font-medium py-2">Contact</Link>
            {/* Activated Mobile Button */}
            <button onClick={openModal} className="w-full text-center mt-3 px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-semibold block">
              Get a Free Consultation
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}