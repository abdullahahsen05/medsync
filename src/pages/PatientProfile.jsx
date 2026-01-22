import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User,
  Phone,
  Mail,
  MapPin,
  Calendar,
  AlertTriangle,
  Heart,
  Activity,
  Droplet,
  Thermometer,
  Weight,
  Ruler,
  FileText,
  Clock,
  CheckCircle,
  Stethoscope,
  Pill,
  Download,
  Eye,
  FlaskConical,
  X,
  Save
} from 'lucide-react';

// Mock Patient Data
const patientData = {
  id: "PT-2847",
  name: "Robert Martinez",
  age: 58,
  gender: "Male",
  dateOfBirth: "March 15, 1968",
  bloodType: "O+",
  avatar: "https://i.pravatar.cc/200?img=12",
  contact: {
    phone: "(555) 234-7890",
    email: "robert.martinez@email.com",
    address: "742 Evergreen Terrace, Springfield, IL 62701",
    emergencyContact: "Maria Martinez (Wife) - (555) 234-7891"
  },
  allergies: [
    { name: "Penicillin", severity: "High", reaction: "Anaphylaxis" },
    { name: "Aspirin", severity: "Moderate", reaction: "Rash, Hives" },
    { name: "Shellfish", severity: "High", reaction: "Respiratory distress" }
  ],
  vitals: {
    heartRate: { value: 78, unit: "bpm", status: "normal", timestamp: "10 min ago" },
    bloodPressure: { value: "132/86", unit: "mmHg", status: "elevated", timestamp: "10 min ago" },
    temperature: { value: 98.4, unit: "°F", status: "normal", timestamp: "15 min ago" },
    oxygen: { value: 97, unit: "%", status: "normal", timestamp: "10 min ago" },
    weight: { value: 185, unit: "lbs", status: "stable", timestamp: "Today" },
    height: { value: "5'10\"", unit: "", status: "stable", timestamp: "Annual" }
  },
  diagnosis: "Hypertensive Heart Disease, Hyperlipidemia"
};

const clinicalNotes = {
  subjective: "Patient reports occasional chest tightness during moderate exercise, lasting 2-3 minutes. Episodes occur 2-3 times per week. Denies shortness of breath at rest. Compliant with current medication regimen. Reports improved diet with reduced sodium intake.",
  objective: "BP 132/86 mmHg, HR 78 bpm regular, O2 sat 97% on room air. Cardiovascular exam reveals regular S1/S2, no murmurs. Lungs clear bilaterally. No peripheral edema. ECG shows normal sinus rhythm with occasional PVCs.",
  assessment: "58 y/o male with hypertensive heart disease, currently well-controlled. Exertional angina symptoms suggest possible coronary artery disease progression. Current medication regimen appears adequate for blood pressure control.",
  plan: "1. Schedule stress echocardiogram within 2 weeks\n2. Continue current medications (Lisinopril 20mg daily, Atorvastatin 40mg nightly)\n3. Add PRN Nitroglycerin 0.4mg SL for chest pain\n4. Cardiology follow-up in 3 weeks or sooner if symptoms worsen\n5. Continue lifestyle modifications: low-sodium diet, regular exercise\n6. Patient educated on warning signs requiring immediate ED evaluation"
};

const medicalTimeline = [
  {
    id: 1,
    date: "Jan 15, 2026",
    time: "10:30 AM",
    type: "visit",
    title: "Cardiology Follow-up",
    description: "Routine follow-up. BP management discussed. Medications adjusted.",
    provider: "Dr. Sarah Chen",
    icon: Stethoscope,
    color: "clinical-teal"
  },
  {
    id: 2,
    date: "Dec 28, 2025",
    time: "2:15 PM",
    type: "lab",
    title: "Lipid Panel Results",
    description: "Total Cholesterol: 195 mg/dL, LDL: 118 mg/dL, HDL: 52 mg/dL",
    provider: "Quest Diagnostics",
    icon: FlaskConical,
    color: "blue"
  },
  {
    id: 3,
    date: "Dec 10, 2025",
    time: "9:00 AM",
    type: "scan",
    title: "Echocardiogram",
    description: "Normal LV systolic function. EF 55-60%. No significant valvular abnormalities.",
    provider: "Cardiac Imaging Center",
    icon: Activity,
    color: "purple"
  },
  {
    id: 4,
    date: "Nov 22, 2025",
    time: "3:45 PM",
    type: "procedure",
    title: "Stress Test",
    description: "Exercise tolerance: 9 minutes. No significant ST changes. Negative for ischemia.",
    provider: "Dr. Michael Stevens",
    icon: Heart,
    color: "red"
  },
  {
    id: 5,
    date: "Oct 5, 2025",
    time: "11:00 AM",
    type: "visit",
    title: "Initial Consultation",
    description: "New patient evaluation. HTN and hyperlipidemia diagnosed. Treatment plan initiated.",
    provider: "Dr. Sarah Chen",
    icon: Stethoscope,
    color: "clinical-teal"
  }
];

const labGallery = [
  {
    id: 1,
    type: "pdf",
    title: "Lipid Panel",
    date: "Dec 28, 2025",
    category: "Bloodwork",
    thumbnail: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&h=300&fit=crop",
    size: "245 KB"
  },
  {
    id: 2,
    type: "image",
    title: "Chest X-Ray",
    date: "Dec 10, 2025",
    category: "Imaging",
    thumbnail: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=400&h=300&fit=crop",
    size: "1.2 MB"
  },
  {
    id: 3,
    type: "pdf",
    title: "ECG Report",
    date: "Nov 22, 2025",
    category: "Diagnostic",
    thumbnail: "https://images.unsplash.com/photo-1628595351029-c2bf17511435?w=400&h=300&fit=crop",
    size: "189 KB"
  },
  {
    id: 4,
    type: "pdf",
    title: "Echocardiogram Results",
    date: "Dec 10, 2025",
    category: "Imaging",
    thumbnail: "https://images.unsplash.com/photo-1581594549595-35f6edc7b762?w=400&h=300&fit=crop",
    size: "892 KB"
  },
  {
    id: 5,
    type: "pdf",
    title: "Complete Blood Count",
    date: "Dec 28, 2025",
    category: "Bloodwork",
    thumbnail: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=400&h=300&fit=crop",
    size: "156 KB"
  },
  {
    id: 6,
    type: "image",
    title: "Stress Test Images",
    date: "Nov 22, 2025",
    category: "Imaging",
    thumbnail: "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=400&h=300&fit=crop",
    size: "2.4 MB"
  }
];

const PatientProfile = () => {
  const [activeTab, setActiveTab] = useState('notes');
  const [autoSaveStatus, setAutoSaveStatus] = useState('saved');
  const [selectedLab, setSelectedLab] = useState(null);

  const tabs = [
    { id: 'notes', label: 'Clinical Notes', icon: FileText },
    { id: 'timeline', label: 'Medical Timeline', icon: Clock },
    { id: 'labs', label: 'Lab Gallery', icon: FlaskConical }
  ];

  const getVitalStatus = (status) => {
    switch(status) {
      case 'normal':
        return 'text-green-600 bg-green-50';
      case 'elevated':
        return 'text-amber-600 bg-amber-50';
      case 'critical':
        return 'text-red-600 bg-red-50';
      default:
        return 'text-slate-600 bg-slate-50';
    }
  };

  // Simulate auto-save
  const handleNoteChange = () => {
    setAutoSaveStatus('saving');
    setTimeout(() => setAutoSaveStatus('saved'), 1500);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Patient Profile</h1>
          <p className="text-slate-500 mt-1">Comprehensive medical record view</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl 
            transition-colors font-medium text-sm flex items-center gap-2">
            <Download size={18} />
            Export PDF
          </button>
          <button className="px-4 py-2 bg-clinical-teal hover:bg-clinical-teal-700 text-white rounded-xl 
            transition-colors font-medium text-sm flex items-center gap-2">
            <Pill size={18} />
            Prescribe Medication
          </button>
        </div>
      </div>

      {/* Split Pane Layout */}
      <div className="grid grid-cols-12 gap-6">
        {/* Left Pane (30%) - Patient Bio */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          {/* Patient Bio Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="clinical-tile p-6"
          >
            <div className="flex items-start gap-4 mb-6">
              <img
                src={patientData.avatar}
                alt={patientData.name}
                className="w-20 h-20 rounded-2xl object-cover ring-4 ring-clinical-teal-100"
              />
              <div className="flex-1">
                <h2 className="text-xl font-bold text-slate-900">{patientData.name}</h2>
                <p className="text-sm text-slate-500 mt-1">ID: {patientData.id}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="px-3 py-1 bg-clinical-teal-50 text-clinical-teal-700 rounded-lg text-xs font-semibold">
                    {patientData.gender}
                  </span>
                  <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-lg text-xs font-semibold">
                    {patientData.age} years
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3 text-slate-600">
                <Calendar size={16} className="text-clinical-teal-600" />
                <span className="font-medium">DOB:</span>
                <span>{patientData.dateOfBirth}</span>
              </div>
              <div className="flex items-center gap-3 text-slate-600">
                <Droplet size={16} className="text-clinical-teal-600" />
                <span className="font-medium">Blood Type:</span>
                <span className="font-semibold text-slate-800">{patientData.bloodType}</span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-slate-200">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Primary Diagnosis</p>
              <p className="text-sm text-slate-700 leading-relaxed">{patientData.diagnosis}</p>
            </div>
          </motion.div>

          {/* Allergies Alert */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-card-static rounded-3xl p-5 bg-red-50/80 border-red-200/50"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-red-100 rounded-xl">
                <AlertTriangle className="text-red-600" size={20} />
              </div>
              <h3 className="font-bold text-red-900">Allergies</h3>
            </div>
            <div className="space-y-2">
              {patientData.allergies.map((allergy, index) => (
                <div key={index} className="p-3 bg-white/60 rounded-xl border border-red-200/50">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-red-900 text-sm">{allergy.name}</span>
                    <span className={`px-2 py-0.5 rounded-lg text-xs font-bold ${
                      allergy.severity === 'High' 
                        ? 'bg-red-200 text-red-800' 
                        : 'bg-amber-200 text-amber-800'
                    }`}>
                      {allergy.severity}
                    </span>
                  </div>
                  <p className="text-xs text-red-700 mt-1">{allergy.reaction}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Vitals Summary */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="clinical-tile p-6"
          >
            <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Activity size={20} className="text-clinical-teal-600" />
              Current Vitals
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-slate-50 rounded-xl">
                <div className="flex items-center gap-2 mb-1">
                  <Heart size={14} className="text-clinical-teal-600" />
                  <span className="text-xs text-slate-500 font-medium">Heart Rate</span>
                </div>
                <p className="text-2xl font-bold text-slate-900">{patientData.vitals.heartRate.value}</p>
                <p className="text-xs text-slate-500">{patientData.vitals.heartRate.unit}</p>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl">
                <div className="flex items-center gap-2 mb-1">
                  <Activity size={14} className="text-amber-600" />
                  <span className="text-xs text-slate-500 font-medium">Blood Pressure</span>
                </div>
                <p className="text-lg font-bold text-slate-900">{patientData.vitals.bloodPressure.value}</p>
                <p className="text-xs text-amber-600 font-medium">Elevated</p>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl">
                <div className="flex items-center gap-2 mb-1">
                  <Thermometer size={14} className="text-clinical-teal-600" />
                  <span className="text-xs text-slate-500 font-medium">Temperature</span>
                </div>
                <p className="text-2xl font-bold text-slate-900">{patientData.vitals.temperature.value}</p>
                <p className="text-xs text-slate-500">{patientData.vitals.temperature.unit}</p>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl">
                <div className="flex items-center gap-2 mb-1">
                  <Droplet size={14} className="text-blue-600" />
                  <span className="text-xs text-slate-500 font-medium">Oxygen</span>
                </div>
                <p className="text-2xl font-bold text-slate-900">{patientData.vitals.oxygen.value}</p>
                <p className="text-xs text-slate-500">{patientData.vitals.oxygen.unit}</p>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl">
                <div className="flex items-center gap-2 mb-1">
                  <Weight size={14} className="text-clinical-teal-600" />
                  <span className="text-xs text-slate-500 font-medium">Weight</span>
                </div>
                <p className="text-2xl font-bold text-slate-900">{patientData.vitals.weight.value}</p>
                <p className="text-xs text-slate-500">{patientData.vitals.weight.unit}</p>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl">
                <div className="flex items-center gap-2 mb-1">
                  <Ruler size={14} className="text-clinical-teal-600" />
                  <span className="text-xs text-slate-500 font-medium">Height</span>
                </div>
                <p className="text-2xl font-bold text-slate-900">{patientData.vitals.height.value}</p>
                <p className="text-xs text-slate-500">ft/in</p>
              </div>
            </div>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="clinical-tile p-6"
          >
            <h3 className="font-bold text-slate-900 mb-4">Contact Information</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <Phone size={16} className="text-clinical-teal-600 mt-0.5" />
                <div>
                  <p className="text-xs text-slate-500 font-medium">Phone</p>
                  <p className="text-slate-800 font-medium">{patientData.contact.phone}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail size={16} className="text-clinical-teal-600 mt-0.5" />
                <div>
                  <p className="text-xs text-slate-500 font-medium">Email</p>
                  <p className="text-slate-800">{patientData.contact.email}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-clinical-teal-600 mt-0.5" />
                <div>
                  <p className="text-xs text-slate-500 font-medium">Address</p>
                  <p className="text-slate-800 leading-relaxed">{patientData.contact.address}</p>
                </div>
              </div>
              <div className="pt-3 border-t border-slate-200">
                <p className="text-xs text-slate-500 font-medium mb-1">Emergency Contact</p>
                <p className="text-slate-800 text-sm">{patientData.contact.emergencyContact}</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Pane (70%) - Tabbed Interface */}
        <div className="col-span-12 lg:col-span-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="clinical-tile p-6 min-h-[800px]"
          >
            {/* Tab Navigation */}
            <div className="flex items-center justify-between mb-6 border-b border-slate-200">
              <div className="flex gap-1">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`relative px-5 py-3 font-medium transition-all duration-300 flex items-center gap-2 ${
                        activeTab === tab.id
                          ? 'text-clinical-teal-600'
                          : 'text-slate-500 hover:text-slate-700'
                      }`}
                    >
                      <Icon size={18} />
                      {tab.label}
                      {activeTab === tab.id && (
                        <motion.div
                          layoutId="activeTab"
                          className="absolute bottom-0 left-0 right-0 h-0.5 bg-clinical-teal-600"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Auto-Save Indicator (only on notes tab) */}
              {activeTab === 'notes' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center gap-2 text-sm"
                >
                  {autoSaveStatus === 'saving' ? (
                    <>
                      <Save className="text-amber-500 animate-pulse" size={16} />
                      <span className="text-amber-600 font-medium">Saving...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle className="text-green-500" size={16} />
                      <span className="text-green-600 font-medium">Auto-saved</span>
                    </>
                  )}
                </motion.div>
              )}
            </div>

            {/* Tab Content */}
            <AnimatePresence mode="wait">
              {activeTab === 'notes' && (
                <motion.div
                  key="notes"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <div className="space-y-5">
                    {/* Subjective */}
                    <div className="p-5 bg-slate-50 rounded-2xl">
                      <h4 className="text-sm font-bold text-clinical-teal-600 uppercase tracking-wide mb-3">
                        S - Subjective
                      </h4>
                      <textarea
                        defaultValue={clinicalNotes.subjective}
                        onChange={handleNoteChange}
                        className="w-full min-h-[100px] p-4 bg-white rounded-xl border border-slate-200 
                          focus:border-clinical-teal-400 focus:ring-2 focus:ring-clinical-teal-100 
                          outline-none resize-none text-slate-700 leading-relaxed"
                        placeholder="Patient's reported symptoms and concerns..."
                      />
                    </div>

                    {/* Objective */}
                    <div className="p-5 bg-slate-50 rounded-2xl">
                      <h4 className="text-sm font-bold text-blue-600 uppercase tracking-wide mb-3">
                        O - Objective
                      </h4>
                      <textarea
                        defaultValue={clinicalNotes.objective}
                        onChange={handleNoteChange}
                        className="w-full min-h-[100px] p-4 bg-white rounded-xl border border-slate-200 
                          focus:border-clinical-teal-400 focus:ring-2 focus:ring-clinical-teal-100 
                          outline-none resize-none text-slate-700 leading-relaxed"
                        placeholder="Physical examination findings and measurements..."
                      />
                    </div>

                    {/* Assessment */}
                    <div className="p-5 bg-slate-50 rounded-2xl">
                      <h4 className="text-sm font-bold text-purple-600 uppercase tracking-wide mb-3">
                        A - Assessment
                      </h4>
                      <textarea
                        defaultValue={clinicalNotes.assessment}
                        onChange={handleNoteChange}
                        className="w-full min-h-[100px] p-4 bg-white rounded-xl border border-slate-200 
                          focus:border-clinical-teal-400 focus:ring-2 focus:ring-clinical-teal-100 
                          outline-none resize-none text-slate-700 leading-relaxed"
                        placeholder="Clinical diagnosis and interpretation..."
                      />
                    </div>

                    {/* Plan */}
                    <div className="p-5 bg-slate-50 rounded-2xl">
                      <h4 className="text-sm font-bold text-emerald-600 uppercase tracking-wide mb-3">
                        P - Plan
                      </h4>
                      <textarea
                        defaultValue={clinicalNotes.plan}
                        onChange={handleNoteChange}
                        className="w-full min-h-[120px] p-4 bg-white rounded-xl border border-slate-200 
                          focus:border-clinical-teal-400 focus:ring-2 focus:ring-clinical-teal-100 
                          outline-none resize-none text-slate-700 leading-relaxed"
                        placeholder="Treatment plan and follow-up instructions..."
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'timeline' && (
                <motion.div
                  key="timeline"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="relative">
                    {/* Vertical Line */}
                    <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-slate-200" />

                    <div className="space-y-6">
                      {medicalTimeline.map((event, index) => {
                        const Icon = event.icon;
                        return (
                          <motion.div
                            key={event.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="relative pl-16"
                          >
                            {/* Icon Circle */}
                            <div className={`absolute left-0 w-12 h-12 rounded-xl bg-${event.color}-50 
                              border-4 border-white shadow-md flex items-center justify-center`}
                            >
                              <Icon className={`text-${event.color}-600`} size={20} />
                            </div>

                            {/* Content */}
                            <div className="p-5 bg-slate-50 rounded-2xl hover:bg-slate-100 transition-colors">
                              <div className="flex items-start justify-between mb-2">
                                <h4 className="font-bold text-slate-900">{event.title}</h4>
                                <span className="text-xs text-slate-500 font-medium">{event.time}</span>
                              </div>
                              <p className="text-sm text-slate-600 mb-2">{event.date}</p>
                              <p className="text-sm text-slate-700 leading-relaxed mb-3">{event.description}</p>
                              <div className="flex items-center gap-2">
                                <User size={14} className="text-slate-400" />
                                <span className="text-xs text-slate-500">{event.provider}</span>
                              </div>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'labs' && (
                <motion.div
                  key="labs"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {labGallery.map((lab, index) => (
                      <motion.div
                        key={lab.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        className="group relative clinical-tile overflow-hidden cursor-pointer"
                        onClick={() => setSelectedLab(lab)}
                      >
                        {/* Thumbnail */}
                        <div className="aspect-video overflow-hidden">
                          <img
                            src={lab.thumbnail}
                            alt={lab.title}
                            className="w-full h-full object-cover transition-transform duration-300 
                              group-hover:scale-110"
                          />
                        </div>

                        {/* Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/40 to-transparent 
                          opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3"
                        >
                          <button className="p-3 bg-white/90 rounded-xl hover:bg-white transition-colors">
                            <Eye size={20} className="text-clinical-teal-600" />
                          </button>
                          <button className="p-3 bg-white/90 rounded-xl hover:bg-white transition-colors">
                            <Download size={20} className="text-clinical-teal-600" />
                          </button>
                        </div>

                        {/* Info */}
                        <div className="p-4">
                          <div className="flex items-start justify-between mb-2">
                            <h4 className="font-semibold text-slate-900 text-sm">{lab.title}</h4>
                            <span className={`px-2 py-0.5 rounded-lg text-xs font-semibold ${
                              lab.type === 'pdf' 
                                ? 'bg-red-100 text-red-700' 
                                : 'bg-blue-100 text-blue-700'
                            }`}>
                              {lab.type.toUpperCase()}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 mb-1">{lab.category}</p>
                          <div className="flex items-center justify-between text-xs text-slate-400">
                            <span>{lab.date}</span>
                            <span>{lab.size}</span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* Lab Preview Modal */}
      <AnimatePresence>
        {selectedLab && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-6"
            onClick={() => setSelectedLab(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass-card rounded-3xl p-8 max-w-2xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">{selectedLab.title}</h3>
                  <p className="text-slate-500 mt-1">{selectedLab.category} • {selectedLab.date}</p>
                </div>
                <button
                  onClick={() => setSelectedLab(null)}
                  className="p-2 hover:bg-slate-100 rounded-xl transition-colors"
                >
                  <X size={24} className="text-slate-600" />
                </button>
              </div>
              <img
                src={selectedLab.thumbnail}
                alt={selectedLab.title}
                className="w-full rounded-2xl mb-6"
              />
              <div className="flex gap-3">
                <button className="flex-1 px-4 py-3 bg-clinical-teal text-white rounded-xl 
                  hover:bg-clinical-teal-700 transition-colors font-medium flex items-center justify-center gap-2">
                  <Download size={18} />
                  Download
                </button>
                <button className="flex-1 px-4 py-3 bg-slate-100 text-slate-700 rounded-xl 
                  hover:bg-slate-200 transition-colors font-medium">
                  Share
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PatientProfile;
