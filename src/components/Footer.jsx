import { Activity, Heart } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-green-950 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 pb-8 border-b border-green-800">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 bg-green-500 rounded-xl flex items-center justify-center">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <span className="font-heading font-bold text-lg">
                Medi<span className="text-green-400">Connect</span>
              </span>
            </div>
            <p className="text-green-300 text-sm leading-relaxed">
              Empowering healthcare through intelligent technology. Connecting patients and doctors seamlessly.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-green-300 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2">
              {['Home', 'About Us', 'Services', 'Contact Us'].map(l => (
                <li key={l}>
                  <a href={`/#${l.toLowerCase().replace(' ', '-')}`} className="text-green-400 hover:text-white text-sm transition-colors">{l}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-green-300 text-sm uppercase tracking-wider">Authentication</h4>
            <ul className="space-y-2">
              <li><Link to="/patient/signup" className="text-green-400 hover:text-white text-sm transition-colors">Patient Sign Up</Link></li>
              <li><Link to="/patient/signin" className="text-green-400 hover:text-white text-sm transition-colors">Patient Sign In</Link></li>
              <li><Link to="/doctor/signup" className="text-green-400 hover:text-white text-sm transition-colors">Doctor Registration</Link></li>
            </ul>
          </div>
        </div>
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-green-500">
          <p>© 2024 Curelex. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Built with <Heart className="w-4 h-4 text-green-400 fill-green-400" /> for better healthcare
          </p>
        </div>
      </div>
    </footer>
  )
}
