import { Link } from 'react-router-dom'
import { Activity, User, Stethoscope, ArrowLeft, ChevronRight, Shield } from 'lucide-react'

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50 flex items-center justify-center px-4">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-green-100/50 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-100/50 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="relative w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <Link to="/" className="inline-flex items-center gap-2 mb-8">
            <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-700 rounded-xl flex items-center justify-center shadow-md">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <span className="font-heading font-bold text-xl text-green-800 tracking-tight">
                Curelex
              </span>
          </Link>
          <h1 className="font-heading text-4xl font-bold text-gray-900 mb-3">Welcome Back</h1>
          <p className="text-gray-500">Choose your account type to continue</p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Patient */}
          <div className="group bg-white rounded-3xl p-8 shadow-xl shadow-green-100/60 border border-green-100 hover:border-green-400 hover:shadow-2xl hover:shadow-green-100 transition-all duration-300 hover:-translate-y-1">
            <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-green-600 transition-colors duration-300">
              <User className="w-8 h-8 text-green-600 group-hover:text-white transition-colors duration-300" />
            </div>
            <h2 className="font-heading text-2xl font-bold text-gray-900 mb-3">Patient Portal</h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-8">
              Access your medical records, consultations, prescriptions, and health timeline. Manage your care journey.
            </p>
            <div className="space-y-3">
              <Link
                to="/patient/signin"
                className="flex items-center justify-between w-full px-5 py-3.5 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 transition-colors duration-200 group/btn"
              >
                <span>Sign In as Patient</span>
                <ChevronRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/patient/signup"
                className="flex items-center justify-between w-full px-5 py-3.5 border-2 border-green-200 text-green-700 font-semibold rounded-xl hover:border-green-400 hover:bg-green-50 transition-all duration-200"
              >
                <span>Create Patient Account</span>
                <ChevronRight className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Doctor */}
          <div className="group bg-white rounded-3xl p-8 shadow-xl shadow-green-100/60 border border-green-100 hover:border-green-400 hover:shadow-2xl hover:shadow-green-100 transition-all duration-300 hover:-translate-y-1">
            <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-green-700 transition-colors duration-300">
              <Stethoscope className="w-8 h-8 text-green-700 group-hover:text-white transition-colors duration-300" />
            </div>
            <h2 className="font-heading text-2xl font-bold text-gray-900 mb-3">Doctor Portal</h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-8">
              Register as a healthcare professional. Your account will be verified by our team before activation.
            </p>
            <div className="space-y-3">
              <Link
                to="/doctor/signup"
                className="flex items-center justify-between w-full px-5 py-3.5 bg-green-700 text-white font-semibold rounded-xl hover:bg-green-800 transition-colors duration-200 group/btn"
              >
                <span>Register as Doctor</span>
                <ChevronRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
              </Link>
              <div className="flex items-center gap-2.5 px-5 py-3.5 bg-amber-50 border border-amber-200 rounded-xl">
                <Shield className="w-4 h-4 text-amber-600 flex-shrink-0" />
                <p className="text-xs text-amber-700 font-medium">Doctor login requires admin approval after registration</p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-8">
          <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-green-700 text-sm transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Homepage
          </Link>
        </div>
      </div>
    </div>
  )
}
