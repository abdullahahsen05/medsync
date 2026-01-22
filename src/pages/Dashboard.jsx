import { motion } from 'framer-motion';
import { 
  Users, 
  UserRound,
  Stethoscope,
  HeartPulse,
  Pill,
  Phone,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  TrendingDown
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { useState } from 'react';

// Mock Data
const overviewData = [
  { month: 'Jan', patients: 280 },
  { month: 'Feb', patients: 320 },
  { month: 'Mar', patients: 380 },
  { month: 'Apr', patients: 420 },
  { month: 'May', patients: 480 },
  { month: 'Jun', patients: 520 },
  { month: 'Jul', patients: 580 },
  { month: 'Aug', patients: 640 },
  { month: 'Sep', patients: 720 },
  { month: 'Oct', patients: 680 },
  { month: 'Nov', patients: 750 },
  { month: 'Dec', patients: 820 },
];

const genderData = [
  { name: 'Female', value: 30.6, color: '#5D5FEF' },
  { name: 'Male', value: 69.4, color: '#E2E8F0' },
];

const upcomingAppointments = [
  {
    id: 1,
    patient: "Robert Martinez",
    doctor: "Dr. Sarah Wilson",
    date: "Jan 19, 2026",
    time: "10:30 AM",
    status: "Confirmed",
    contact: "+1 234-567-8900"
  },
  {
    id: 2,
    patient: "Emily Thompson",
    doctor: "Dr. John Chen",
    date: "Jan 19, 2026",
    time: "11:00 AM",
    status: "Pending",
    contact: "+1 234-567-8901"
  },
  {
    id: 3,
    patient: "David Park",
    doctor: "Dr. Sarah Wilson",
    date: "Jan 19, 2026",
    time: "02:00 PM",
    status: "Confirmed",
    contact: "+1 234-567-8902"
  },
  {
    id: 4,
    patient: "Maria Garcia",
    doctor: "Dr. Michael Brown",
    date: "Jan 20, 2026",
    time: "09:00 AM",
    status: "Cancelled",
    contact: "+1 234-567-8903"
  },
];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white px-4 py-2 rounded-xl shadow-lg border border-slate-100">
        <p className="text-sm font-bold text-slate-900">{payload[0].payload.month}</p>
        <p className="text-sm text-[#5D5FEF] font-semibold">{payload[0].value} patients</p>
      </div>
    );
  }
  return null;
};

const Dashboard = () => {
  const [currentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(19);

  const getDaysInMonth = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    const days = [];
    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    return days;
  };

  const statusColors = {
    'Confirmed': 'bg-emerald-50 text-emerald-700 border border-emerald-200',
    'Pending': 'bg-amber-50 text-amber-700 border border-amber-200',
    'Cancelled': 'bg-red-50 text-red-700 border border-red-200',
  };

  return (
    <div className="max-w-[1600px] mx-auto p-8">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-slate-900">Dashboard</h1>
            <p className="text-slate-600 mt-2 font-medium">Welcome back! Here's what's happening today.</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-slate-500 font-medium">Today</p>
            <p className="text-lg font-bold text-slate-900">
              {currentDate.toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </div>
        </div>

        {/* Top Row - Compact 12-Column Grid Layout */}
        <div className="grid grid-cols-12 gap-4 mb-8">
          {/* Left Side - Two Gradient Appointment Cards (6 columns) */}
          <div className="col-span-12 lg:col-span-6 grid grid-cols-2 gap-3">
            {/* Card 1 - Purple Gradient */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-gradient-to-br from-[#5D5FEF] to-[#925FE2] rounded-2xl p-4 text-white shadow-lg min-h-[90px] flex flex-col items-center justify-center text-center gap-2"
            >
              {/* Icon Circle */}
              <div className="bg-white/20 backdrop-blur-sm rounded-full size-10 flex items-center justify-center">
                <Stethoscope className="size-5 text-white" strokeWidth={2.5} />
              </div>
              
              {/* Label */}
              <p className="text-white/90 text-[10px] font-medium">New Appointments</p>
              
              {/* Number with Badge */}
              <div className="flex items-baseline gap-1.5">
                <p className="text-lg font-bold leading-none">156</p>
                <div className="bg-white/20 backdrop-blur-sm rounded-full px-1.5 py-0.5 flex items-center gap-0.5">
                  <span className="text-[9px] font-bold">+12%</span>
                  <TrendingUp className="w-2 h-2" strokeWidth={2.5} />
                </div>
              </div>
            </motion.div>

            {/* Card 2 - Blue/Green Gradient */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="bg-gradient-to-br from-[#3B82F6] to-[#10B981] rounded-2xl p-4 text-white shadow-lg min-h-[90px] flex flex-col items-center justify-center text-center gap-2"
            >
              {/* Icon Circle */}
              <div className="bg-white/20 backdrop-blur-sm rounded-full size-10 flex items-center justify-center">
                <Users className="size-5 text-white" strokeWidth={2.5} />
              </div>
              
              {/* Label */}
              <p className="text-white/90 text-[10px] font-medium">New Appointments</p>
              
              {/* Number with Badge */}
              <div className="flex items-baseline gap-1.5">
                <p className="text-lg font-bold leading-none">156</p>
                <div className="bg-white/20 backdrop-blur-sm rounded-full px-1.5 py-0.5 flex items-center gap-0.5">
                  <span className="text-[9px] font-bold">-8%</span>
                  <TrendingDown className="w-2 h-2" strokeWidth={2.5} />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Side - Staff Stats in 2x2 Grid (6 columns) */}
          <div className="col-span-12 lg:col-span-6 grid grid-cols-2 gap-3">
            {/* Doctors */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center min-h-[90px]"
            >
              {/* Icon Circle */}
              <div className="bg-indigo-50 rounded-full size-10 flex items-center justify-center">
                <Stethoscope className="size-5 text-[#5D5FEF]" strokeWidth={2.5} />
              </div>
              
              {/* Label */}
              <p className="text-slate-500 text-[10px] font-medium mt-2">Doctors</p>
              
              {/* Number */}
              <p className="text-xl font-bold text-slate-900 leading-none mt-0.5">312</p>
            </motion.div>

            {/* Nurses */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.25 }}
              className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center min-h-[90px]"
            >
              {/* Icon Circle */}
              <div className="bg-indigo-50 rounded-full size-10 flex items-center justify-center">
                <HeartPulse className="size-5 text-[#5D5FEF]" strokeWidth={2.5} />
              </div>
              
              {/* Label */}
              <p className="text-slate-500 text-[10px] font-medium mt-2">Nurses</p>
              
              {/* Number */}
              <p className="text-xl font-bold text-slate-900 leading-none mt-0.5">132</p>
            </motion.div>

            {/* Patients */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.3 }}
              className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center min-h-[90px]"
            >
              {/* Icon Circle */}
              <div className="bg-indigo-50 rounded-full size-10 flex items-center justify-center">
                <UserRound className="size-5 text-[#5D5FEF]" strokeWidth={2.5} />
              </div>
              
              {/* Label */}
              <p className="text-slate-500 text-[10px] font-medium mt-2">Patients</p>
              
              {/* Number */}
              <p className="text-xl font-bold text-slate-900 leading-none mt-0.5">512</p>
            </motion.div>

            {/* Pharmacists */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.35 }}
              className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center min-h-[90px]"
            >
              {/* Icon Circle */}
              <div className="bg-indigo-50 rounded-full size-10 flex items-center justify-center">
                <Pill className="size-5 text-[#5D5FEF]" strokeWidth={2.5} />
              </div>
              
              {/* Label */}
              <p className="text-slate-500 text-[10px] font-medium mt-2">Pharmacists</p>
              
              {/* Number */}
              <p className="text-xl font-bold text-slate-900 leading-none mt-0.5">78</p>
            </motion.div>
          </div>
        </div>

        {/* Data Visualizations - Grid Cols 12 with min-w-0 */}
        <div className="grid grid-cols-12 gap-6">
          {/* Overview Chart - col-span-8 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.4 }}
            className="col-span-12 lg:col-span-8 min-w-0 bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold text-slate-900">Overview</h3>
                <p className="text-sm text-slate-600 mt-1 font-medium">Patient visits throughout the year</p>
              </div>
            </div>
            <div className="min-w-0">
              <ResponsiveContainer width="100%" height={320}>
                <AreaChart data={overviewData}>
                  <defs>
                    <linearGradient id="colorPatients" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#5D5FEF" stopOpacity={0.25}/>
                      <stop offset="95%" stopColor="#5D5FEF" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
                  <XAxis 
                    dataKey="month" 
                    stroke="#94A3B8"
                    style={{ fontSize: '13px', fontWeight: '600' }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis 
                    stroke="#94A3B8"
                    style={{ fontSize: '13px', fontWeight: '600' }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Area 
                    type="monotone" 
                    dataKey="patients" 
                    stroke="#5D5FEF" 
                    strokeWidth={3}
                    fill="url(#colorPatients)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Patient Profile Pie Chart - col-span-4 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.5 }}
            className="col-span-12 lg:col-span-4 min-w-0 bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100"
          >
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-slate-900">Patient Profile</h3>
              <p className="text-sm text-slate-600 mt-1 font-medium">Gender distribution</p>
            </div>
            <div className="relative min-w-0">
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie
                    data={genderData}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={90}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {genderData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-3xl font-bold text-slate-900">30.6%</p>
                  <p className="text-sm text-slate-600 font-semibold mt-1">Female</p>
                </div>
              </div>
            </div>
            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full bg-[#5D5FEF]"></div>
                  <span className="text-sm text-slate-700 font-semibold">Female</span>
                </div>
                <span className="text-sm font-bold text-slate-900">30.6%</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full bg-slate-300"></div>
                  <span className="text-sm text-slate-700 font-semibold">Male</span>
                </div>
                <span className="text-sm font-bold text-slate-900">69.4%</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Table and Calendar - Grid Cols 12 with min-w-0 */}
        <div className="grid grid-cols-12 gap-6">
          {/* Upcoming Appointments Table - col-span-8 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.6 }}
            className="col-span-12 lg:col-span-8 min-w-0 bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold text-slate-900">Upcoming Appointments</h3>
                <p className="text-sm text-slate-600 mt-1 font-medium">Recent scheduled appointments</p>
              </div>
            </div>
            <div className="overflow-x-auto min-w-0">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-slate-100">
                    <th className="text-left py-4 px-4 text-sm font-bold text-slate-900">Patient</th>
                    <th className="text-left py-4 px-4 text-sm font-bold text-slate-900">Doctor</th>
                    <th className="text-left py-4 px-4 text-sm font-bold text-slate-900">Date</th>
                    <th className="text-left py-4 px-4 text-sm font-bold text-slate-900">Time</th>
                    <th className="text-left py-4 px-4 text-sm font-bold text-slate-900">Status</th>
                    <th className="text-left py-4 px-4 text-sm font-bold text-slate-900">Contact</th>
                  </tr>
                </thead>
                <tbody>
                  {upcomingAppointments.map((appointment) => (
                    <tr key={appointment.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-indigo-50 flex items-center justify-center border border-indigo-100">
                            <UserRound className="w-5 h-5 text-[#5D5FEF]" strokeWidth={2.5} />
                          </div>
                          <span className="text-sm font-bold text-slate-900">{appointment.patient}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-sm text-slate-700 font-medium">{appointment.doctor}</td>
                      <td className="py-4 px-4 text-sm text-slate-700 font-medium">{appointment.date}</td>
                      <td className="py-4 px-4 text-sm text-slate-700 font-medium">{appointment.time}</td>
                      <td className="py-4 px-4">
                        <span className={`px-3 py-1.5 rounded-full text-xs font-bold ${statusColors[appointment.status]}`}>
                          {appointment.status}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2 text-sm text-slate-700 font-medium">
                          <Phone className="w-4 h-4" strokeWidth={2} />
                          {appointment.contact}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Mini Calendar - col-span-4 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.7 }}
            className="col-span-12 lg:col-span-4 min-w-0 bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-slate-900">
                {currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              </h3>
              <div className="flex gap-2">
                <button className="p-1.5 hover:bg-slate-50 rounded-lg transition-colors border border-slate-100">
                  <ChevronLeft className="w-4 h-4 text-slate-700" strokeWidth={2.5} />
                </button>
                <button className="p-1.5 hover:bg-slate-50 rounded-lg transition-colors border border-slate-100">
                  <ChevronRight className="w-4 h-4 text-slate-700" strokeWidth={2.5} />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-7 gap-2 mb-3">
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => (
                <div key={index} className="text-center text-xs font-bold text-slate-500 py-2">
                  {day}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-2">
              {getDaysInMonth().map((day, index) => (
                <button
                  key={index}
                  onClick={() => day && setSelectedDate(day)}
                  className={`
                    aspect-square flex items-center justify-center text-sm rounded-xl transition-all font-semibold
                    ${!day ? 'invisible' : ''}
                    ${day === selectedDate 
                      ? 'bg-[#5D5FEF] text-white font-bold shadow-md' 
                      : 'text-slate-700 hover:bg-slate-50 border border-slate-100'
                    }
                    ${day === currentDate.getDate() && day !== selectedDate
                      ? 'ring-2 ring-[#5D5FEF]/30 border-[#5D5FEF]'
                      : ''
                    }
                  `}
                >
                  {day}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
