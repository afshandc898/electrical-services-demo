import { Zap, Mail, MapPin, ArrowUp, Star } from 'lucide-react'

const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
  const currentYear = new Date().getFullYear()
  return (
    <footer className="bg-slate-900 text-white relative overflow-hidden">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <Zap className="w-10 h-10 text-yellow-400" />
              <span className="text-2xl font-bold font-['Space_Grotesk']">SparkRight</span>
            </div>
            <p className="text-slate-400 mb-6 max-w-sm">Professional electrical services and AI-powered quoting for Melbourne electricians. Fast, accurate, reliable.</p>
            <div className="space-y-3">
              <a href="mailto:quotes@sparkright.com.au" className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors"><Mail className="w-5 h-5 text-yellow-400" />quotes@sparkright.com.au</a>
              <div className="flex items-center gap-3 text-slate-400"><MapPin className="w-5 h-5 text-yellow-400" />Melbourne Wide Service</div>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4">Services</h4>
            <ul className="space-y-3">
              <li><a href="#services" className="text-slate-400 hover:text-white transition-colors">AI Quotes</a></li>
              <li><a href="#services" className="text-slate-400 hover:text-white transition-colors">Residential</a></li>
              <li><a href="#services" className="text-slate-400 hover:text-white transition-colors">Commercial</a></li>
              <li><a href="#services" className="text-slate-400 hover:text-white transition-colors">Emergency</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4">Contact</h4>
            <div className="text-slate-400 space-y-2">
              <p>0400 000 001</p>
              <p>24/7 Emergency</p>
            </div>
          </div>
        </div>
        <div className="py-6 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">© {currentYear} SparkRight Electrical. All rights reserved.</p>
          <p className="text-slate-500 text-sm">Licensed Electrician | Demo by <a href="mailto:hello@crateweb.com.au" className="underline">CrateWeb</a></p>
        </div>
      </div>
      <button onClick={scrollToTop} className="fixed bottom-8 right-8 w-12 h-12 bg-yellow-500 text-slate-900 rounded-full shadow-lg flex items-center justify-center hover:bg-yellow-400 transition-colors duration-300 z-50"><ArrowUp className="w-5 h-5" /></button>
    </footer>
  )
}
export default Footer