import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Activity, User, ArrowLeft, Eye, EyeOff, CheckCircle } from 'lucide-react'

const STEPS = ['Personal Info', 'Contact & ID', 'Security']

export default function PatientSignUp({ setCurrentPatient }) {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [showPass, setShowPass] = useState(false)
  const [success, setSuccess] = useState(false)
  const [form, setForm] = useState({
    fullName: '', age: '', gender: '', mobile: '', email: '',
    address: '', emergencyContact: '', aadhaar: '', password: '', confirmPassword: ''
  })

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = async () => {
    if (form.password !== form.confirmPassword) {
      alert('Passwords do not match!')
      return
    }
    // Trigger API call to backend for email notification
    try {
      await fetch('/api/notify-registration', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'patient', data: form })
      })
    } catch (e) {
      // Backend may not be running in dev; continue gracefully
      console.log('Email notification API not available:', e.message)
    }
    setSuccess(true)
    setTimeout(() => {
      setCurrentPatient({ name: form.fullName, email: form.email })
      navigate('/patient/dashboard')
    }, 1800)
  }

  const InputField = ({ label, name, type = 'text', placeholder, required = true }) => (
    <div>
      <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">{label}</label>
      <input
        type={type}
        value={form[name]}
        onChange={e => set(name, e.target.value)}
        placeholder={placeholder}
        required={required}
        className="form-input"
      />
    </div>
  )

  if (success) {
    return (
      <div className="min-h-screen bg-green-50 flex items-center justify-center">
        <div className="text-center animate-fade-in">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="font-heading text-2xl font-bold text-gray-900 mb-2">Registration Successful!</h2>
          <p className="text-gray-500">Redirecting to your dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-9 h-9 bg-green-600 rounded-xl flex items-center justify-center">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <span className="font-heading font-bold text-lg text-green-800">Medi<span className="text-green-500">Connect</span></span>
          </Link>
          <h1 className="font-heading text-3xl font-bold text-gray-900 mb-2">Patient Registration</h1>
          <p className="text-gray-500 text-sm">Create your patient account to get started</p>
        </div>

        {/* Step indicator */}
        <div className="flex items-center justify-center gap-0 mb-8">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center">
              <div className="flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                  i < step ? 'bg-green-600 text-white' : i === step ? 'bg-green-600 text-white ring-4 ring-green-100' : 'bg-gray-100 text-gray-400'
                }`}>
                  {i < step ? '✓' : i + 1}
                </div>
                <span className={`text-xs mt-1.5 font-medium ${i === step ? 'text-green-700' : 'text-gray-400'}`}>{s}</span>
              </div>
              {i < STEPS.length - 1 && (
                <div className={`w-16 h-0.5 mb-5 mx-1 ${i < step ? 'bg-green-500' : 'bg-gray-200'}`} />
              )}
            </div>
          ))}
        </div>

        {/* Form card */}
        <div className="bg-white rounded-3xl shadow-xl shadow-green-100/50 border border-green-50 p-8">
          {step === 0 && (
            <div className="space-y-5 animate-fade-in">
              <h2 className="font-heading text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <User className="w-5 h-5 text-green-600" /> Personal Information
              </h2>
              <InputField label="Full Name" name="fullName" placeholder="John Doe" />
              <div className="grid grid-cols-2 gap-4">
                <InputField label="Age" name="age" type="number" placeholder="25" />
                <div>
                  <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">Gender</label>
                  <select value={form.gender} onChange={e => set('gender', e.target.value)} className="form-input" required>
                    <option value="">Select Gender</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                    <option>Prefer not to say</option>
                  </select>
                </div>
              </div>
              <InputField label="Address" name="address" placeholder="Your full address" />
            </div>
          )}

          {step === 1 && (
            <div className="space-y-5 animate-fade-in">
              <h2 className="font-heading text-xl font-bold text-gray-800 mb-6">Contact & Identification</h2>
              <InputField label="Mobile Number" name="mobile" placeholder="+91 98765 43210" />
              <InputField label="Email ID" name="email" type="email" placeholder="john@example.com" />
              <InputField label="Emergency Contact" name="emergencyContact" placeholder="Name & Phone of emergency contact" />
              <InputField label="Aadhaar Number" name="aadhaar" placeholder="XXXX XXXX XXXX" />
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5 animate-fade-in">
              <h2 className="font-heading text-xl font-bold text-gray-800 mb-6">Create Password</h2>
              <div>
                <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">Password</label>
                <div className="relative">
                  <input
                    type={showPass ? 'text' : 'password'}
                    value={form.password}
                    onChange={e => set('password', e.target.value)}
                    placeholder="Min. 8 characters"
                    className="form-input pr-12"
                    required
                  />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-4 top-3.5 text-gray-400 hover:text-gray-600">
                    {showPass ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">Confirm Password</label>
                <input
                  type="password"
                  value={form.confirmPassword}
                  onChange={e => set('confirmPassword', e.target.value)}
                  placeholder="Repeat your password"
                  className="form-input"
                  required
                />
                {form.confirmPassword && form.password !== form.confirmPassword && (
                  <p className="text-red-500 text-xs mt-1.5">Passwords do not match</p>
                )}
              </div>
              <div className="text-right">
                <Link to="/patient/signin" className="text-xs text-green-600 hover:text-green-800 font-medium">Already have an account? Sign In</Link>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-8 pt-6 border-t border-gray-100">
            {step > 0 ? (
              <button onClick={() => setStep(step - 1)} className="flex items-center gap-2 px-5 py-2.5 text-gray-600 border border-gray-200 rounded-xl hover:border-green-300 transition-colors text-sm font-medium">
                <ArrowLeft className="w-4 h-4" /> Previous
              </button>
            ) : (
              <Link to="/login" className="flex items-center gap-2 text-gray-500 hover:text-green-700 text-sm">
                <ArrowLeft className="w-4 h-4" /> Back
              </Link>
            )}

            {step < STEPS.length - 1 ? (
              <button onClick={() => setStep(step + 1)} className="px-6 py-2.5 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 transition-colors text-sm shadow-md">
                Continue →
              </button>
            ) : (
              <button onClick={handleSubmit} className="px-6 py-2.5 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 transition-colors text-sm shadow-md">
                Create Account ✓
              </button>
            )}
          </div>
        </div>

        <p className="text-center text-gray-400 text-xs mt-6">
          By registering, you agree to our{' '}
          <a href="#" className="text-green-600 hover:underline">Terms of Service</a>{' '}
          and{' '}
          <a href="#" className="text-green-600 hover:underline">Privacy Policy</a>
        </p>
      </div>
    </div>
  )
}
