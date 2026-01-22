import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar as CalendarIcon,
  Clock,
  Video,
  Plus,
  X,
  ChevronLeft,
  ChevronRight,
  User,
  Stethoscope,
  Phone,
  Mail,
  Search,
  Filter,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

// Mock Data
const doctors = [
  { id: 1, name: "Dr. Sarah Chen", specialty: "Cardiology", avatar: "https://i.pravatar.cc/100?img=47" },
  { id: 2, name: "Dr. Michael Stevens", specialty: "Cardiology", avatar: "https://i.pravatar.cc/100?img=33" },
  { id: 3, name: "Dr. Emily Rodriguez", specialty: "Internal Medicine", avatar: "https://i.pravatar.cc/100?img=45" },
  { id: 4, name: "Dr. James Park", specialty: "Cardiology", avatar: "https://i.pravatar.cc/100?img=51" }
];

const timeSlots = [
  { time: "08:00 AM", available: true },
  { time: "08:30 AM", available: true },
  { time: "09:00 AM", available: false },
  { time: "09:30 AM", available: true },
  { time: "10:00 AM", available: true },
  { time: "10:30 AM", available: false },
  { time: "11:00 AM", available: true },
  { time: "11:30 AM", available: true },
  { time: "12:00 PM", available: false },
  { time: "01:00 PM", available: true },
  { time: "01:30 PM", available: true },
  { time: "02:00 PM", available: true },
  { time: "02:30 PM", available: false },
  { time: "03:00 PM", available: true },
  { time: "03:30 PM", available: true },
  { time: "04:00 PM", available: true },
  { time: "04:30 PM", available: false },
  { time: "05:00 PM", available: true }
];

const appointmentTypes = [
  { id: 1, name: "Initial Consultation", duration: "45 min", color: "blue" },
  { id: 2, name: "Follow-up Visit", duration: "30 min", color: "clinical-teal" },
  { id: 3, name: "Procedure", duration: "60 min", color: "purple" },
  { id: 4, name: "Emergency", duration: "Immediate", color: "red" }
];

const mockAppointments = [
  {
    id: 1,
    date: "2026-01-18",
    time: "09:00 AM",
    patient: "Robert Martinez",
    doctor: "Dr. Sarah Chen",
    type: "Follow-up Visit",
    status: "confirmed",
    isTelemedicine: false
  },
  {
    id: 2,
    date: "2026-01-18",
    time: "10:30 AM",
    patient: "Emily Thompson",
    doctor: "Dr. Michael Stevens",
    type: "Initial Consultation",
    status: "confirmed",
    isTelemedicine: true
  },
  {
    id: 3,
    date: "2026-01-18",
    time: "02:00 PM",
    patient: "David Park",
    doctor: "Dr. Sarah Chen",
    type: "Procedure",
    status: "pending",
    isTelemedicine: false
  },
  {
    id: 4,
    date: "2026-01-19",
    time: "11:00 AM",
    patient: "Sarah Williams",
    doctor: "Dr. Emily Rodriguez",
    type: "Follow-up Visit",
    status: "confirmed",
    isTelemedicine: true
  },
  {
    id: 5,
    date: "2026-01-20",
    time: "03:30 PM",
    patient: "Michael Chen",
    doctor: "Dr. James Park",
    type: "Initial Consultation",
    status: "confirmed",
    isTelemedicine: false
  }
];

const Appointments = () => {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 0, 18));
  const [selectedDate, setSelectedDate] = useState(new Date(2026, 0, 18));
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isTelemedicine, setIsTelemedicine] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedType, setSelectedType] = useState(null);
  const [appointments] = useState(mockAppointments);

  // Calendar helpers
  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    return { daysInMonth, startingDayOfWeek };
  };

  const { daysInMonth, startingDayOfWeek } = getDaysInMonth(currentDate);

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  };

  const getAppointmentsForDate = (day) => {
    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return appointments.filter(apt => apt.date === dateStr);
  };

  const isToday = (day) => {
    const today = new Date();
    return (
      day === today.getDate() &&
      currentDate.getMonth() === today.getMonth() &&
      currentDate.getFullYear() === today.getFullYear()
    );
  };

  const isSelected = (day) => {
    return (
      day === selectedDate.getDate() &&
      currentDate.getMonth() === selectedDate.getMonth() &&
      currentDate.getFullYear() === selectedDate.getFullYear()
    );
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'confirmed':
        return 'bg-clinical-teal-500';
      case 'pending':
        return 'bg-amber-500';
      case 'cancelled':
        return 'bg-red-500';
      default:
        return 'bg-slate-400';
    }
  };

  const handleBookAppointment = () => {
    // Handle booking logic
    console.log('Booking appointment:', { selectedDoctor, selectedType, selectedTimeSlot, isTelemedicine });
    setIsDrawerOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Appointments</h1>
          <p className="text-slate-500 mt-1">Manage patient scheduling and consultations</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl 
            transition-colors font-medium text-sm flex items-center gap-2">
            <Filter size={18} />
            Filter
          </button>
          <button 
            onClick={() => setIsDrawerOpen(true)}
            className="px-4 py-2 bg-clinical-teal hover:bg-clinical-teal-700 text-white rounded-xl 
            transition-colors font-medium text-sm flex items-center gap-2"
          >
            <Plus size={18} />
            New Appointment
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Calendar Grid */}
        <div className="col-span-12 lg:col-span-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="clinical-tile p-6"
          >
            {/* Calendar Header */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-slate-900">{formatDate(currentDate)}</h2>
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrevMonth}
                  className="p-2 hover:bg-slate-100 rounded-xl transition-colors"
                >
                  <ChevronLeft size={20} className="text-slate-600" />
                </button>
                <button
                  onClick={() => setCurrentDate(new Date())}
                  className="px-4 py-2 bg-clinical-teal-50 text-clinical-teal-700 rounded-xl 
                    hover:bg-clinical-teal-100 transition-colors text-sm font-medium"
                >
                  Today
                </button>
                <button
                  onClick={handleNextMonth}
                  className="p-2 hover:bg-slate-100 rounded-xl transition-colors"
                >
                  <ChevronRight size={20} className="text-slate-600" />
                </button>
              </div>
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-2">
              {/* Day Headers */}
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                <div key={day} className="text-center py-3">
                  <span className="text-sm font-semibold text-slate-500">{day}</span>
                </div>
              ))}

              {/* Empty cells for days before month starts */}
              {Array.from({ length: startingDayOfWeek }).map((_, index) => (
                <div key={`empty-${index}`} className="aspect-square" />
              ))}

              {/* Calendar days */}
              {Array.from({ length: daysInMonth }).map((_, index) => {
                const day = index + 1;
                const dayAppointments = getAppointmentsForDate(day);
                const today = isToday(day);
                const selected = isSelected(day);

                return (
                  <motion.button
                    key={day}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedDate(new Date(currentDate.getFullYear(), currentDate.getMonth(), day))}
                    className={`
                      aspect-square p-2 rounded-2xl transition-all duration-300
                      ${selected 
                        ? 'bg-clinical-teal text-white shadow-lg shadow-clinical-teal/30' 
                        : today
                          ? 'bg-clinical-teal-50 text-clinical-teal-700 border-2 border-clinical-teal-300'
                          : 'hover:bg-slate-100'
                      }
                    `}
                  >
                    <div className="flex flex-col h-full">
                      <span className={`text-sm font-semibold mb-1 ${selected || today ? '' : 'text-slate-700'}`}>
                        {day}
                      </span>
                      {dayAppointments.length > 0 && (
                        <div className="flex-1 flex flex-col gap-1 overflow-hidden">
                          {dayAppointments.slice(0, 2).map((apt) => (
                            <div
                              key={apt.id}
                              className={`w-full h-1 rounded-full ${getStatusColor(apt.status)}`}
                            />
                          ))}
                          {dayAppointments.length > 2 && (
                            <span className={`text-xs font-medium ${selected ? 'text-white' : 'text-slate-500'}`}>
                              +{dayAppointments.length - 2}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Legend */}
            <div className="flex items-center gap-6 mt-6 pt-6 border-t border-slate-200">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-clinical-teal-500" />
                <span className="text-sm text-slate-600">Confirmed</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-amber-500" />
                <span className="text-sm text-slate-600">Pending</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <span className="text-sm text-slate-600">Cancelled</span>
              </div>
            </div>
          </motion.div>

          {/* Today's Appointments List */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="clinical-tile p-6 mt-6"
          >
            <h3 className="text-lg font-bold text-slate-900 mb-4">Today's Schedule</h3>
            <div className="space-y-3">
              {appointments
                .filter(apt => apt.date === selectedDate.toISOString().split('T')[0])
                .map((apt, index) => (
                  <motion.div
                    key={apt.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl hover:bg-slate-100 
                      transition-all border border-slate-200/50 hover:border-clinical-teal-200"
                  >
                    <div className="flex items-center gap-3 flex-1">
                      <div className="p-3 bg-clinical-teal-50 rounded-xl">
                        <Clock className="text-clinical-teal-600" size={20} />
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-900">{apt.patient}</h4>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-sm text-slate-500">{apt.time}</span>
                          <span className="text-slate-300">•</span>
                          <span className="text-sm text-slate-600">{apt.type}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="text-right mr-2">
                        <p className="text-sm font-medium text-slate-700">{apt.doctor}</p>
                        {apt.isTelemedicine && (
                          <span className="text-xs text-blue-600 font-medium">Video Call</span>
                        )}
                      </div>

                      {apt.isTelemedicine && (
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          className="relative px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl 
                            transition-colors font-medium text-sm flex items-center gap-2"
                        >
                          <Video size={16} />
                          Join Video
                          {/* Pulse Effect */}
                          <motion.span
                            animate={{ 
                              scale: [1, 1.3, 1],
                              opacity: [0.5, 0, 0.5]
                            }}
                            transition={{ 
                              duration: 2,
                              repeat: Infinity,
                              ease: 'easeInOut'
                            }}
                            className="absolute inset-0 bg-blue-400 rounded-xl"
                          />
                        </motion.button>
                      )}

                      <div className={`w-2 h-2 rounded-full ${getStatusColor(apt.status)}`} />
                    </div>
                  </motion.div>
                ))}
            </div>
          </motion.div>
        </div>

        {/* Time Slot Selector */}
        <div className="col-span-12 lg:col-span-4">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="clinical-tile p-6 sticky top-24"
          >
            <div className="mb-4">
              <h3 className="text-lg font-bold text-slate-900">Available Time Slots</h3>
              <p className="text-sm text-slate-500 mt-1">
                {selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
              </p>
            </div>

            {/* Doctor Selection */}
            <div className="mb-6">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2 block">
                Select Doctor
              </label>
              <div className="space-y-2">
                {doctors.map((doctor) => (
                  <button
                    key={doctor.id}
                    onClick={() => setSelectedDoctor(doctor)}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
                      selectedDoctor?.id === doctor.id
                        ? 'bg-clinical-teal text-white shadow-md'
                        : 'bg-slate-50 hover:bg-slate-100 text-slate-700'
                    }`}
                  >
                    <img
                      src={doctor.avatar}
                      alt={doctor.name}
                      className="w-10 h-10 rounded-lg object-cover"
                    />
                    <div className="text-left flex-1">
                      <p className="font-semibold text-sm">{doctor.name}</p>
                      <p className={`text-xs ${selectedDoctor?.id === doctor.id ? 'text-white/80' : 'text-slate-500'}`}>
                        {doctor.specialty}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Time Slots Grid */}
            <div className="mb-4">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3 block">
                Time Slots
              </label>
              <div className="grid grid-cols-2 gap-2 max-h-[400px] overflow-y-auto pr-2 scrollbar-thin 
                scrollbar-thumb-slate-300 scrollbar-track-transparent"
              >
                {timeSlots.map((slot, index) => (
                  <motion.button
                    key={index}
                    whileHover={{ scale: slot.available ? 1.05 : 1 }}
                    whileTap={{ scale: slot.available ? 0.95 : 1 }}
                    onClick={() => slot.available && setSelectedTimeSlot(slot.time)}
                    disabled={!slot.available}
                    className={`
                      p-3 rounded-xl text-sm font-medium transition-all
                      ${!slot.available
                        ? 'bg-slate-100 text-slate-400 cursor-not-allowed line-through'
                        : selectedTimeSlot === slot.time
                          ? 'bg-clinical-teal text-white shadow-md shadow-clinical-teal/30'
                          : 'bg-slate-50 text-slate-700 hover:bg-clinical-teal-50 hover:text-clinical-teal-700 border border-slate-200'
                      }
                    `}
                  >
                    {slot.time}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Quick Book Button */}
            <button
              onClick={() => setIsDrawerOpen(true)}
              disabled={!selectedTimeSlot || !selectedDoctor}
              className="w-full mt-4 px-4 py-3 bg-clinical-teal hover:bg-clinical-teal-700 
                disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed
                text-white rounded-xl transition-colors font-semibold flex items-center justify-center gap-2"
            >
              <CalendarIcon size={18} />
              Book Appointment
            </button>
          </motion.div>
        </div>
      </div>

      {/* New Appointment Drawer */}
      <AnimatePresence>
        {isDrawerOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsDrawerOpen(false)}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-2xl bg-white shadow-2xl z-50 overflow-y-auto"
            >
              <div className="p-8">
                {/* Drawer Header */}
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">New Appointment</h2>
                    <p className="text-slate-500 mt-1">Schedule a patient consultation</p>
                  </div>
                  <button
                    onClick={() => setIsDrawerOpen(false)}
                    className="p-2 hover:bg-slate-100 rounded-xl transition-colors"
                  >
                    <X size={24} className="text-slate-600" />
                  </button>
                </div>

                {/* Form */}
                <div className="space-y-6">
                  {/* Patient Search */}
                  <div>
                    <label className="text-sm font-semibold text-slate-700 mb-2 block">
                      Patient Name
                    </label>
                    <div className="relative">
                      <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                      <input
                        type="text"
                        placeholder="Search patient by name or ID..."
                        className="w-full pl-12 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 
                          focus:border-clinical-teal-400 focus:ring-2 focus:ring-clinical-teal-100 
                          outline-none transition-all text-slate-700"
                      />
                    </div>
                  </div>

                  {/* Doctor Selection */}
                  <div>
                    <label className="text-sm font-semibold text-slate-700 mb-2 block">
                      Select Doctor
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {doctors.map((doctor) => (
                        <button
                          key={doctor.id}
                          onClick={() => setSelectedDoctor(doctor)}
                          className={`flex items-center gap-3 p-4 rounded-xl transition-all ${
                            selectedDoctor?.id === doctor.id
                              ? 'bg-clinical-teal text-white shadow-md'
                              : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200'
                          }`}
                        >
                          <img
                            src={doctor.avatar}
                            alt={doctor.name}
                            className="w-12 h-12 rounded-xl object-cover"
                          />
                          <div className="text-left">
                            <p className="font-semibold text-sm">{doctor.name}</p>
                            <p className={`text-xs ${selectedDoctor?.id === doctor.id ? 'text-white/80' : 'text-slate-500'}`}>
                              {doctor.specialty}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Appointment Type */}
                  <div>
                    <label className="text-sm font-semibold text-slate-700 mb-2 block">
                      Appointment Type
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {appointmentTypes.map((type) => (
                        <button
                          key={type.id}
                          onClick={() => setSelectedType(type)}
                          className={`p-4 rounded-xl transition-all text-left ${
                            selectedType?.id === type.id
                              ? `bg-${type.color}-50 border-2 border-${type.color}-400 text-${type.color}-900`
                              : 'bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700'
                          }`}
                        >
                          <p className="font-semibold text-sm">{type.name}</p>
                          <p className="text-xs mt-1 opacity-70">{type.duration}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Date & Time */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-semibold text-slate-700 mb-2 block">
                        Date
                      </label>
                      <div className="relative">
                        <CalendarIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                        <input
                          type="date"
                          className="w-full pl-12 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 
                            focus:border-clinical-teal-400 focus:ring-2 focus:ring-clinical-teal-100 
                            outline-none transition-all text-slate-700"
                          value={selectedDate.toISOString().split('T')[0]}
                          onChange={(e) => setSelectedDate(new Date(e.target.value))}
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-slate-700 mb-2 block">
                        Time
                      </label>
                      <div className="relative">
                        <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                        <input
                          type="time"
                          className="w-full pl-12 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 
                            focus:border-clinical-teal-400 focus:ring-2 focus:ring-clinical-teal-100 
                            outline-none transition-all text-slate-700"
                          value={selectedTimeSlot || "09:00"}
                          onChange={(e) => setSelectedTimeSlot(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Telemedicine Toggle */}
                  <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`p-3 rounded-xl ${isTelemedicine ? 'bg-blue-100' : 'bg-slate-100'}`}>
                          <Video className={isTelemedicine ? 'text-blue-600' : 'text-slate-500'} size={20} />
                        </div>
                        <div>
                          <h4 className="font-semibold text-slate-900">Telemedicine</h4>
                          <p className="text-sm text-slate-500">Enable virtual consultation</p>
                        </div>
                      </div>

                      {/* Toggle Switch */}
                      <button
                        onClick={() => setIsTelemedicine(!isTelemedicine)}
                        className={`relative w-14 h-8 rounded-full transition-all duration-300 ${
                          isTelemedicine ? 'bg-blue-600' : 'bg-slate-300'
                        }`}
                      >
                        <motion.div
                          animate={{ x: isTelemedicine ? 24 : 2 }}
                          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                          className="absolute top-1 w-6 h-6 bg-white rounded-full shadow-md"
                        />
                      </button>
                    </div>

                    {/* Join Video Button with Pulse (when telemedicine is active) */}
                    <AnimatePresence>
                      {isTelemedicine && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="mt-4 overflow-hidden"
                        >
                          <motion.button
                            whileHover={{ scale: 1.02 }}
                            className="relative w-full px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white 
                              rounded-xl transition-colors font-semibold flex items-center justify-center gap-2"
                          >
                            <Video size={20} />
                            Join Video Consultation
                            {/* Pulse Effect */}
                            <motion.span
                              animate={{ 
                                scale: [1, 1.2, 1],
                                opacity: [0.5, 0, 0.5]
                              }}
                              transition={{ 
                                duration: 2,
                                repeat: Infinity,
                                ease: 'easeInOut'
                              }}
                              className="absolute inset-0 bg-blue-400 rounded-xl"
                            />
                          </motion.button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Notes */}
                  <div>
                    <label className="text-sm font-semibold text-slate-700 mb-2 block">
                      Additional Notes
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Enter any special instructions or notes..."
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 
                        focus:border-clinical-teal-400 focus:ring-2 focus:ring-clinical-teal-100 
                        outline-none resize-none transition-all text-slate-700"
                    />
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-4">
                    <button
                      onClick={() => setIsDrawerOpen(false)}
                      className="flex-1 px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 
                        rounded-xl transition-colors font-semibold"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleBookAppointment}
                      className="flex-1 px-6 py-3 bg-clinical-teal hover:bg-clinical-teal-700 text-white 
                        rounded-xl transition-colors font-semibold flex items-center justify-center gap-2"
                    >
                      <CheckCircle2 size={20} />
                      Confirm Appointment
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Appointments;
