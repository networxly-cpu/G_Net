'use client'

import Image from 'next/image'
import Link from 'next/link' // Next.js Link import kela
import { CheckCircle } from 'lucide-react'

export default function About() {
  const highlights = [
    'Over 10+ years of industry experience',
    'Trusted by 500+ satisfied customers',
    'Dedicated to quality hardware & installation',
    'Customer-first approach to every project',
  ]

  return (
    <section id="about" className="py-16 md:py-24 bg-gradient-to-b from-cyan-50 via-white to-blue-50 w-full">
      <div className="w-full px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left side - Image */}
          <div className="order-2 md:order-1 animate-slide-in-left">
            <div className="relative h-[400px] md:h-[500px] bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-3xl overflow-hidden shadow-2xl glow-effect-lg transform hover:scale-105 transition-transform duration-500">
              <Image
                src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600&h=700&fit=crop"
                alt="G Net professional team"
                fill
                className="object-cover opacity-95 hover:opacity-100 transition-opacity duration-300"
              />
            </div>
          </div>

          {/* Right side - Content */}
          <div className="order-1 md:order-2 animate-slide-in-right">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              About <span className="text-gradient">G Net</span>
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              At G Net, we are committed to bridging the connectivity gap. Our team of
              certified professionals brings together years of expertise, dedication to
              quality hardware, and a customer-first approach to every project we
              undertake.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Whether you&apos;re a homeowner looking to eliminate Wi-Fi dead zones or a
              business seeking robust, scalable network infrastructure, G Net is your
              trusted partner for seamless connectivity.
            </p>

            {/* Highlights */}
            <div className="space-y-4 mb-8">
              {highlights.map((highlight, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="text-blue-700 flex-shrink-0" size={24} />
                  <span className="text-gray-700 font-medium">{highlight}</span>
                </div>
              ))}
            </div>

            {/* Navin Learn More Button to route /about subpage with 3D premium transition */}
            <div className="pt-2">
              <Link 
                href="/about"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all shadow-md shadow-blue-100"
              >
                Learn More About Us →
              </Link>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}