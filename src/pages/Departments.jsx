import { motion } from 'framer-motion';
import { 
  Building2, 
  Users, 
  Bed,
  TrendingUp,
  Activity,
  Heart,
  Baby,
  Brain,
  Bone,
  Eye
} from 'lucide-react';

const departments = [
  {
    id: 1,
    name: 'Cardiology',
    icon: Heart,
    deptHead: 'Dr. Michael Chen',
    staffCount: 45,
    bedOccupancy: 87,
    activeCases: 124,
    color: 'red',
  },
  {
    id: 2,
    name: 'Radiology',
    icon: Activity,
    deptHead: 'Dr. Sarah Lee',
    staffCount: 32,
    bedOccupancy: 0,
    activeCases: 89,
    color: 'blue',
  },
  {
    id: 3,
    name: 'Pediatrics',
    icon: Baby,
    deptHead: 'Dr. Emily Rodriguez',
    staffCount: 38,
    bedOccupancy: 72,
    activeCases: 156,
    color: 'pink',
  },
  {
    id: 4,
    name: 'Neurology',
    icon: Brain,
    deptHead: 'Dr. James Anderson',
    staffCount: 28,
    bedOccupancy: 65,
    activeCases: 78,
    color: 'purple',
  },
  {
    id: 5,
    name: 'Orthopedics',
    icon: Bone,
    deptHead: 'Dr. Lisa Thompson',
    staffCount: 36,
    bedOccupancy: 91,
    activeCases: 143,
    color: 'amber',
  },
  {
    id: 6,
    name: 'Ophthalmology',
    icon: Eye,
    deptHead: 'Dr. Robert Williams',
    staffCount: 24,
    bedOccupancy: 0,
    activeCases: 67,
    color: 'teal',
  },
];

const Departments = () => {
  const getColorClasses = (color) => {
    const colors = {
      red: 'bg-red-50 text-red-600 border-red-100',
      blue: 'bg-blue-50 text-blue-600 border-blue-100',
      pink: 'bg-pink-50 text-pink-600 border-pink-100',
      purple: 'bg-purple-50 text-purple-600 border-purple-100',
      amber: 'bg-amber-50 text-amber-600 border-amber-100',
      teal: 'bg-teal-50 text-teal-600 border-teal-100',
    };
    return colors[color] || colors.blue;
  };

  const getProgressColor = (percentage) => {
    if (percentage >= 90) return 'bg-red-500';
    if (percentage >= 75) return 'bg-amber-500';
    if (percentage >= 50) return 'bg-blue-500';
    return 'bg-green-500';
  };

  const totalStaff = departments.reduce((sum, dept) => sum + dept.staffCount, 0);
  const totalCases = departments.reduce((sum, dept) => sum + dept.activeCases, 0);
  const averageOccupancy = Math.round(
    departments.filter(d => d.bedOccupancy > 0).reduce((sum, dept) => sum + dept.bedOccupancy, 0) / 
    departments.filter(d => d.bedOccupancy > 0).length
  );

  return (
    <div className="p-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Departments</h1>
        <p className="text-slate-500">Overview of clinical departments and their operations</p>
      </motion.div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-3xl p-6 border border-slate-100"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500 mb-1">Total Departments</p>
              <p className="text-3xl font-bold text-slate-900">{departments.length}</p>
            </div>
            <div className="bg-indigo-50 rounded-2xl p-3">
              <Building2 className="w-6 h-6 text-[#5D5FEF]" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-3xl p-6 border border-slate-100"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500 mb-1">Total Staff</p>
              <p className="text-3xl font-bold text-slate-900">{totalStaff}</p>
            </div>
            <div className="bg-blue-50 rounded-2xl p-3">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-3xl p-6 border border-slate-100"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500 mb-1">Avg Bed Occupancy</p>
              <p className="text-3xl font-bold text-slate-900">{averageOccupancy}%</p>
            </div>
            <div className="bg-green-50 rounded-2xl p-3">
              <Bed className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-3xl p-6 border border-slate-100"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500 mb-1">Active Cases</p>
              <p className="text-3xl font-bold text-slate-900">{totalCases}</p>
            </div>
            <div className="bg-amber-50 rounded-2xl p-3">
              <TrendingUp className="w-6 h-6 text-amber-600" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Departments Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {departments.map((dept, index) => {
          const Icon = dept.icon;
          return (
            <motion.div
              key={dept.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              className="bg-white rounded-3xl p-6 border border-slate-100 hover:shadow-lg transition-shadow duration-300"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-1">{dept.name}</h3>
                  <p className="text-sm text-slate-500">{dept.deptHead}</p>
                </div>
                <div className={`rounded-2xl p-3 border ${getColorClasses(dept.color)}`}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>

              {/* Stats */}
              <div className="space-y-4">
                {/* Staff Count */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-slate-400" />
                    <span className="text-sm text-slate-600">Staff Members</span>
                  </div>
                  <span className="text-sm font-bold text-slate-900">{dept.staffCount}</span>
                </div>

                {/* Active Cases */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-slate-400" />
                    <span className="text-sm text-slate-600">Active Cases</span>
                  </div>
                  <span className="text-sm font-bold text-slate-900">{dept.activeCases}</span>
                </div>

                {/* Bed Occupancy */}
                {dept.bedOccupancy > 0 && (
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Bed className="w-4 h-4 text-slate-400" />
                        <span className="text-sm text-slate-600">Bed Occupancy</span>
                      </div>
                      <span className="text-sm font-bold text-slate-900">{dept.bedOccupancy}%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${dept.bedOccupancy}%` }}
                        transition={{ duration: 1, delay: 0.7 + index * 0.1 }}
                        className={`h-full rounded-full ${getProgressColor(dept.bedOccupancy)}`}
                      />
                    </div>
                  </div>
                )}

                {dept.bedOccupancy === 0 && (
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Bed className="w-4 h-4 text-slate-400" />
                      <span className="text-sm text-slate-600">Bed Occupancy</span>
                    </div>
                    <span className="text-sm text-slate-500">N/A</span>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default Departments;
