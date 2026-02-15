import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Code, Globe, Zap, Phone, Shield, Clock, CheckCircle, Bolt } from 'lucide-react'

function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  useEffect(() => { window.addEventListener('scroll', () => setIsScrolled(window.scrollY > 50), { passive: true }) }, [])
  return (
    <>
      <div className="demo-banner">✨ Demo by CrateWeb — Get Your Website <a href="https://crateweb.com.au">→</a></div>
      <motion.nav initial={{ y: -100 }} animate={{ y: 0 }} className={`fixed top-[40px] left-0 right-0 z-50 transition-all ${isScrolled ? 'bg-[#0F172A] shadow-lg py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a href="#" className="flex items-center gap-2"><Code className="w-8 h-8 text-[#FACC15]" /><span className="font-bold text-xl text-white">CrateWeb</span></a>
          <div className="hidden md:flex items-center gap-8">
            {['Services', 'Pricing', 'Contact'].map((item) => (<button key={item} onClick={() => document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })} className="text-white/80 hover:text-[#FACC15] font-medium">{item}</button>))}
            <a href="tel:1800123456" className="bg-[#FACC15] text-[#0F172A] px-6 py-2.5 rounded-full font-semibold">Free Quote</a>
          </div>
        </div>
      </motion.nav>
    </>
  )
}

function Hero() {
  return (
    <section className="min-h-screen flex items-center pt-32 pb-20 bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }}>
            <div className="inline-flex items-center gap-2 bg-[#FACC15]/20 text-[#FACC15] px-4 py-2 rounded-full text-sm font-semibold mb-6"><Bolt className="w-4 h-4" /> Websites for Electricians</div>
            <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight mb-6">Powerful Websites for <span className="text-[#FACC15]">Electricians</span></h1>
            <p className="text-lg text-white/80 mb-8">Attract more customers with a professional website designed for tradies. SEO-optimized, mobile-friendly, and built to convert.</p>
            <div className="flex flex-wrap gap-4">
              <a href="tel:1800123456" className="bg-[#FACC15] text-[#0F172A] px-8 py-4 rounded-full font-semibold text-lg">Get Free Quote</a>
              <button onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })} className="px-8 py-4 border-2 border-white/30 text-white rounded-full font-semibold hover:bg-white/10">View Pricing</button>
            </div>
            <div className="flex gap-8 mt-8 text-white/60 text-sm">
              <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[#FACC15]" /> 24/7 Booking</div>
              <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[#FACC15]" /> Google Rankings</div>
              <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[#FACC15]" /> Instant Quotes</div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="relative">
            <div className="relative w-full aspect-square max-w-md mx-auto bg-white/10 backdrop-blur rounded-3xl flex items-center justify-center">
              <Globe className="w-40 h-40 text-[#FACC15]" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function Services() {
  const services = [
    { icon: Globe, title: 'Local SEO', desc: 'Show up when people search "electrician near me"' },
    { icon: Phone, title: 'Emergency CTA', desc: 'Prominent emergency call buttons' },
    { icon: Shield, title: 'Licensed Badge', desc: 'Display your credentials prominently' },
    { icon: Zap, title: 'Lightning Fast', desc: 'Under 2-second load times' },
  ]
  return (
    <section id="services" className="py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16"><span className="text-[#FACC15] font-semibold">WEBSITES FOR ELECTRICIANS</span><h2 className="text-4xl font-bold text-[#0F172A] mt-4">Features That Get Calls</h2></div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div key={service.title} className="bg-white rounded-2xl p-6 shadow-lg" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <div className="w-14 h-14 bg-[#FACC15]/10 rounded-xl flex items-center justify-center mb-4"><service.icon className="w-7 h-7 text-[#FACC15]" /></div>
              <h3 className="text-xl font-bold text-[#0F172A] mb-2">{service.title}</h3>
              <p className="text-[#64748B]">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Pricing() {
  const plans = [
    { name: 'Starter', price: '$500', features: ['1-page site', 'Mobile responsive', 'Emergency call button', 'Google Maps', 'Contact form'] },
    { name: 'Business', price: '$1,200', popular: true, features: ['Up to 5 pages', 'Services showcase', 'Customer reviews', 'Quote forms', 'SEO optimization', '6 months support'] },
    { name: 'Pro', price: '$2,500', features: ['Unlimited pages', 'Service area pages', 'Online booking', 'Blog for SEO', 'Speed optimization', '12 months support'] },
  ]
  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16"><span className="text-[#FACC15] font-semibold">ELECTRICIAN WEBSITES</span><h2 className="text-4xl font-bold text-[#0F172A] mt-4">Pricing Packages</h2></div>
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <motion.div key={plan.name} className={`rounded-2xl p-8 ${plan.popular ? 'bg-[#0F172A] text-white' : 'bg-[#F8FAFC] border border-gray-200'}`} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              {plan.popular && <span className="bg-[#FACC15] text-[#0F172A] text-xs font-bold px-3 py-1 rounded-full">POPULAR</span>}
              <h3 className={`text-xl font-bold mt-4 ${plan.popular ? '' : 'text-[#0F172A]'}`}>{plan.name}</h3>
              <p className={`text-4xl font-bold mt-2 ${plan.popular ? '' : 'text-[#0F172A]'}`}>{plan.price}</p>
              <ul className="mt-6 space-y-3">
                {plan.features.map((f) => (<li key={f} className="flex items-center gap-2"><CheckCircle className={`w-5 h-5 ${plan.popular ? 'text-[#FACC15]' : 'text-[#FACC15]'}`} /> <span className={plan.popular ? '' : 'text-[#64748B]'}>{f}</span></li>))}
              </ul>
              <button className={`w-full mt-8 py-3 rounded-full font-semibold ${plan.popular ? 'bg-[#FACC15] text-[#0F172A]' : 'bg-[#0F172A] text-white'}`}>Get Started</button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [submitted, setSubmitted] = useState(false)
  return (
    <section id="contact" className="py-24 bg-[#0F172A]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="text-white">
            <h2 className="text-4xl font-bold mb-6">Get Your Sparkie Website</h2>
            <p className="text-white/80 mb-8">More visibility, more jobs. Let's get started.</p>
            <div className="flex items-center gap-4"><Phone className="w-6 h-6 text-[#FACC15]" /><div><p className="text-white/60 text-sm">Call us</p><p className="text-xl font-bold">1800 123 456</p></div></div>
          </div>
          <div className="bg-white rounded-2xl p-8">
            {submitted ? <div className="text-center py-12"><CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" /><h3 className="text-2xl font-bold text-[#0F172A]">Request Sent!</h3></div> : (
              <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true) }} className="space-y-4">
                <input type="text" placeholder="Business Name" className="w-full px-4 py-3 border rounded-xl" required />
                <input type="text" placeholder="Your Name" className="w-full px-4 py-3 border rounded-xl" required />
                <input type="tel" placeholder="Phone" className="w-full px-4 py-3 border rounded-xl" required />
                <button type="submit" className="w-full py-4 bg-[#FACC15] text-[#0F172A] rounded-xl font-semibold">Get Free Quote</button>
                <p className="text-xs text-center text-gray-400">Demo form — routes to hello@crateweb.com.au</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function App() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main><Hero /><Services /><Pricing /><Contact /></main>
      <footer className="bg-[#0F172A] text-white py-8 text-center border-t border-gray-800">
        <p>© 2024 CrateWeb — Websites for Electricians</p>
      </footer>
    </div>
  )
}

export default App