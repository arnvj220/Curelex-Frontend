import { useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import {
  Activity, Heart, Shield, Users, Stethoscope, Brain, Clock,
  MapPin, Mail, Phone, Linkedin, Twitter, Instagram, Facebook,
  ChevronRight, Star, ArrowRight, CheckCircle, Globe
} from 'lucide-react'

/* ── HERO ── */
function HeroSection() {
  return (
    <section className="hero-pattern min-h-screen flex items-center pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div className="animate-slide-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 rounded-full mb-6">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-green-700 text-sm font-semibold">AI-Powered Healthcare Platform</span>
            </div>
            <h1 className="font-heading text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Your Health,{' '}
              <span className="text-gradient">Our Priority</span>
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed mb-8 max-w-lg">
              Curelex bridges the gap between patients and healthcare professionals through
              intelligent technology, ensuring seamless, secure, and accessible medical care.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/patient/signup"
                className="flex items-center gap-2 px-6 py-3.5 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 shadow-lg shadow-green-200 transition-all duration-200 hover:-translate-y-0.5"
              >
                Get Started <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#about"
                className="flex items-center gap-2 px-6 py-3.5 border-2 border-green-200 text-green-700 font-semibold rounded-xl hover:border-green-500 hover:bg-green-50 transition-all duration-200"
              >
                Learn More
              </a>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-green-100">
              {[
                { value: '10,000+', label: 'Patients Served' },
                { value: '500+', label: 'Verified Doctors' },
                { value: '98%', label: 'Satisfaction Rate' },
              ].map(stat => (
                <div key={stat.label}>
                  <p className="font-heading text-2xl font-bold text-green-700">{stat.value}</p>
                  <p className="text-sm text-gray-500 mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right — visual card */}
          <div className="relative animate-fade-in hidden lg:block">
            <div className="absolute inset-0 bg-gradient-to-br from-green-400/20 to-emerald-600/10 rounded-3xl blur-3xl" />
            <div className="relative bg-white rounded-3xl p-8 shadow-2xl shadow-green-100 border border-green-50">
              {/* Vitals card mock */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center">
                  <Activity className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-800">Patient Dashboard</p>
                  <p className="text-xs text-gray-500">Real-time health monitoring</p>
                </div>
                <div className="ml-auto flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-green-400 text-green-400" />
                  ))}
                </div>
              </div>

              {/* Mock vitals */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                {[
                  { icon: Heart, label: 'Heart Rate', value: '72 bpm', color: 'text-red-500', bg: 'bg-red-50' },
                  { icon: Activity, label: 'BP', value: '120/80', color: 'text-blue-500', bg: 'bg-blue-50' },
                  { icon: Brain, label: 'Status', value: 'Healthy', color: 'text-green-600', bg: 'bg-green-50' },
                  { icon: Shield, label: 'Risk Level', value: 'Low', color: 'text-purple-500', bg: 'bg-purple-50' },
                ].map(({ icon: Icon, label, value, color, bg }) => (
                  <div key={label} className={`${bg} rounded-2xl p-4`}>
                    <Icon className={`w-5 h-5 ${color} mb-2`} />
                    <p className="text-xs text-gray-500">{label}</p>
                    <p className={`font-bold text-sm ${color}`}>{value}</p>
                  </div>
                ))}
              </div>

              {/* Recent */}
              <div className="bg-green-50 rounded-2xl p-4">
                <p className="text-xs font-semibold text-green-800 mb-3 uppercase tracking-wider">Recent Activity</p>
                {[
                  'Prescription renewed by Dr. Sharma',
                  'Follow-up scheduled for Dec 20',
                  'Lab reports uploaded',
                ].map(item => (
                  <div key={item} className="flex items-center gap-2 mb-2 last:mb-0">
                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                    <p className="text-xs text-gray-600">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── SERVICES ── */
function ServicesSection() {
  const services = [
    { icon: Stethoscope, title: 'Online Consultations', desc: 'Connect with verified specialists from the comfort of your home through secure video and chat.' },
    { icon: Activity, title: 'Health Monitoring', desc: 'Track vitals, symptoms, and health trends with intelligent analytics and real-time alerts.' },
    { icon: Shield, title: 'Secure Medical Records', desc: 'Your health data encrypted and accessible anytime — prescriptions, reports, and history.' },
    { icon: Clock, title: '24/7 Support', desc: 'Round-the-clock access to healthcare resources, emergency contacts, and medical assistance.' },
    { icon: Brain, title: 'AI Diagnostics', desc: 'Smart symptom analysis powered by AI to provide preliminary health assessments.' },
    { icon: Users, title: 'Care Coordination', desc: 'Seamless communication between patients, doctors, and families for holistic care management.' },
  ]

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-green-100 text-green-700 text-sm font-semibold rounded-full mb-4">Our Services</span>
          <h2 className="font-heading text-4xl font-bold text-gray-900 mb-4">
            Comprehensive Healthcare Solutions
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            We provide end-to-end digital healthcare services designed to make quality medical care accessible to everyone.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="group p-7 rounded-2xl border border-gray-100 hover:border-green-200 hover:shadow-xl hover:shadow-green-50 transition-all duration-300 cursor-pointer"
            >
              <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-green-600 transition-colors duration-300">
                <Icon className="w-6 h-6 text-green-600 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="font-heading text-xl font-semibold text-gray-900 mb-3">{title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── ABOUT ── */
function AboutSection() {
  return (
    <section id="about" className="py-24 bg-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <span className="inline-block px-4 py-1.5 bg-green-100 text-green-700 text-sm font-semibold rounded-full mb-6">About Us</span>
            <h2 className="font-heading text-4xl font-bold text-gray-900 mb-6">
              Transforming Healthcare Through Technology
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Curelex is a pioneering digital healthcare platform developed to address the critical gaps in healthcare accessibility across India.
              Founded by healthcare professionals and technologists, we leverage artificial intelligence and data analytics to deliver personalized, efficient, and reliable medical services.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              From remote villages to metropolitan cities, our platform ensures that every individual receives timely, quality healthcare regardless of geography or economic barriers.
            </p>

            {/* Vision & Mission */}
            <div className="space-y-4">
              <div className="flex gap-4 p-5 bg-white rounded-2xl border border-green-100 shadow-sm">
                <div className="w-10 h-10 bg-green-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Globe className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Our Vision</h4>
                  <p className="text-sm text-gray-500">To be India's most trusted digital healthcare ecosystem, making quality healthcare accessible to every citizen by 2030.</p>
                </div>
              </div>
              <div className="flex gap-4 p-5 bg-white rounded-2xl border border-green-100 shadow-sm">
                <div className="w-10 h-10 bg-green-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Heart className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Our Mission</h4>
                  <p className="text-sm text-gray-500">To empower patients and healthcare providers through intelligent technology, fostering a healthier, more connected society.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right — Healthcare Overview */}
          <div className="bg-white rounded-3xl p-8 shadow-xl shadow-green-100 border border-green-50">
            <h3 className="font-heading text-2xl font-bold text-gray-900 mb-6">Healthcare Services Overview</h3>
            <div className="space-y-5">
              {[
                { title: 'Primary Care', desc: 'General health consultations, preventive care, and chronic disease management', progress: 95 },
                { title: 'Specialist Referrals', desc: 'Access to 50+ medical specializations with verified expert doctors', progress: 88 },
                { title: 'Mental Health Support', desc: 'Counseling, therapy sessions, and mental wellness programs', progress: 82 },
                { title: 'Diagnostic Services', desc: 'Lab test bookings, report analysis, and AI-powered diagnostics', progress: 90 },
              ].map(item => (
                <div key={item.title}>
                  <div className="flex justify-between mb-2">
                    <div>
                      <p className="font-semibold text-gray-800 text-sm">{item.title}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{item.desc}</p>
                    </div>
                    <span className="text-green-600 font-bold text-sm">{item.progress}%</span>
                  </div>
                  <div className="w-full bg-green-100 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-green-500 to-green-600 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── SUPPORTED BY ── */
function SupportedBySection() {
  const partners = [
    {
      name: 'Indian Institute of Information Technology, Allahabad',
      short: 'IIIT Allahabad',
      abbr: 'IIITA',
      color: 'from-blue-600 to-blue-800',
      desc: 'Premier Institute of National Importance',
    },
    {
      name: 'Startup and Incubation Cell, United University',
      short: 'SIC United University',
      abbr: 'SIC-UU',
      color: 'from-orange-500 to-orange-700',
      desc: 'Fostering Innovation & Entrepreneurship',
    },
    {
      name: 'Asian Institute of Technology',
      short: 'Asian Institute of Technology',
      abbr: 'AIT',
      color: 'from-red-600 to-red-800',
      desc: 'International Institution of Higher Learning',
    },
  ]

  return (
    <section id="supported-by" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 bg-green-100 text-green-700 text-sm font-semibold rounded-full mb-4">Supported By</span>
          <h2 className="font-heading text-4xl font-bold text-gray-900 mb-4">
            Backed by Prestigious Institutions
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Curelex is proudly incubated and supported by leading academic and research institutions.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {partners.map((p) => (
            <div
              key={p.abbr}
              className="partner-card group border border-gray-100 rounded-3xl overflow-hidden hover:border-green-200 bg-white"
            >
              {/* Logo area */}
              <div className={`bg-gradient-to-br ${p.color} p-8 flex items-center justify-center`}>
                <div className="w-20 h-20 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center shadow-lg">
                  <span className="font-heading font-black text-white text-2xl tracking-tight">{p.abbr}</span>
                </div>
              </div>
              {/* Info */}
              <div className="p-6">
                <h3 className="font-heading font-bold text-gray-900 text-lg mb-2 leading-tight">{p.name}</h3>
                <p className="text-sm text-gray-500">{p.desc}</p>
                <div className="mt-4 flex items-center gap-1.5 text-green-600 text-sm font-medium">
                  <CheckCircle className="w-4 h-4" />
                  <span>Official Partner</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── CONTACT ── */
function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 3000)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="py-24 bg-green-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 bg-green-800 text-green-300 text-sm font-semibold rounded-full mb-4">Contact Us</span>
          <h2 className="font-heading text-4xl font-bold text-white mb-4">Get In Touch</h2>
          <p className="text-green-400 max-w-xl mx-auto">
            Have questions? Our team is here to help you. Reach out through any of the channels below.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-6">
            {[
              { icon: MapPin, label: 'Address', value: '123 Curelex Tower, Sector 15, Noida, Uttar Pradesh 201301, India' },
              { icon: Mail, label: 'Email', value: 'contact@curelex.health' },
              { icon: Phone, label: 'Phone', value: '+91 98765 43210' },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex gap-4 p-5 bg-green-900/50 rounded-2xl border border-green-800">
                <div className="w-11 h-11 bg-green-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-xs text-green-400 font-medium uppercase tracking-wider mb-1">{label}</p>
                  <p className="text-white text-sm">{value}</p>
                </div>
              </div>
            ))}

            {/* Social Media */}
            <div className="p-5 bg-green-900/50 rounded-2xl border border-green-800">
              <p className="text-xs text-green-400 font-medium uppercase tracking-wider mb-4">Follow Us</p>
              <div className="flex gap-3">
                {[
                  { icon: Linkedin, label: 'LinkedIn', color: 'hover:bg-blue-600' },
                  { icon: Twitter, label: 'Twitter/X', color: 'hover:bg-sky-500' },
                  { icon: Instagram, label: 'Instagram', color: 'hover:bg-pink-600' },
                  { icon: Facebook, label: 'Facebook', color: 'hover:bg-blue-700' },
                ].map(({ icon: Icon, label, color }) => (
                  <a
                    key={label}
                    href="#"
                    aria-label={label}
                    className={`w-11 h-11 bg-green-800 ${color} rounded-xl flex items-center justify-center transition-all duration-200 hover:-translate-y-1`}
                  >
                    <Icon className="w-5 h-5 text-white" />
                  </a>
                ))}
              </div>
            </div>

            {/* Google Maps embed */}
            <div className="rounded-2xl overflow-hidden border border-green-800">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.3943956487505!2d77.32!3d28.63!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDM3JzQ4LjAiTiA3N8KwMTknMTIuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="180"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(160deg)' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Curelex Location"
              />
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white/5 backdrop-blur rounded-3xl p-8 border border-green-800">
            <h3 className="font-heading text-2xl font-bold mb-6">Send us a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-green-300 text-xs font-semibold uppercase tracking-wider mb-2">Full Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 bg-green-900/50 border border-green-700 rounded-xl text-white placeholder-green-600 focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-400 transition-all text-sm"
                  placeholder="John Doe"
                  required
                />
              </div>
              <div>
                <label className="block text-green-300 text-xs font-semibold uppercase tracking-wider mb-2">Email ID</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-3 bg-green-900/50 border border-green-700 rounded-xl text-white placeholder-green-600 focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-400 transition-all text-sm"
                  placeholder="john@example.com"
                  required
                />
              </div>
              <div>
                <label className="block text-green-300 text-xs font-semibold uppercase tracking-wider mb-2">Message</label>
                <textarea
                  rows={5}
                  value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3 bg-green-900/50 border border-green-700 rounded-xl text-white placeholder-green-600 focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-400 transition-all text-sm resize-none"
                  placeholder="How can we help you?"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full py-3.5 bg-green-500 hover:bg-green-400 text-white font-semibold rounded-xl transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-green-900/50"
              >
                {sent ? '✓ Message Sent!' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── HOME PAGE ── */
export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <SupportedBySection />
      <ContactSection />
      <Footer />
    </div>
  )
}
