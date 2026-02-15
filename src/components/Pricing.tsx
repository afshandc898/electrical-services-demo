import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

export default function Pricing() {
  return (
    <section className="py-24 bg-[#1E293B]">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div className="text-center mb-16" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <h2 className="text-4xl font-bold text-white mb-4">Transparent Pricing</h2>
          <p className="text-gray-400">No hidden fees, upfront quotes</p>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-8">
          {[{ name: 'Standard', price: '$120/hr', features: ['Standard hours', 'Free quote', '12-month warranty'] }, { name: 'After Hours', price: '$180/hr', features: ['Evenings & weekends', 'Priority response', '12-month warranty'], popular: true }, { name: 'Commercial', price: 'Custom', features: ['Project-based', 'Ongoing support', '24-month warranty'] }].map((plan, i) => (
            <motion.div key={plan.name} className={`rounded-2xl p-8 ${plan.popular ? 'bg-[#FACC15] text-[#0F172A]' : 'bg-[#0F172A] border border-gray-700'}`} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              {plan.popular && <span className="bg-[#0F172A] text-white text-xs font-bold px-3 py-1 rounded-full">POPULAR</span>}
              <h3 className={`text-xl font-bold mt-4 ${plan.popular ? '' : 'text-white'}`}>{plan.name}</h3>
              <p className={`text-4xl font-bold mt-2 ${plan.popular ? '' : 'text-white'}`}>{plan.price}</p>
              <ul className="mt-6 space-y-3">
                {plan.features.map((f) => (<li key={f} className="flex items-center gap-2"><Check className={`w-5 h-5 ${plan.popular ? 'text-[#0F172A]' : 'text-[#FACC15]'}`} /> <span className={plan.popular ? '' : 'text-gray-300'}>{f}</span></li>))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}