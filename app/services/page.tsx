'use client'

import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import ContactModal from '@/components/contact-modal'
import Image from 'next/image'
import { Wifi, Server, ShieldCheck, Zap, CheckCircle2, ArrowRight } from 'lucide-react'

export default function ServicesPage() {
  const detailedServices = [
    {
      id: 'residential',
      title: 'Residential Wi-Fi Optimization',
      tagline: 'Say Goodbye to Dead Zones & Buffering Forever',
      icon: Wifi,
      image: 'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?w=800&h=600&fit=crop',
      gradient: 'from-blue-600 to-cyan-500',
      description: 'With G Net\'s advanced smart mesh routing technology, you can now experience uninterrupted, ultra-high-speed connectivity throughout your entire home (whether it\'s a 2BHK or a multi-floor bungalow). We completely eliminate signal drops caused by corners, thick walls, and distance.',
      points: [
        'Custom Whole-Home Mesh System Installation',
        'Smart Signal Diagnostics & Strategic Router Placement',
        'Multi-device Heavy Load Balancing (4K Streaming & Gaming)',
        'Smart Home IoT Devices Seamless Integration',
        'Parental Controls & Guest Network Configurations'
      ]
    },
    {
      id: 'corporate',
      title: 'Corporate Network Infrastructure',
      tagline: 'Scalable, High-Capacity Networks for Elite Workspaces',
      icon: Server,
      image: 'https://images.unsplash.com/photo-1551739440-5dd934d3a94a?w=800&h=600&fit=crop',
      gradient: 'from-purple-600 to-pink-500',
      description: 'In business, a single second of downtime means massive losses. G Net provides corporate offices with solid structured cabling, high-density server racks, and powerful access points. Whether your company has 20 employees or 500+, the network load is distributed seamlessly.',
      points: [
        'End-to-End Structured Cat6/Cat7 Cabling & Rack Setup',
        'High-Density Dual-Band Access Points Deployment',
        'VLAN Isolation, Bandwidth Allocation & QoS Configurations',
        'Zero-Lag Network Architectures for Server & VoIP Traffic',
        'Scalable Frameworks for Future Office Expansion'
      ]
    },
    {
      id: 'security',
      title: 'Advanced Security & Firewalls',
      tagline: 'Military-Grade Shield to Protect Your Business Data',
      icon: ShieldCheck,
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=600&fit=crop',
      gradient: 'from-green-600 to-emerald-500',
      description: 'Protecting your personal and financial assets from hackers, malware, and cyber threats is our ultimate responsibility. We deploy enterprise-level Next-Generation Firewalls (NGFW) and advanced network monitoring systems, reducing data leak probabilities to absolute zero.',
      points: [
        'Next-Gen Firewall (NGFW) Installation & Rule Tuning',
        'Secure Remote Work Solutions (Encrypted Enterprise VPNs)',
        'Intrusion Detection & Prevention Systems (IDS/IPS)',
        'Real-time Network Traffic Monitoring & Threat Alerts',
        'Employee Web Access Content Filtering & Restrictions'
      ]
    },
    {
      id: 'troubleshooting',
      title: 'Diagnostics & Network Maintenance',
      tagline: 'Lightning-Fast Repairs & 24/7 Priority Support Audits',
      icon: Zap,
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=600&fit=crop',
      gradient: 'from-orange-600 to-red-500',
      description: 'Experiencing frequent connection drops? Is your internet crawling? G Net\'s certified support engineers use smart packet-sniffing and hardware health audits to find the root cause quickly. We also provide highly reliable Annual Maintenance Contracts (AMC).',
      points: [
        'Advanced Network Latency & Jitter Diagnostic Testing',
        'Old Faulty Wiring Replacement & Server Cable Management',
        'Firmware Security Patches & Router Hardware Optimization',
        '24/7 Remote Monitoring & Urgent On-Site Support Teams',
        'Comprehensive Network Performance & Speed Health Audits'
      ]
    }
  ]

  const openModal = () => {
    window.dispatchEvent(new Event('open-contact-modal'))
  }

  return (
    <div className="min-h-screen bg-white w-full overflow-x-hidden">
      <Navbar />
      
      <main className="w-full py-20 relative bg-gradient-to-b from-white via-blue-50/30 to-white">
        <div className="absolute top-40 left-10 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-[100px] opacity-10 animate-pulse"></div>
        <div className="absolute top-80 right-10 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-[100px] opacity-10 animate-pulse" style={{ animationDelay: '3s' }}></div>

        <div className="w-full px-4 sm:px-8 lg:px-12 text-center mb-24 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-5 py-2 rounded-full mb-6 text-sm font-bold shadow-lg shadow-blue-200">
            Enterprise Solutions
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
            Our Premium <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Networking Services</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From seamless residential setups to high-security corporate infrastructures, we design and deploy top-tier hardware ecosystems tailored to eliminate downtime.
          </p>
        </div>

        <div className="w-full px-4 sm:px-8 lg:px-12 space-y-32">
          {detailedServices.map((service, index) => {
            const Icon = service.icon
            const isEven = index % 2 === 0

            return (
              <div key={service.id} className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-20 w-full`}>
                <div className={`w-full lg:w-1/2 ${isEven ? 'order-1' : 'order-1 lg:order-2'} animate-slide-in-left`}>
                  <div className={`relative h-[350px] sm:h-[450px] w-full rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br ${service.gradient} p-0.5 group transform hover:scale-[1.03] transition-all duration-500`}>
                    <div className="relative w-full h-full rounded-[22px] overflow-hidden bg-white">
                      <Image src={service.image} alt={service.title} fill className="object-cover group-hover:scale-110 transition-transform duration-700 opacity-95 group-hover:opacity-100" />
                      <div className="absolute inset-0 bg-gradient-to-t from-gray-950/40 via-transparent to-transparent z-10 pointer-events-none"></div>
                    </div>
                  </div>
                </div>

                <div className={`w-full lg:w-1/2 ${isEven ? 'order-2' : 'order-2 lg:order-1'} space-y-6 animate-slide-in-right`}>
                  <div className={`inline-flex p-4 bg-gradient-to-br ${service.gradient} text-white rounded-2xl shadow-xl shadow-blue-100 transform group-hover:rotate-6 transition-transform`}>
                    <Icon size={28} />
                  </div>
                  
                  <div>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2">{service.title}</h2>
                    <p className={`text-base font-bold text-transparent bg-clip-text bg-gradient-to-r ${service.gradient} uppercase tracking-wider`}>
                      {service.tagline}
                    </p>
                  </div>

                  <p className="text-gray-600 text-lg leading-relaxed">{service.description}</p>

                  <div className="space-y-3 pt-2">
                    {service.points.map((point, pIdx) => (
                      <div key={pIdx} className="flex items-start gap-3">
                        <CheckCircle2 className="text-blue-600 mt-1 shrink-0" size={20} />
                        <span className="text-gray-700 font-medium text-base">{point}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-6">
                    <button 
                      onClick={openModal} 
                      className={`inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r ${service.gradient} text-white rounded-xl font-bold text-base hover:shadow-2xl transition-all transform hover:-translate-y-0.5 group`}
                    >
                      Book This Service 
                      <ArrowRight size={18} className="transform group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="w-full px-4 sm:px-8 lg:px-12 mt-40">
          <div className="w-full bg-gradient-to-br from-gray-900 to-gray-950 p-12 md:p-20 rounded-3xl shadow-2xl relative overflow-hidden text-center border border-gray-800">
            <div className="absolute -top-20 -left-20 w-64 h-64 bg-blue-600 rounded-full filter blur-[120px] opacity-30"></div>
            <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-purple-600 rounded-full filter blur-[120px] opacity-30"></div>
            
            <div className="relative z-10 max-w-3xl mx-auto space-y-6">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white">Need a Custom Networking Plan?</h2>
              <p className="text-gray-400 text-lg leading-relaxed">
                Our certified engineers can draft a personalized site survey blueprint layout for your infrastructure requirements. Let's schedule a call.
              </p>
              <div className="pt-4">
                <button 
                  onClick={openModal} 
                  className="px-10 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-bold text-lg hover:shadow-[0_0_30px_rgba(37,99,235,0.4)] transform hover:-translate-y-1 transition-all duration-300"
                >
                  Get Your Free Consultation Map
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <ContactModal /> 
    </div>
  )
}