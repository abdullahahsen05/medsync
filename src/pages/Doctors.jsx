import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  Plus,
  MessageSquare,
  Calendar,
  Award,
  MapPin,
  Clock,
  Users,
  Activity,
  Stethoscope,
  Heart,
  Baby,
  Microscope,
  Scissors
} from 'lucide-react';

// Mock Doctor Data
const doctorsData = [
  {
    id: 1,
    name: "Dr. Sarah Chen",
    specialty: "Cardiology",
    category: "Cardiology",
    experience: "15 years",
    primaryRoom: "Room 301-A",
    avatar: "https://i.pravatar.cc/200?img=47",
    availability: "available", // available, busy, off-duty
    patientsToday: 12,
    rating: 4.9,
    certifications: ["FACC", "FAHA"],
    description: "Interventional Cardiologist specializing in heart disease prevention"
  },
  {
    id: 2,
    name: "Dr. Michael Stevens",
    specialty: "Cardiac Surgery",
    category: "Surgery",
    experience: "20 years",
    primaryRoom: "OR-5",
    avatar: "https://i.pravatar.cc/200?img=33",
    availability: "busy",
    patientsToday: 8,
    rating: 4.8,
    certifications: ["FACS", "ABTS"],
    description: "Chief Cardiac Surgeon with expertise in minimally invasive procedures"
  },
  {
    id: 3,
    name: "Dr. Emily Rodriguez",
    specialty: "Internal Medicine",
    category: "All",
    experience: "12 years",
    primaryRoom: "Room 205-B",
    avatar: "https://i.pravatar.cc/200?img=45",
    availability: "available",
    patientsToday: 15,
    rating: 4.7,
    certifications: ["ABIM", "FACP"],
    description: "Internal Medicine specialist focusing on preventive care"
  },
  {
    id: 4,
    name: "Dr. James Park",
    specialty: "Pediatric Cardiology",
    category: "Pediatrics",
    experience: "18 years",
    primaryRoom: "Pediatric Wing 402",
    avatar: "https://i.pravatar.cc/200?img=51",
    availability: "available",
    patientsToday: 10,
    rating: 5.0,
    certifications: ["ABP", "FAAP"],
    description: "Pediatric Cardiologist specializing in congenital heart defects"
  },
  {
    id: 5,
    name: "Dr. Amanda Liu",
    specialty: "Cardiac Imaging",
    category: "Diagnostic",
    experience: "10 years",
    primaryRoom: "Imaging Center B",
    avatar: "https://i.pravatar.cc/200?img=28",
    availability: "busy",
    patientsToday: 14,
    rating: 4.9,
    certifications: ["ABR", "FACC"],
    description: "Diagnostic specialist in echocardiography and cardiac MRI"
  },
  {
    id: 6,
    name: "Dr. Robert Martinez",
    specialty: "Electrophysiology",
    category: "Cardiology",
    experience: "16 years",
    primaryRoom: "Room 310-C",
    avatar: "https://i.pravatar.cc/200?img=12",
    availability: "off-duty",
    patientsToday: 0,
    rating: 4.8,
    certifications: ["FACC", "FHRS"],
    description: "Cardiac electrophysiologist specializing in arrhythmia treatment"
  }
];

const categories = [
  { id: 'all', name: 'All', icon: Stethoscope },
  { id: 'surgery', name: 'Surgery', icon: Scissors },
  { id: 'cardiology', name: 'Cardiology', icon: Heart },
  { id: 'pediatrics', name: 'Pediatrics', icon: Baby },
  { id: 'diagnostic', name: 'Diagnostic', icon: Microscope }
];

const Doctors = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Filter doctors based on search and category
  const filteredDoctors = doctorsData.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         doctor.specialty.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || 
                           doctor.category.toLowerCase() === selectedCategory.toLowerCase();
    return matchesSearch && matchesCategory;
  });

  // Calculate stats
  const availableDoctors = doctorsData.filter(d => d.availability === 'available').length;
  const onDutyDoctors = doctorsData.filter(d => d.availability !== 'off-duty').length;

  const getAvailabilityColor = (status) => {
    switch(status) {
      case 'available':
        return 'ring-green-500 bg-green-500';
      case 'busy':
        return 'ring-amber-500 bg-amber-500';
      case 'off-duty':
        return 'ring-red-500 bg-red-500';
      default:
        return 'ring-slate-400 bg-slate-400';
    }
  };

  const getAvailabilityLabel = (status) => {
    switch(status) {
      case 'available':
        return 'Available';
      case 'busy':
        return 'Busy';
      case 'off-duty':
        return 'Off-Duty';
      default:
        return 'Unknown';
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.4, 0, 0.2, 1]
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Glass-Morphism Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card rounded-4xl p-8"
      >
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h1 className="text-4xl font-bold text-slate-900 mb-2">Medical Directory</h1>
            <p className="text-slate-600 text-lg">Comprehensive staff directory and availability</p>
            
            {/* Stats Summary */}
            <div className="flex items-center gap-6 mt-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-green-50 rounded-2xl">
                  <Activity className="text-green-600" size={24} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900">{availableDoctors}</p>
                  <p className="text-sm text-slate-500 font-medium">Available Now</p>
                </div>
              </div>
              
              <div className="h-12 w-px bg-slate-200" />
              
              <div className="flex items-center gap-3">
                <div className="p-3 bg-clinical-teal-50 rounded-2xl">
                  <Users className="text-clinical-teal-600" size={24} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900">{onDutyDoctors}</p>
                  <p className="text-sm text-slate-500 font-medium">On-Duty Today</p>
                </div>
              </div>
              
              <div className="h-12 w-px bg-slate-200" />
              
              <div className="flex items-center gap-3">
                <div className="p-3 bg-blue-50 rounded-2xl">
                  <Stethoscope className="text-blue-600" size={24} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900">{doctorsData.length}</p>
                  <p className="text-sm text-slate-500 font-medium">Total Staff</p>
                </div>
              </div>
            </div>
          </div>

          {/* Add New Staff Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 bg-clinical-teal hover:bg-clinical-teal-700 text-white rounded-2xl 
              font-semibold flex items-center gap-2 shadow-lg shadow-clinical-teal/30 transition-all"
          >
            <Plus size={20} />
            Add New Staff
          </motion.button>
        </div>
      </motion.div>

      {/* Filter Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card rounded-3xl p-5"
      >
        <div className="flex items-center gap-4 flex-wrap">
          {/* Search Input */}
          <div className="flex-1 min-w-[300px]">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name or specialty..."
                className="w-full pl-12 pr-4 py-3 rounded-2xl bg-slate-50/80 border border-slate-200/50 
                  focus:border-clinical-teal-400 focus:ring-2 focus:ring-clinical-teal-100 
                  outline-none transition-all text-slate-700 placeholder:text-slate-400"
              />
            </div>
          </div>

          {/* Category Filters */}
          <div className="flex items-center gap-2">
            {categories.map((category) => {
              const Icon = category.icon;
              const isActive = selectedCategory === category.id;
              
              return (
                <motion.button
                  key={category.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`
                    px-4 py-2.5 rounded-xl font-medium text-sm flex items-center gap-2 
                    transition-all duration-300
                    ${isActive 
                      ? 'bg-clinical-teal text-white shadow-md shadow-clinical-teal/30' 
                      : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200/50'
                    }
                  `}
                >
                  <Icon size={16} />
                  {category.name}
                </motion.button>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* Doctors Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {filteredDoctors.map((doctor) => (
          <motion.div
            key={doctor.id}
            variants={cardVariants}
            className="glass-card rounded-4xl p-6 group hover:shadow-glass-hover 
              transition-all duration-500"
          >
            {/* Avatar with Availability Ring */}
            <div className="flex flex-col items-center mb-6">
              <div className="relative mb-4">
                <div className={`absolute -inset-1 rounded-full ${getAvailabilityColor(doctor.availability).split(' ')[0]} 
                  opacity-75 blur-md group-hover:blur-lg transition-all duration-300`} 
                />
                <div className={`absolute -inset-0.5 rounded-full ${getAvailabilityColor(doctor.availability).split(' ')[0]} 
                  animate-pulse`} 
                />
                <img
                  src={doctor.avatar}
                  alt={doctor.name}
                  className="relative w-28 h-28 rounded-full object-cover border-4 border-white 
                    shadow-xl group-hover:scale-105 transition-transform duration-300"
                />
                {/* Live Availability Badge */}
                <div className={`absolute bottom-0 right-0 px-3 py-1 rounded-full text-xs font-bold 
                  text-white shadow-lg ${getAvailabilityColor(doctor.availability).split(' ')[1]} 
                  border-2 border-white`}
                >
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                    {getAvailabilityLabel(doctor.availability)}
                  </span>
                </div>
              </div>

              {/* Doctor Name */}
              <h3 className="text-xl font-bold text-slate-900 text-center mb-1">
                {doctor.name}
              </h3>
              
              {/* Specialty */}
              <p className="text-clinical-teal-600 font-semibold text-sm mb-3">
                {doctor.specialty}
              </p>

              {/* Description */}
              <p className="text-xs text-slate-500 text-center leading-relaxed mb-4">
                {doctor.description}
              </p>
            </div>

            {/* Badges Row */}
            <div className="flex items-center justify-center gap-2 mb-5">
              {/* Experience Badge */}
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-purple-50 rounded-xl border border-purple-200/50">
                <Award className="text-purple-600" size={14} />
                <span className="text-xs font-semibold text-purple-700">{doctor.experience}</span>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 rounded-xl border border-amber-200/50">
                <span className="text-amber-500">★</span>
                <span className="text-xs font-semibold text-amber-700">{doctor.rating}</span>
              </div>
            </div>

            {/* Primary Room */}
            <div className="flex items-center justify-center gap-2 mb-5 px-4 py-2.5 bg-slate-50 
              rounded-xl border border-slate-200/50"
            >
              <MapPin className="text-slate-500" size={16} />
              <span className="text-sm font-medium text-slate-700">{doctor.primaryRoom}</span>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-2 gap-3 mb-5">
              <div className="p-3 bg-clinical-teal-50 rounded-xl">
                <div className="flex items-center gap-2 mb-1">
                  <Users size={14} className="text-clinical-teal-600" />
                  <span className="text-xs text-slate-500 font-medium">Patients Today</span>
                </div>
                <p className="text-2xl font-bold text-slate-900">{doctor.patientsToday}</p>
              </div>

              <div className="p-3 bg-blue-50 rounded-xl">
                <div className="flex items-center gap-2 mb-1">
                  <Clock size={14} className="text-blue-600" />
                  <span className="text-xs text-slate-500 font-medium">Status</span>
                </div>
                <p className="text-sm font-bold text-slate-900 capitalize">{doctor.availability}</p>
              </div>
            </div>

            {/* Certifications */}
            <div className="flex items-center justify-center gap-2 mb-5">
              {doctor.certifications.map((cert, index) => (
                <span 
                  key={index}
                  className="px-2.5 py-1 bg-slate-100 text-slate-700 rounded-lg text-xs font-semibold 
                    border border-slate-200"
                >
                  {cert}
                </span>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex-1 px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 
                  rounded-xl transition-all font-semibold flex items-center justify-center gap-2 
                  group/btn"
              >
                <MessageSquare size={18} className="group-hover/btn:scale-110 transition-transform" />
                Quick Message
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex-1 px-4 py-3 bg-clinical-teal hover:bg-clinical-teal-700 text-white 
                  rounded-xl transition-all font-semibold flex items-center justify-center gap-2 
                  shadow-md shadow-clinical-teal/30 group/btn"
              >
                <Calendar size={18} className="group-hover/btn:scale-110 transition-transform" />
                Schedule
              </motion.button>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* No Results State */}
      {filteredDoctors.length === 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card rounded-4xl p-12 text-center"
        >
          <div className="p-6 bg-slate-50 rounded-full w-24 h-24 mx-auto mb-6 flex items-center justify-center">
            <Search className="text-slate-400" size={40} />
          </div>
          <h3 className="text-2xl font-bold text-slate-900 mb-2">No Doctors Found</h3>
          <p className="text-slate-500 mb-6">
            Try adjusting your search or filter criteria
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
            }}
            className="px-6 py-3 bg-clinical-teal hover:bg-clinical-teal-700 text-white 
              rounded-xl font-semibold transition-all"
          >
            Reset Filters
          </button>
        </motion.div>
      )}
    </div>
  );
};

export default Doctors;
