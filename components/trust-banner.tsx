'use client'

export default function TrustBanner() {
  const logos = [
    { name: 'TechCorp', initials: 'TC', color: 'from-blue-500 to-cyan-500' },
    { name: 'CloudNet', initials: 'CN', color: 'from-purple-500 to-pink-500' },
    { name: 'DataFlow', initials: 'DF', color: 'from-orange-500 to-red-500' },
    { name: 'InnovaWave', initials: 'IW', color: 'from-green-500 to-emerald-500' },
  ]

  return (
    <section className="bg-gradient-to-r from-blue-50 via-purple-50 to-cyan-50 border-y border-gray-200 py-12 md:py-16 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-5 animate-bounce-slow"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-5 animate-bounce-slow" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-16">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 whitespace-nowrap text-balance text-gradient">
            Trusted by 500+ Homes & Corporate Offices
          </h2>

          {/* Logo Grid */}
          <div className="flex flex-wrap gap-8 md:gap-12 justify-center items-center">
            {logos.map((logo, index) => (
              <div
                key={logo.name}
                className={`w-28 h-28 rounded-2xl bg-gradient-to-br ${logo.color} flex items-center justify-center shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-110 hover:-translate-y-2 animate-fade-in-up cursor-pointer group`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-center">
                  <div className="text-2xl font-bold text-white mb-2 group-hover:scale-125 transition-transform">{logo.initials}</div>
                  <div className="text-xs text-white/90 font-semibold">{logo.name}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
