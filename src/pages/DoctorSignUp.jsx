import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Activity, Stethoscope, ArrowLeft, Upload, CheckCircle, Camera, FileText, Shield
} from 'lucide-react'

const STATES = [
  'Andhra Pradesh', 'Assam', 'Bihar', 'Delhi', 'Goa', 'Gujarat', 'Haryana',
  'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh',
  'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha',
  'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
]

const SPECIALIZATIONS = [
  'General Physician', 'Cardiologist', 'Dermatologist', 'Endocrinologist',
  'Gastroenterologist', 'Neurologist', 'Oncologist', 'Ophthalmologist',
  'Orthopedic Surgeon', 'Pediatrician', 'Psychiatrist', 'Pulmonologist',
  'Radiologist', 'Rheumatologist', 'Urologist', 'ENT Specialist',
  'Gynecologist & Obstetrician', 'Dentist', 'Orthopedician',
]

const STEPS = ['Personal Details', 'Professional Info', 'Documents']

export default function DoctorSignUp() {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [success, setSuccess] = useState(false)
  const [form, setForm] = useState({
    name: '', age: '', gender: '', specialization: '', regNumber: '',
    regState: '', hospital: '', experience: '', totalPatients: '',
    photo: null, certificate: null
  })
  const [fileNames, setFileNames] = useState({ photo: '', certificate: '' })

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleFile = (field, file) => {
    setForm(f => ({ ...f, [field]: file }))
    setFileNames(p => ({ ...p, [field]: file?.name || '' }))
  }

  const handleSubmit = async () => {
    // Build FormData for file upload
    const payload = new FormData()
    Object.entries(form).forEach(([k, v]) => v && payload.append(k, v))

    try {
      await fetch('/api/notify-registration', {
        method: 'POST',
        body: payload
      })
    } catch (e) {
      console.log('API not available:', e.message)
    }

    setSuccess(true)
  }

  const InputField = ({ label, name, type = 'text', placeholder }) => (
    <div>
      <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">{label}</label>
      <input
        type={type}
        value={form[name]}
        onChange={e => set(name, e.target.value)}
        placeholder={placeholder}
        className="form-input"
        required
      />
    </div>
  )

  const SelectField = ({ label, name, options }) => (
    <div>
      <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">{label}</label>
      <select value={form[name]} onChange={e => set(name, e.target.value)} className="form-input" required>
        <option value="">Select {label}</option>
        {options.map(o => <option key={o}>{o}</option>)}
      </select>
    </div>
  )

  const FileUpload = ({ label, field, icon: Icon, accept, hint }) => (
    <div>
      <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">{label}</label>
      <label className="block cursor-pointer">
        <input type="file" className="hidden" accept={accept} onChange={e => handleFile(field, e.target.files[0])} />
        <div className={`flex items-center gap-4 p-5 border-2 border-dashed rounded-xl transition-all ${
          fileNames[field] ? 'border-green-400 bg-green-50' : 'border-gray-200 bg-gray-50 hover:border-green-300 hover:bg-green-50'
        }`}>
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${fileNames[field] ? 'bg-green-100' : 'bg-white border border-gray-200'}`}>
            <Icon className={`w-6 h-6 ${fileNames[field] ? 'text-green-600' : 'text-gray-400'}`} />
          </div>
          <div className="flex-1 min-w-0">
            <p className={`text-sm font-medium ${fileNames[field] ? 'text-green-700' : 'text-gray-500'}`}>
              {fileNames[field] ? fileNames[field] : `Click to upload ${label}`}
            </p>
            <p className="text-xs text-gray-400 mt-0.5">{hint}</p>
          </div>
          {fileNames[field] ? (
            <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
          ) : (
            <Upload className="w-5 h-5 text-gray-300 flex-shrink-0" />
          )}
        </div>
      </label>
    </div>
  )

  if (success) {
    return (
      <div className="min-h-screen bg-green-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-3xl shadow-xl p-12 max-w-md w-full text-center animate-fade-in">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="font-heading text-2xl font-bold text-gray-900 mb-3">Registration Submitted!</h2>
          <p className="text-gray-500 mb-4 text-sm leading-relaxed">
            Your registration has been received. Our team will review your credentials and activate your account within 24-48 hours.
          </p>
          <div className="flex items-center gap-2.5 p-4 bg-amber-50 border border-amber-200 rounded-xl mb-8">
            <Shield className="w-5 h-5 text-amber-600 flex-shrink-0" />
            <p className="text-xs text-amber-700 font-medium text-left">You'll receive an email notification once your account is verified and activated.</p>
          </div>
          <Link
            to="/"
            className="block py-3.5 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 transition-colors"
          >
            Return to Homepage
          </Link>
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
            <div className="w-9 h-9 bg-green-700 rounded-xl flex items-center justify-center">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <span className="font-heading font-bold text-lg text-green-800">Medi<span className="text-green-500">Connect</span></span>
          </Link>
          <h1 className="font-heading text-3xl font-bold text-gray-900 mb-2">Doctor Registration</h1>
          <p className="text-gray-500 text-sm">Submit your credentials for verification</p>

          {/* Notice */}
          <div className="flex items-center gap-2.5 p-4 bg-amber-50 border border-amber-200 rounded-xl mt-4 text-left">
            <Shield className="w-5 h-5 text-amber-600 flex-shrink-0" />
            <p className="text-xs text-amber-700 font-medium">
              Doctor accounts require admin approval. You'll be notified via email once verified.
            </p>
          </div>
        </div>

        {/* Step indicator */}
        <div className="flex items-center justify-center gap-0 mb-8">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center">
              <div className="flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                  i < step ? 'bg-green-700 text-white' : i === step ? 'bg-green-700 text-white ring-4 ring-green-100' : 'bg-gray-100 text-gray-400'
                }`}>
                  {i < step ? '✓' : i + 1}
                </div>
                <span className={`text-xs mt-1.5 font-medium ${i === step ? 'text-green-800' : 'text-gray-400'}`}>{s}</span>
              </div>
              {i < STEPS.length - 1 && <div className={`w-16 h-0.5 mb-5 mx-1 ${i < step ? 'bg-green-600' : 'bg-gray-200'}`} />}
            </div>
          ))}
        </div>

        <div className="bg-white rounded-3xl shadow-xl shadow-green-100/50 border border-green-50 p-8">
          {step === 0 && (
            <div className="space-y-5 animate-fade-in">
              <h2 className="font-heading text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <Stethoscope className="w-5 h-5 text-green-700" /> Personal Details
              </h2>
              <InputField label="Doctor Name" name="name" placeholder="Dr. Full Name" />
              <div className="grid grid-cols-2 gap-4">
                <InputField label="Age" name="age" type="number" placeholder="35" />
                <SelectField label="Gender" name="gender" options={['Male', 'Female', 'Other']} />
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-5 animate-fade-in">
              <h2 className="font-heading text-xl font-bold text-gray-800 mb-6">Professional Information</h2>
              <SelectField label="Specialization" name="specialization" options={SPECIALIZATIONS} />
              <div className="grid grid-cols-2 gap-4">
                <InputField label="Medical Registration Number" name="regNumber" placeholder="MCI/12345/2024" />
                <SelectField label="Registration State" name="regState" options={STATES} />
              </div>
              <InputField label="Current Practice Hospital" name="hospital" placeholder="City Hospital, New Delhi" />
              <div className="grid grid-cols-2 gap-4">
                <InputField label="Years of Experience" name="experience" type="number" placeholder="10" />
                <InputField label="Total Patients Treated" name="totalPatients" type="number" placeholder="5000" />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5 animate-fade-in">
              <h2 className="font-heading text-xl font-bold text-gray-800 mb-6">Upload Documents</h2>
              <FileUpload
                label="Professional Photo"
                field="photo"
                icon={Camera}
                accept="image/*"
                hint="Professional photo with stethoscope · JPG/PNG, max 5MB"
              />
              <FileUpload
                label="Medical Registration Certificate"
                field="certificate"
                icon={FileText}
                accept=".pdf,.jpg,.png"
                hint="Valid registration certificate · PDF/JPG/PNG, max 10MB"
              />
              <div className="p-4 bg-green-50 rounded-xl border border-green-100">
                <p className="text-xs text-green-700 font-medium">
                  ✓ All documents are encrypted and securely stored. They will only be used for verification purposes.
                </p>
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
              <button onClick={() => setStep(step + 1)} className="px-6 py-2.5 bg-green-700 text-white font-semibold rounded-xl hover:bg-green-800 transition-colors text-sm shadow-md">
                Continue →
              </button>
            ) : (
              <button onClick={handleSubmit} className="px-6 py-2.5 bg-green-700 text-white font-semibold rounded-xl hover:bg-green-800 transition-colors text-sm shadow-md">
                Submit for Review ✓
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
