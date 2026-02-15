import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Send } from 'lucide-react'
import { useState } from 'react'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setSubmitted(true); setTimeout(() => setSubmitted(false), 5000) }
  return (
    <section id="contact" className="py-24 bg-[#0F172A]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl font-bold text-white mb-6">Get a Free Quote</h2>
            <p className="text-gray-400 mb-8">Call us anytime or send a message. We respond within 1 hour.</p>
            <div className="space-y-4">
              <a href="tel:1800123456" className="flex items-center gap-4 text-white"><div className="w-12 h-12 bg-[#FACC15]/10 rounded-xl flex items-center justify-center"><Phone className="w-6 h-6 text-[#FACC15]" /></div><div><p className="text-gray-400 text-sm">24/7 Hotline</p><p className="text-xl font-bold">1800 123 456</p></div></a>
            </div>
          </motion.div>
          <motion.div className="bg-[#1E293B] rounded-2xl p-8" initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            {submitted ? (<div className="text-center py-12"><Send className="w-12 h-12 text-[#FACC15] mx-auto mb-4" /><h3 className="text-2xl font-bold text-white">Message Sent!</h3></div>) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input type="text" placeholder="Your Name" className="w-full px-4 py-3 bg-[#0F172A] border border-gray-700 rounded-xl text-white" required />
                <input type="tel" placeholder="Phone Number" className="w-full px-4 py-3 bg-[#0F172A] border border-gray-700 rounded-xl text-white" required />
                <textarea placeholder="Describe your electrical needs" rows={4} className="w-full px-4 py-3 bg-[#0F172A] border border-gray-700 rounded-xl text-white" required />
                <button type="submit" className="w-full py-4 bg-[#FACC15] text-[#0F172A] rounded-xl font-semibold">Send Message</button>
                <p className="text-xs text-center text-gray-500">Demo form — routes to hello@crateweb.com.au</p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}