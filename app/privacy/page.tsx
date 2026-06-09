'use client'

import Navbar from '@/components/navbar'
import Footer from '@/components/footer'

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white w-full overflow-x-hidden">
      <Navbar />
      <main className="w-full py-20 px-4 sm:px-8 lg:px-12 max-w-4xl mx-auto space-y-8">
        <h1 className="text-4xl font-extrabold text-gray-900 border-b pb-4">Privacy Policy</h1>
        <p className="text-sm text-gray-500">Last Updated: June 10, 2026</p>
        
        <p className="text-gray-600 leading-relaxed text-lg">
          At G Net, accessible from support@gnet.com, one of our main priorities is the privacy of our visitors and clients. This Privacy Policy document contains types of information that is collected and recorded by G Net and how we use it.
        </p>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">1. Information We Collect</h2>
          <p className="text-gray-600 leading-relaxed">
            When you request a network site survey, consultation, or installation through our contact forms, we may collect personal details such as your full name, phone number, physical address, and details regarding your current networking setup or requirements.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">2. How We Use Your Information</h2>
          <p className="text-gray-600 leading-relaxed">
            We use the information we collect in various ways, including to:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-600 ml-4">
            <li>Provide, operate, and maintain our networking installation services.</li>
            <li>Improve, personalize, and expand our support parameters.</li>
            <li>Understand and analyze how you interact with our online platform.</li>
            <li>Communicate with you to schedule consultations and maintenance tasks.</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">3. Log Files & Cookies</h2>
          <p className="text-gray-600 leading-relaxed">
            G Net follows a standard procedure of using log files. These files log visitors when they visit websites. Like any other website, we use cookies to store information including visitors' preferences, and the pages on the website that the visitor accessed or visited to optimize user experience.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">4. Contact Us</h2>
          <p className="text-gray-600 leading-relaxed">
            If you have additional questions or require more information about our Privacy Policy, do not hesitate to contact us at <strong>support@gnet.com</strong>.
          </p>
        </section>
      </main>
      <Footer />
    </div>
  )
}