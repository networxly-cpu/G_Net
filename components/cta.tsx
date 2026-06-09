'use client'

export default function CTA() {
  const openModal = () => window.dispatchEvent(new Event('open-contact-modal'))

  return (
    <section className="w-full bg-blue-600 py-16 text-center">
      <div className="w-full px-4 sm:px-8 lg:px-12">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
          Ready to upgrade your network?
        </h2>
        <p className="text-blue-100 mb-8 max-w-2xl mx-auto text-lg">
          Get in touch with our experts today and experience seamless, lightning-fast internet for your home or business.
        </p>
        
        {/* Activated CTA Button */}
        <button 
          onClick={openModal} 
          className="inline-block px-10 py-4 bg-white text-blue-600 rounded-xl font-bold text-lg hover:shadow-2xl hover:bg-gray-50 transform hover:-translate-y-1 transition-all duration-300"
        >
          Contact Us Today
        </button>
      </div>
    </section>
  )
}