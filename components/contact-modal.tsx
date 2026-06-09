'use client'

import { useState, useEffect } from 'react'
import { X, CheckCircle, ShieldCheck } from 'lucide-react'

export default function ContactModal() {
  const [isOpen, setIsOpen] = useState(false)
  
  // Form chya mahiti saathi states
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    address: '',
    type: ''
  })

  useEffect(() => {
    const handleOpen = () => setIsOpen(true)
    window.addEventListener('open-contact-modal', handleOpen)
    return () => window.removeEventListener('open-contact-modal', handleOpen)
  }, [])

  // Submit kelyavar hi function run hoil aani WhatsApp open karel
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // WhatsApp saathi ek bhari message format kela
    const text = `*New Consultation Request (G Net)* 🚀\n\n*Name:* ${formData.name}\n*Mobile:* ${formData.mobile}\n*Address:* ${formData.address}\n*Enquiry Type:* ${formData.type}\n\nPlease contact me regarding this.`
    
    // Direct link tujhya number var
    const whatsappUrl = `https://wa.me/918788604822?text=${encodeURIComponent(text)}`
    
    // Navin tab madhe WhatsApp open hoil
    window.open(whatsappUrl, '_blank')
    
    // Form automatic band hoil
    setIsOpen(false)
    
    // Form clear kela
    setFormData({ name: '', mobile: '', address: '', type: '' })
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-md transition-opacity duration-500" onClick={() => setIsOpen(false)}></div>

      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500 rounded-full mix-blend-screen filter blur-[80px] opacity-40 animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-500 rounded-full mix-blend-screen filter blur-[80px] opacity-40 animate-pulse" style={{ animationDelay: '2s' }}></div>

      <div className="relative w-full max-w-lg bg-white/90 backdrop-blur-2xl border border-white/40 p-8 rounded-3xl shadow-[0_0_60px_-15px_rgba(37,99,235,0.4)] transform transition-all duration-500 hover:scale-[1.01] animate-fade-in-up">
        
        <button onClick={() => setIsOpen(false)} className="absolute top-4 right-4 p-2 bg-gray-100/50 text-gray-600 rounded-full hover:bg-red-100 hover:text-red-600 transition-colors backdrop-blur-sm">
          <X size={20} />
        </button>

        <div className="mb-8 text-center relative z-10">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-2">Book <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Consultation</span></h2>
          <p className="text-sm text-gray-600">Fill the details below and our expert will call you.</p>
        </div>

        {/* Form madhe onSubmit function aani onChange events add kele aahet */}
        <form className="space-y-5 relative z-10" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name</label>
            <input 
              type="text" required 
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="w-full px-4 py-3 rounded-xl border border-gray-200/80 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white/80 shadow-inner hover:border-blue-300 transition-all" 
              placeholder="Enter your name" 
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Mobile Number</label>
            <input 
              type="tel" required 
              value={formData.mobile}
              onChange={(e) => setFormData({...formData, mobile: e.target.value})}
              className="w-full px-4 py-3 rounded-xl border border-gray-200/80 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white/80 shadow-inner hover:border-blue-300 transition-all" 
              placeholder="+91 XXXXX XXXXX" 
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Address</label>
            <input 
              type="text" required 
              value={formData.address}
              onChange={(e) => setFormData({...formData, address: e.target.value})}
              className="w-full px-4 py-3 rounded-xl border border-gray-200/80 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white/80 shadow-inner hover:border-blue-300 transition-all" 
              placeholder="House no, Street, Area" 
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Enquiry Type</label>
            <select 
              required
              value={formData.type}
              onChange={(e) => setFormData({...formData, type: e.target.value})}
              className="w-full px-4 py-3 rounded-xl border border-gray-200/80 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white/80 shadow-inner hover:border-blue-300 transition-all appearance-none cursor-pointer text-gray-700"
            >
              <option value="" disabled>Select an option</option>
              <option value="New Connection">New Connection</option>
              <option value="Old Customer">Old Customer</option>
              <option value="Complaint">Complaint</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="flex items-center gap-3 p-3 bg-gray-50 border border-gray-200 rounded-xl">
            <input type="checkbox" id="captcha" className="w-5 h-5 text-blue-600 rounded cursor-pointer" required />
            <label htmlFor="captcha" className="flex items-center gap-2 cursor-pointer text-sm font-medium text-gray-700 select-none">
              I am not a robot <ShieldCheck size={18} className="text-green-500" />
            </label>
          </div>

          <button type="submit" className="w-full py-4 mt-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-bold text-lg hover:shadow-[0_0_20px_rgba(37,99,235,0.5)] transform hover:-translate-y-0.5 transition-all duration-300 flex justify-center items-center gap-2 group">
            Submit Request <CheckCircle size={20} className="group-hover:scale-110 transition-transform" />
          </button>
        </form>
      </div>
    </div>
  )
}