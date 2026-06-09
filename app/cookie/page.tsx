'use client'

import Navbar from '@/components/navbar'
import Footer from '@/components/footer'

export default function CookiePage() {
  return (
    <div className="min-h-screen bg-white w-full overflow-x-hidden">
      <Navbar />
      <main className="w-full py-20 px-4 sm:px-8 lg:px-12 max-w-4xl mx-auto space-y-8">
        <h1 className="text-4xl font-extrabold text-gray-900 border-b pb-4">Cookie Policy</h1>
        <p className="text-sm text-gray-500">Last Updated: June 10, 2026</p>

        <p className="text-gray-600 leading-relaxed text-lg">
          This is the Cookie Policy for G Net, accessible from our main landing platform domain wrappers.
        </p>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">What Are Cookies</h2>
          <p className="text-gray-600 leading-relaxed">
            As is common practice with almost all professional websites, this site uses cookies, which are tiny files downloaded to your computer, to improve your browsing navigation. This page describes what information they gather, how we use it, and why we sometimes need to store these cookies.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">How We Use Cookies</h2>
          <p className="text-gray-600 leading-relaxed">
            We use cookies for a variety of reasons detailed below. Unfortunately, in most cases, there are no industry standard options for disabling cookies without completely disabling the functionality and features they add to this site. It is recommended that you leave on all cookies if you are unsure whether you need them or not.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">Disabling Cookies</h2>
          <p className="text-gray-600 leading-relaxed">
            You can prevent the setting of cookies by adjusting the configuration settings on your browser. Be aware that disabling cookies will affect the functional capability of this and many other web nodes that you visit.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">Form Related Cookies</h2>
          <p className="text-gray-600 leading-relaxed">
            When you submit data through forms such as those found on our contact modal or request survey endpoints, cookies may be set to remember your primary user configurations for future correspondence tracking parameters.
          </p>
        </section>
      </main>
      <Footer />
    </div>
  )
}