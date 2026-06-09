'use client'

import { Star } from 'lucide-react'

const reviews = [
  { name: 'Rahul Sharma', location: 'Marathahalli, Bangalore', rating: 4.7, text: 'Excellent installation! The mesh system completely eliminated dead zones in my 3BHK.' },
  { name: 'Priya Nair', location: 'Whitefield, Bangalore', rating: 4.6, text: 'Very professional team. Got our corporate office network set up in just a few hours. Highly recommended.' },
  { name: 'Amit Patel', location: 'Indiranagar, Bangalore', rating: 4.8, text: 'Super fast speeds now! The technician explained everything clearly and optimized our router placement.' },
  { name: 'Sneha Reddy', location: 'Koramangala, Bangalore', rating: 4.5, text: 'Great support. Had a minor configuration issue the next day, but they resolved it instantly over a call.' },
  { name: 'Vikram Hegde', location: 'HSR Layout, Bangalore', rating: 4.9, text: 'Best networking service in Bangalore. Fair pricing, premium quality hardware, and professional execution.' },
  { name: 'Ananya Rao', location: 'Jayanagar, Bangalore', rating: 4.6, text: 'No more buffering during my important Zoom meetings. G Net did a fantastic job with the optical routing.' },
  { name: 'Sandeep Murthy', location: 'Electronic City, Bangalore', rating: 4.7, text: 'Structured server rack installation done perfectly for our startup office. Clean and corporate look.' },
  { name: 'Deepika M.', location: 'Banashankari, Bangalore', rating: 4.5, text: 'Affordable mesh setup. Entire family can now stream 4K content simultaneously without any speed drop.' },
  { name: 'Rohan Das', location: 'Bellandur, Bangalore', rating: 4.8, text: 'Professional firewall and secure VPN configuration done flawlessly for my work-from-home setup.' },
  { name: 'Kavitha Krishnan', location: 'Malleshwaram, Bangalore', rating: 4.6, text: 'Prompt response and clean work. Technicians did not leave any messy wires hanging around.' },
  { name: 'Suresh Kumar', location: 'Hebbal, Bangalore', rating: 4.7, text: 'Very knowledgeable engineers. Solved a persistent latency problem that other local vendors could not fix.' },
  { name: 'Pooja Joshi', location: 'BTM Layout, Bangalore', rating: 4.8, text: 'Extremely satisfied with their high-density Wi-Fi setup. Seamless transition across access points.' },
  { name: 'Manish Verma', location: 'Rajajinagar, Bangalore', rating: 4.5, text: 'Transparent pricing, no hidden costs. High-speed network delivery exactly as promised.' },
  { name: 'Divya Teja', location: 'Yelahanka, Bangalore', rating: 4.7, text: 'G Net team is highly skilled. Installed powerful outdoor access points for our cafeteria area perfectly.' },
  { name: 'Akhil George', location: 'Sarjapur Road, Bangalore', rating: 4.6, text: 'Excellent troubleshooting service. Fixed our existing faulty router and switch configuration quickly.' },
  { name: 'Kiran Patil', location: 'Domlur, Bangalore', rating: 4.8, text: 'Outstanding customer support and enterprise-grade hardware. G Net is the absolute best for internet infrastructure.' }
]

export default function Reviews() {
  return (
    <section className="w-full py-20 bg-gray-50 overflow-hidden relative">
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes marqueeSlow {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee-slow {
          display: flex;
          width: max-content;
          /* Speed 100s kela aahe mhanje ekdum shantpane firnar */
          animation: marqueeSlow 100s linear infinite; 
        }
        .animate-marquee-slow:hover {
          animation-play-state: paused;
        }
      `}} />

      <div className="w-full px-4 sm:px-8 lg:px-12 mb-12 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Trusted by Hundreds of <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Happy Clients</span>
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          See what our clients across Bangalore say about G Net’s high-speed Wi-Fi and corporate networking solutions.
        </p>
      </div>

      {/* Sliding Row Container */}
      <div className="relative w-full flex overflow-x-hidden">
        <div className="animate-marquee-slow py-4">
          {/* Don veles map kela aahe jene karun smooth infinite loop tayar hoil */}
          {[...reviews, ...reviews].map((rev, idx) => (
            <div key={idx} className="w-[350px] shrink-0 bg-white p-6 rounded-2xl shadow-md border border-gray-100 flex flex-col justify-between mx-4 hover:shadow-xl transition-shadow">
              <div>
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className={i < Math.floor(rev.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"} />
                  ))}
                  <span className="text-sm font-semibold text-gray-700 ml-1">{rev.rating}</span>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-4 italic">"{rev.text}"</p>
              </div>
              <div className="border-t border-gray-100 pt-3">
                <h4 className="font-bold text-gray-900 text-base">{rev.name}</h4>
                <p className="text-xs text-blue-600 font-medium">{rev.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}