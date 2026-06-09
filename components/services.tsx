'use client'

import Image from 'next/image'
import Link from 'next/link' // Next.js Link import kela page routing sathi
import { Wifi, Shield, Wrench, Lock } from 'lucide-react'

export default function Services() {
  const services = [
    {
      icon: Wifi,
      title: 'Residential Wi-Fi Setup',
      description: 'Say goodbye to dead zones with our mesh network installations. Seamless coverage throughout your home.',
      image: 'https://images.unsplash.com/photo-1614064641913-6b7140414c71?w=600&h=400&fit=crop',
      gradient: 'from-blue-500 to-cyan-500',
      id: 'residential' // Specific section id link karnyasaathi
    },
    {
      icon: Shield,
      title: 'Corporate Networking',
      description: 'High-capacity, secure, and scalable network infrastructure for modern offices.',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop',
      gradient: 'from-purple-500 to-pink-500',
      id: 'corporate'
    },
    {
      icon: Wrench,
      title: 'Network Troubleshooting',
      description: 'Fast diagnostics and repair for your existing internet setup. 24/7 support available.',
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop',
      gradient: 'from-orange-500 to-red-500',
      id: 'troubleshooting'
    },
    {
      icon: Lock,
      title: 'Security & Firewall',
      description: 'Keeping your personal and business data safe from external threats.',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=400&fit=crop',
      gradient: 'from-green-500 to-emerald-500',
      id: 'security'
    },
  ]

  return (
    <section id="services" className="py-16 md:py-24 bg-gradient-to-b from-white via-blue-50 to-cyan-50 w-full">
      <div className="w-full px-4 sm:px-8 lg:px-12">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive networking solutions tailored to your needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 transform hover:scale-105 hover:-translate-y-2 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                {/* Image */}
                <div className={`relative h-64 bg-gradient-to-br ${service.gradient} overflow-hidden`}>
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover hover:scale-110 transition-transform duration-700 opacity-90 hover:opacity-100"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t from-black/20 to-transparent`}></div>
                </div>

                {/* Content */}
                <div className="p-8">
                  <div className={`inline-flex p-4 bg-gradient-to-br ${service.gradient} rounded-xl mb-4 text-white shadow-lg`}>
                    <Icon size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                  
                  {/* Button la Link wrapper madhe conversion kele code clean alignment sathi */}
                  <Link 
                    href={`/services#${service.id}`}
                    className={`mt-6 inline-flex items-center gap-2 px-6 py-2 bg-gradient-to-r ${service.gradient} text-white rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all`}
                  >
                    Learn More →
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}