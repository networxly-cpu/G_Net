'use client'

import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import ContactModal from '@/components/contact-modal'
import Image from 'next/image'
import { CheckCircle2, Star, Users, ShieldAlert, Award } from 'lucide-react'

export default function AboutPage() {
  const openModal = () => {
    window.dispatchEvent(new Event('open-contact-modal'))
  }

  return (
    <div className="min-h-screen bg-white w-full overflow-x-hidden">
      <Navbar />

      <main className="w-full py-20 relative bg-gradient-to-b from-white via-cyan-50/20 to-white">
        <div className="absolute top-1/3 left-5 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-[120px] opacity-10 animate-pulse"></div>
        <div className="absolute bottom-1/3 right-5 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-[120px] opacity-10 animate-pulse" style={{ animationDelay: '2s' }}></div>

        <div className="w-full px-4 sm:px-8 lg:px-12">
          
          {/* Section 1: Hero Intro */}
          <div className="text-center mb-20 animate-fade-in-up">
            <span className="text-sm font-bold bg-blue-100 text-blue-700 px-4 py-2 rounded-full uppercase tracking-wider">
              The G Net Story
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 mt-6 mb-6 leading-tight">
              We Don't Just Connect Devices,<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">We Engineer Seamless Experiences</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              In today's digital era, slow internet and dropping signals put a hard brake on your growth. G Net was built to solve these problems at the root level and redefine what true connectivity means.
            </p>
          </div>

          {/* Section 2: Main Story */}
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20 mb-32 w-full">
            <div className="w-full lg:w-1/2 animate-slide-in-left">
              <div className="relative h-[450px] sm:h-[550px] w-full rounded-3xl overflow-hidden shadow-2xl p-0.5 bg-gradient-to-br from-blue-600 to-purple-600 group transform hover:scale-[1.02] transition-all duration-500">
                <div className="relative w-full h-full rounded-[22px] overflow-hidden bg-white">
                  <Image 
                    src="https://images.unsplash.com/photo-1600132806370-bf17e65e942f?w=800&h=1000&fit=crop" 
                    alt="G Net Enterprise Technical Work" 
                    fill 
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-950/50 via-transparent to-transparent z-10"></div>
                </div>
              </div>
            </div>

            <div className="w-full lg:w-1/2 space-y-6 animate-slide-in-right">
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
                Our Origin, Our <span className="text-blue-600">Vision!</span>
              </h2>
              
              <div className="space-y-4 text-gray-600 text-base md:text-lg leading-relaxed">
                <p>
                  <strong>G Net</strong> was founded with a single, uncompromising vision: "Zero Compromise on Speed and Security". There are many ISPs in the market, but simply plugging a wire into a router isn't real networking! What's truly needed is high-end signal engineering based on corporate standards and deep architectural understanding.
                </p>
                <p>
                  We've seen too often that local vendors install basic routers in large corporate spaces or multi-floor homes, leaving dead-zones that cause frustrating data latency and drop-rates. G Net's certified systems engineers conduct a complete study of your home's or office's blueprint before deploying our solutions.
                </p>
                <p>
                  We don't just use basic components. We deploy <strong>enterprise-grade world-class military encryption hardware, premium firewalls, and AI-powered high-density mesh combinations</strong>. No matter how heavy the load gets, our structural fidelity ensures your data speed remains at absolute top-tier levels.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl border border-gray-100">
                  <Award className="text-blue-600 shrink-0" size={24} />
                  <span className="font-bold text-gray-800 text-sm sm:text-base">Elite Certified Engineers</span>
                </div>
                <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl border border-gray-100">
                  <Users className="text-purple-600 shrink-0" size={24} />
                  <span className="font-bold text-gray-800 text-sm sm:text-base">500+ Premium Clients</span>
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Value Additions */}
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white p-10 md:p-16 rounded-3xl shadow-2xl mb-32 relative overflow-hidden w-full">
            <div className="absolute top-0 right-0 w-62 h-62 bg-white/10 rounded-full filter blur-xl transform translate-x-10 -translate-y-10"></div>
            
            <div className="text-center max-w-3xl mx-auto space-y-6 relative z-10">
              <h2 className="text-3xl md:text-4xl font-extrabold">What Do You Get With G Net?</h2>
              <p className="text-blue-100 text-base md:text-lg leading-relaxed">
                We don't just sell technology to our clients; we hand over long-term performance trust. Partnering with G Net means absolute freedom from every network connectivity worry!
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 text-left gap-4 pt-6 max-w-xl mx-auto">
                <div className="flex items-center gap-3"><CheckCircle2 className="text-cyan-300 shrink-0" size={20} /> <span className="font-semibold">99.9% Server Network Uptime</span></div>
                <div className="flex items-center gap-3"><CheckCircle2 className="text-cyan-300 shrink-0" size={20} /> <span className="font-semibold">Immaculate Clean Wire Management</span></div>
                <div className="flex items-center gap-3"><CheckCircle2 className="text-cyan-300 shrink-0" size={20} /> <span className="font-semibold">24/7 Dedicated Priority NOC Call</span></div>
                <div className="flex items-center gap-3"><CheckCircle2 className="text-cyan-300 shrink-0" size={20} /> <span className="font-semibold">Enterprise Next-Gen Firewalls</span></div>
              </div>
            </div>
          </div>

          {/* Section 4: Final CTA */}
          <div className="text-center max-w-2xl mx-auto space-y-6 mb-16">
            <h3 className="text-3xl font-extrabold text-gray-900">Let's Build a Lag-Free Future Together</h3>
            <p className="text-gray-600 text-base">
              Whether you need a customized site inspection survey blueprint for your personal villa or a high-end IT sector infrastructure setup, contact us right now.
            </p>
            <div className="pt-2">
              <button 
                onClick={openModal}
                className="px-10 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-bold text-lg hover:shadow-2xl transition-all transform hover:-translate-y-0.5"
              >
                Connect With Our Team Now
              </button>
            </div>
          </div>

        </div>
      </main>

      <Footer />
      <ContactModal />
    </div>
  )
}