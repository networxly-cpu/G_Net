import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="w-full py-20 px-4 sm:px-8 lg:px-12 bg-gray-50">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Touch</span></h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Ready to upgrade your network or need a custom consultation? Fill out the form below or reach out to us directly. Our experts are ready to help.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Contact Information */}
          <div className="w-full lg:w-1/3 space-y-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
              <div className="flex items-start gap-4 mb-6">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-lg"><Phone size={24} /></div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Call Us</h3>
                  <p className="text-gray-600 mt-1">+91 98765 43210</p>
                </div>
              </div>
              <div className="flex items-start gap-4 mb-6">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-lg"><Mail size={24} /></div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Email Us</h3>
                  <p className="text-gray-600 mt-1">support@gnet.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4 mb-6">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-lg"><MapPin size={24} /></div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Visit Us</h3>
                  <p className="text-gray-600 mt-1">Corporate Office, Tech Park, Phase 1, City, India.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-lg"><Clock size={24} /></div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Working Hours</h3>
                  <p className="text-gray-600 mt-1">Mon - Sat: 9:00 AM - 7:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="w-full lg:w-2/3">
            <form className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Send us a message</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-gray-50" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                  <input type="email" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-gray-50" placeholder="john@company.com" />
                </div>
              </div>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Service Required</label>
                <select className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-gray-50">
                  <option>Residential Wi-Fi</option>
                  <option>Corporate Networking</option>
                  <option>Network Troubleshooting</option>
                  <option>Security & Firewall</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-gray-50" placeholder="Tell us about your requirements..."></textarea>
              </div>
              <button type="submit" className="w-full py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-bold text-lg hover:shadow-lg hover:shadow-blue-400 transition-all duration-300">
                Submit Request
              </button>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}