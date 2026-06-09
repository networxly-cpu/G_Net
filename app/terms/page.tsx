'use client'

import Navbar from '@/components/navbar'
import Footer from '@/components/footer'

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white w-full overflow-x-hidden">
      <Navbar />
      <main className="w-full py-20 px-4 sm:px-8 lg:px-12 max-w-4xl mx-auto space-y-8">
        <h1 className="text-4xl font-extrabold text-gray-900 border-b pb-4">Terms of Service</h1>
        <p className="text-sm text-gray-500">Last Updated: June 10, 2026</p>

        <p className="text-gray-600 leading-relaxed text-lg">
          Welcome to G Net! These terms and conditions outline the rules and regulations for the use of G Net's Network Installation and Optimization Services.
        </p>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">1. Service Agreements</h2>
          <p className="text-gray-600 leading-relaxed">
            By booking a residential or corporate service with G Net, you agree to provide our certified technicians access to the physical site location for surveys, cabling layout deployments, and hardware component testing.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">2. Hardware Ownership and Warranty</h2>
          <p className="text-gray-600 leading-relaxed">
            All enterprise hardware, firewalls, and mesh access points provided during the installation carry official manufacturer warranties. G Net is responsible for structural configuration engineering. Physical damage caused after configuration handover is not covered under free support.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">3. Liability Limitations</h2>
          <p className="text-gray-600 leading-relaxed">
            While G Net strives to provide a 99.9% network uptime guarantee framework, we shall not be held liable for upstream bandwidth disruption caused directly by your primary Internet Service Provider (ISP) or sudden data packet delivery failures on external network nodes.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">4. Revisions and Modifications</h2>
          <p className="text-gray-600 leading-relaxed">
            G Net reserves the absolute right to revise or edit these terms at any given point without immediate prior notice. By continuing to browse this portal or acquire active services, you accept adherence to the updated versions.
          </p>
        </section>
      </main>
      <Footer />
    </div>
  )
}