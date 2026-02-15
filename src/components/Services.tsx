import { motion } from 'framer-motion'
import { Zap, Home, Building, Lightbulb, CheckCircle } from 'lucide-react'

export default function Services() {
  const services = [
    { icon: Home, title: 'Residential', desc: 'Wiring, switchboards, safety checks', price: 'From $150' },
    { icon: Building, title: 'Commercial', desc: 'Fit-outs, maintenance, upgrades', price: 'From $200' },
    { icon: Lightbulb, title: 'LED Upgrades', desc: 'Save energy, reduce bills', price: 'From $99' },
    { icon: Zap, title: 'Emergency', desc: 'Power outages, faults, repairs', price: 'From $250' },
  ]
  return (
    <section id="services" className="py-24 bg-[#0F172A]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="text-[#FACC15] font-semibold">OUR SERVICES</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4">Expert Electrical Solutions</h2>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div key={service.title} className="bg-[#1E293B] rounded-2xl p-6 border border-gray-800 hover:border-[#FACC15] transition-colors" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <div className="w-14 h-14 bg-[#FACC15]/10 rounded-xl flex items-center justify-center mb-4"><service.icon className="w-7 h-7 text-[#FACC15]" /></div>
              <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
              <p className="text-gray-400 mb-4">{service.desc}</p>
              <p className="text-[#FACC15] font-semibold">{service.price}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}