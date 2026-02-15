import { motion } from 'framer-motion'
import { Zap, Clock, Shield, ArrowRight, ExternalLink } from 'lucide-react'

const Hero = () => {
  const scrollToContact = () => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-yellow-50 via-white to-amber-50 overflow-hidden">
      {/* Demo Banner */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-slate-900 text-white text-center py-2 px-4">
        <p className="text-sm">Demo by <a href="https://crateweb.com.au" target="_blank" rel="noopener noreferrer" className="underline font-semibold">CrateWeb</a> — Built for SparkRight Electrical</p>
      </div>

      <div className="absolute top-20 right-20 w-96 h-96 bg-yellow-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-20 w-72 h-72 bg-amber-200/30 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 lg:px-8 pt-32 pb-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-100 text-yellow-800 rounded-full text-sm font-semibold mb-6">
            <Zap className="w-4 h-4" />
            Electrical Contractor
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-5xl md:text-7xl font-bold text-[#1E3A8A] mb-6">
            Powering Melbourne <span className="text-gradient">Homes & Businesses</span>
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-xl md:text-2xl text-slate-600 mb-8 max-w-2xl mx-auto">
            Professional quotes, fast turnaround. We help electrical contractors win more jobs with better online presence.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button onClick={scrollToContact} className="px-8 py-4 bg-gradient-to-r from-yellow-500 to-amber-500 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-yellow-500/30 transition-all flex items-center justify-center gap-2">
              Start Winning More Jobs
              <ArrowRight className="w-5 h-5" />
            </button>
            <a href="https://crateweb.com.au" target="_blank" rel="noopener noreferrer" className="px-8 py-4 bg-white text-slate-700 font-bold rounded-xl border-2 border-slate-200 hover:border-yellow-500 hover:text-yellow-600 transition-all flex items-center justify-center gap-2">
              View CrateWeb
              <ExternalLink className="w-5 h-5" />
            </a>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="flex flex-wrap justify-center gap-8 text-slate-600">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-yellow-500" />
              <span>Fast Response</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-yellow-500" />
              <span>Licensed Electricians</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Hero
