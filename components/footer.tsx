'use client'

import Link from 'next/link'
import { Phone, Mail, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-950 text-gray-300 w-full pt-16 pb-8">
      <div className="w-full px-4 sm:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        {/* Brand */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-3">G Net</h3>
          <p className="text-gray-400 leading-relaxed">
            Delivering seamless connectivity and unmatched reliability for homes and businesses.
          </p>
        </div>

        {/* Quick Links - Updated to subpages */}
        <div>
          <h4 className="text-white font-bold mb-4">Quick Links</h4>
          <ul className="space-y-3">
            <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
            <li><Link href="/services" className="hover:text-white transition-colors">Services</Link></li>
            <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
          </ul>
        </div>

        {/* Legal Links - Linked to new pages */}
        <div>
          <h4 className="text-white font-bold mb-4">Legal</h4>
          <ul className="space-y-3">
            <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
            <li><Link href="/cookie" className="hover:text-white transition-colors">Cookie Policy</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-white font-bold mb-4">Contact</h4>
          <ul className="space-y-4">
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-blue-400" />
              <span>+91 98765 43210</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-blue-400" />
              <a href="mailto:support@gnet.com" className="hover:text-white transition-colors">support@gnet.com</a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin size={18} className="text-blue-400 mt-1 flex-shrink-0" />
              <span>Tech Park, Phase 1, Bangalore, India</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Divider & Copyright */}
      <div className="w-full px-4 sm:px-8 lg:px-12 border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-gray-400 text-sm">
          &copy; 2026 G Net. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">LinkedIn</a>
          <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">Facebook</a>
          <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">Twitter</a>
        </div>
      </div>

      {/* Builder Credit */}
      <div className="w-full mt-8 text-center text-sm border-t border-gray-800/50 pt-6 px-4">
        <p className="text-gray-400 flex items-center justify-center gap-2 flex-wrap">
          Website built by <span className="text-white font-bold text-base tracking-wide">Dinesh Patil</span> | 
          <a 
            href="https://wa.me/918788604822" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-green-400 hover:text-green-300 inline-flex items-center gap-1 font-semibold transition-colors"
          >
            WhatsApp: +91 8788604822
          </a>
        </p>
      </div>
    </footer>
  )
}