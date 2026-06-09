'use client'

import { CheckCircle, Users, Clock, Zap, DollarSign, Award, Shield, Headphones, Lightbulb, TrendingUp } from 'lucide-react'

export default function Features() {
  const features = [
    { icon: Award, title: 'Certified Technicians', description: 'Industry-certified professionals with 10+ years of expertise.', color: 'from-blue-500 to-blue-600', bgColor: 'bg-blue-50' },
    { icon: Clock, title: '24/7 Customer Support', description: 'Round-the-clock support to keep your network running.', color: 'from-purple-500 to-purple-600', bgColor: 'bg-purple-50' },
    { icon: Zap, title: 'Lightning Fast Speeds', description: 'Experience blazing-fast internet with 10Gbps capacity.', color: 'from-yellow-500 to-orange-600', bgColor: 'bg-yellow-50' },
    { icon: DollarSign, title: 'Transparent Pricing', description: 'No hidden fees. Clear, upfront pricing for all services.', color: 'from-green-500 to-green-600', bgColor: 'bg-green-50' },
    { icon: Shield, title: 'Enterprise Security', description: 'Military-grade encryption and firewall protection.', color: 'from-red-500 to-pink-600', bgColor: 'bg-red-50' },
    { icon: Headphones, title: 'Dedicated Support Team', description: 'Personal account manager for your business needs.', color: 'from-cyan-500 to-cyan-600', bgColor: 'bg-cyan-50' },
    { icon: Lightbulb, title: 'Smart Solutions', description: 'AI-powered network optimization and monitoring.', color: 'from-indigo-500 to-indigo-600', bgColor: 'bg-indigo-50' },
    { icon: TrendingUp, title: 'Scalable Infrastructure', description: 'Grow your network with our flexible solutions.', color: 'from-violet-500 to-violet-600', bgColor: 'bg-violet-50' },
  ]

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-gray-50 via-white to-blue-50">
      {/* w-full kela aahe ithe */}
      <div className="w-full px-4 sm:px-8 lg:px-12">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Why Choose <span className="text-gradient">G Net?</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We bring reliability, expertise, and innovation to every project
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className={`${feature.bgColor} rounded-2xl p-6 text-center transform hover:scale-105 transition-all duration-300 hover:shadow-2xl border border-gray-100 animate-fade-in-up`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`inline-flex p-4 bg-gradient-to-br ${feature.color} rounded-full mb-4 text-white shadow-lg`}>
                  <Icon size={32} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}