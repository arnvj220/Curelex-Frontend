import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Activity, Heart, Stethoscope, Clock, FileText, Bell, LogOut,
  User, ChevronRight, AlertCircle, CheckCircle, Calendar, Pill,
  TrendingUp, Shield, Menu, X
} from 'lucide-react'

const MOCK_DATA = {
  symptoms: [
    { id: 1, symptom: 'Persistent Headache', severity: 'Moderate', since: '3 days', status: 'Monitoring' },
    { id: 2, symptom: 'Mild Fever', severity: 'Low', since: '1 day', status: 'Resolving' },
  ],
  prescriptions: [
    { id: 1, doctor: 'Dr. Priya Sharma', date: '2024-11-20', medicines: ['Paracetamol 500mg', 'Vitamin D3'], diagnosis: 'Viral Fever', status: 'Completed' },
    { id: 2, doctor: 'Dr. Rajesh Kumar', date: '2024-10-15', medicines: ['Amoxicillin 250mg', 'Ibuprofen 400mg'], diagnosis: 'Throat Infection', status: 'Completed' },
    { id: 3, doctor: 'Dr. Anita Singh', date: '2024-09-02', medicines: ['Cetirizine 10mg', 'Nasal Spray'], diagnosis: 'Seasonal Allergy', status: 'Completed' },
  ],
  pastFollowUps: [
    { id: 1, doctor: 'Dr. Priya Sharma', date: '2024-11-25', notes: 'Fever resolved. Continue Vitamin D supplements for 2 weeks.', status: 'Completed' },
    { id: 2, doctor: 'Dr. Rajesh Kumar', date: '2024-10-22', notes: 'Throat infection cleared. No further follow-up required.', status: 'Completed' },
  ],
  currentFollowUp: {
    doctor: 'Dr. Priya Sharma',
    specialty: 'General Physician',
    scheduledDate: '2024-12-20',
    time: '10:30 AM',
    type: 'Video Consultation',
    status: 'Scheduled',
    notes: 'Review headache symptoms and blood pressure monitoring.',
  }
}

const severityColor = {
  Low: 'bg-green-100 text-green-700',
  Moderate: 'bg-yellow-100 text-yellow-700',
  High: 'bg-red-100 text-red-700',
}

export default function PatientDashboard({ patient, setCurrentPatient }) {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('overview')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const handleLogout = () => {
    setCurrentPatient(null)
    navigate('/login')
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Activity },
    { id: 'symptoms', label: 'Symptoms', icon: AlertCircle },
    { id: 'prescriptions', label: 'Prescriptions', icon: Pill },
    { id: 'followups', label: 'Follow-Ups', icon: Calendar },
  ]

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-green-950 text-white flex flex-col transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:relative lg:translate-x-0`}>
        <div className="p-6 border-b border-green-800">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-green-500 rounded-xl flex items-center justify-center">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <span className="font-heading font-bold text-lg">Medi<span className="text-green-400">Connect</span></span>
          </Link>
        </div>

        {/* Patient Info */}
        <div className="p-6 border-b border-green-800">
          <div className="w-14 h-14 bg-green-700 rounded-2xl flex items-center justify-center mb-3 mx-auto">
            <User className="w-7 h-7 text-white" />
          </div>
          <p className="text-center font-semibold text-white">{patient?.name || 'Patient'}</p>
          <p className="text-center text-green-400 text-xs mt-0.5">{patient?.email}</p>
          <div className="mt-3 flex items-center justify-center gap-1.5 px-3 py-1.5 bg-green-800/60 rounded-full mx-auto w-fit">
            <Shield className="w-3.5 h-3.5 text-green-400" />
            <span className="text-xs text-green-300">Verified Patient</span>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-4 space-y-1">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => { setActiveTab(id); setSidebarOpen(false) }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                activeTab === id
                  ? 'bg-green-600 text-white shadow-lg shadow-green-900/50'
                  : 'text-green-300 hover:bg-green-800 hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5" />
              {label}
            </button>
          ))}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-green-800">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:bg-red-900/30 hover:text-red-300 transition-all"
          >
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* Main */}
      <main className="flex-1 min-w-0">
        {/* Top bar */}
        <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-lg hover:bg-gray-100 text-gray-600">
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h1 className="font-heading text-xl font-bold text-gray-900">
                Hello, {patient?.name?.split(' ')[0] || 'Patient'} 👋
              </h1>
              <p className="text-xs text-gray-400">Your health dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2.5 bg-gray-50 rounded-xl hover:bg-green-50 transition-colors">
              <Bell className="w-5 h-5 text-gray-600" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-green-500 rounded-full" />
            </button>
          </div>
        </header>

        <div className="p-6 max-w-5xl mx-auto">
          {/* OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="animate-fade-in space-y-6">
              {/* Summary Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { icon: AlertCircle, label: 'Current Symptoms', value: MOCK_DATA.symptoms.length, color: 'text-orange-500', bg: 'bg-orange-50' },
                  { icon: Pill, label: 'Past Prescriptions', value: MOCK_DATA.prescriptions.length, color: 'text-blue-600', bg: 'bg-blue-50' },
                  { icon: Clock, label: 'Past Follow-Ups', value: MOCK_DATA.pastFollowUps.length, color: 'text-purple-600', bg: 'bg-purple-50' },
                  { icon: Calendar, label: 'Upcoming Appointment', value: '1', color: 'text-green-600', bg: 'bg-green-50' },
                ].map(({ icon: Icon, label, value, color, bg }) => (
                  <div key={label} className={`dashboard-card ${bg} rounded-2xl p-5 border border-white shadow-sm`}>
                    <Icon className={`w-6 h-6 ${color} mb-3`} />
                    <p className={`font-heading text-2xl font-bold ${color}`}>{value}</p>
                    <p className="text-xs text-gray-500 mt-1 leading-tight">{label}</p>
                  </div>
                ))}
              </div>

              {/* Current Follow-Up Status */}
              <div className="bg-white rounded-2xl border border-green-100 p-6 shadow-sm">
                <h3 className="font-heading text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-green-600" /> Current Follow-Up Status
                </h3>
                <div className="flex flex-col md:flex-row gap-5">
                  <div className="flex-1 bg-green-50 rounded-xl p-5">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-semibold text-green-700 uppercase tracking-wider">Upcoming</span>
                      <span className="px-2.5 py-1 bg-green-600 text-white text-xs font-medium rounded-full">Scheduled</span>
                    </div>
                    <p className="font-semibold text-gray-900">{MOCK_DATA.currentFollowUp.doctor}</p>
                    <p className="text-xs text-gray-500 mb-3">{MOCK_DATA.currentFollowUp.specialty}</p>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-gray-600">
                        <Calendar className="w-4 h-4 text-green-500" />
                        {MOCK_DATA.currentFollowUp.scheduledDate} at {MOCK_DATA.currentFollowUp.time}
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Activity className="w-4 h-4 text-green-500" />
                        {MOCK_DATA.currentFollowUp.type}
                      </div>
                    </div>
                    <p className="text-xs text-gray-500 mt-3 p-3 bg-white rounded-lg border border-green-100">
                      📝 {MOCK_DATA.currentFollowUp.notes}
                    </p>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-700 text-sm mb-3">Active Symptoms</h4>
                    {MOCK_DATA.symptoms.map(s => (
                      <div key={s.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl mb-2">
                        <div>
                          <p className="text-sm font-medium text-gray-800">{s.symptom}</p>
                          <p className="text-xs text-gray-400">Since {s.since}</p>
                        </div>
                        <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${severityColor[s.severity]}`}>
                          {s.severity}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Timeline */}
              <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                <h3 className="font-heading text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-green-600" /> Medical History Timeline
                </h3>
                <div className="relative">
                  <div className="absolute left-5 top-0 bottom-0 w-0.5 timeline-line rounded-full" />
                  <div className="space-y-6">
                    {[...MOCK_DATA.prescriptions].reverse().map((p, i) => (
                      <div key={p.id} className="flex gap-6 pl-14 relative">
                        <div className="absolute left-3.5 w-3 h-3 bg-green-500 rounded-full border-2 border-white shadow-sm mt-1.5" />
                        <div className="flex-1 bg-gray-50 rounded-xl p-4 hover:bg-green-50 transition-colors">
                          <div className="flex items-center justify-between mb-1">
                            <p className="font-semibold text-gray-800 text-sm">{p.diagnosis}</p>
                            <span className="text-xs text-gray-400">{p.date}</span>
                          </div>
                          <p className="text-xs text-green-700 font-medium mb-2">{p.doctor}</p>
                          <div className="flex flex-wrap gap-1.5">
                            {p.medicines.map(m => (
                              <span key={m} className="text-xs px-2.5 py-1 bg-white border border-green-200 text-green-700 rounded-full">{m}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SYMPTOMS */}
          {activeTab === 'symptoms' && (
            <div className="animate-fade-in space-y-4">
              <h2 className="font-heading text-2xl font-bold text-gray-900 mb-6">Current Symptoms</h2>
              {MOCK_DATA.symptoms.map(s => (
                <div key={s.id} className="dashboard-card bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center">
                        <AlertCircle className="w-6 h-6 text-orange-500" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{s.symptom}</h3>
                        <p className="text-xs text-gray-400 mt-0.5">Since {s.since}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`text-xs px-3 py-1.5 rounded-full font-semibold ${severityColor[s.severity]}`}>
                        {s.severity}
                      </span>
                      <p className="text-xs text-gray-400 mt-1">{s.status}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* PRESCRIPTIONS */}
          {activeTab === 'prescriptions' && (
            <div className="animate-fade-in space-y-4">
              <h2 className="font-heading text-2xl font-bold text-gray-900 mb-6">Past Prescriptions</h2>
              {MOCK_DATA.prescriptions.map(p => (
                <div key={p.id} className="dashboard-card bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                          <Stethoscope className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{p.diagnosis}</h3>
                          <p className="text-xs text-gray-400">{p.doctor} · {p.date}</p>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2 mt-3">
                        {p.medicines.map(m => (
                          <span key={m} className="flex items-center gap-1.5 text-xs px-3 py-1.5 bg-blue-50 text-blue-700 border border-blue-100 rounded-full">
                            <Pill className="w-3.5 h-3.5" />{m}
                          </span>
                        ))}
                      </div>
                    </div>
                    <span className="self-start md:self-auto px-3 py-1.5 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
                      ✓ {p.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* FOLLOW-UPS */}
          {activeTab === 'followups' && (
            <div className="animate-fade-in space-y-6">
              <h2 className="font-heading text-2xl font-bold text-gray-900">Follow-Up History</h2>

              {/* Current */}
              <div>
                <h3 className="text-xs font-semibold text-green-700 uppercase tracking-wider mb-3">Current Follow-Up</h3>
                <div className="bg-green-50 rounded-2xl border border-green-200 p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-3 py-1.5 bg-green-600 text-white text-xs font-semibold rounded-full">{MOCK_DATA.currentFollowUp.status}</span>
                    <span className="text-xs text-gray-500">{MOCK_DATA.currentFollowUp.scheduledDate}</span>
                  </div>
                  <p className="font-semibold text-gray-900">{MOCK_DATA.currentFollowUp.doctor}</p>
                  <p className="text-sm text-gray-500 mb-2">{MOCK_DATA.currentFollowUp.specialty} · {MOCK_DATA.currentFollowUp.time}</p>
                  <p className="text-sm text-gray-600 mt-2 p-3 bg-white rounded-xl border border-green-100">{MOCK_DATA.currentFollowUp.notes}</p>
                </div>
              </div>

              {/* Past */}
              <div>
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Past Follow-Ups</h3>
                <div className="space-y-4">
                  {MOCK_DATA.pastFollowUps.map(f => (
                    <div key={f.id} className="dashboard-card bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-semibold text-gray-900 text-sm">{f.doctor}</p>
                          <p className="text-xs text-gray-400 mt-0.5">{f.date}</p>
                        </div>
                        <CheckCircle className="w-5 h-5 text-green-500" />
                      </div>
                      <p className="text-sm text-gray-600 mt-3 p-3 bg-gray-50 rounded-xl">{f.notes}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
