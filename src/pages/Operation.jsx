import { motion } from 'framer-motion';
import { 
  Activity, 
  User, 
  Clock,
  DoorOpen,
  Stethoscope,
  Timer,
  Users,
  TrendingUp
} from 'lucide-react';

const operations = [
  {
    id: 'OP-2024-001',
    procedureName: 'Coronary Angioplasty',
    operationRoom: 'OR-01',
    leadSurgeon: 'Dr. Michael Chen',
    startTime: '08:00 AM',
    estimatedDuration: '2.5 hours',
    status: 'Live',
    progress: 65,
  },
  {
    id: 'OP-2024-002',
    procedureName: 'Appendectomy',
    operationRoom: 'OR-03',
    leadSurgeon: 'Dr. Sarah Lee',
    startTime: '10:30 AM',
    estimatedDuration: '1.5 hours',
    status: 'Live',
    progress: 40,
  },
  {
    id: 'OP-2024-003',
    procedureName: 'Hip Replacement',
    operationRoom: 'OR-05',
    leadSurgeon: 'Dr. James Anderson',
    startTime: '07:00 AM',
    estimatedDuration: '3 hours',
    status: 'Completed',
    progress: 100,
  },
  {
    id: 'OP-2024-004',
    procedureName: 'Cataract Surgery',
    operationRoom: 'OR-02',
    leadSurgeon: 'Dr. Emily Rodriguez',
    startTime: '11:00 AM',
    estimatedDuration: '45 minutes',
    status: 'Live',
    progress: 80,
  },
  {
    id: 'OP-2024-005',
    procedureName: 'Knee Arthroscopy',
    operationRoom: 'OR-04',
    leadSurgeon: 'Dr. Lisa Thompson',
    startTime: '01:00 PM',
    estimatedDuration: '1 hour',
    status: 'Scheduled',
    progress: 0,
  },
];

const Operations = () => {
  const getStatusBadge = (status) => {
    switch (status) {
      case 'Live':
        return 'bg-green-100 text-green-700 border border-green-200';
      case 'Completed':
        return 'bg-blue-100 text-blue-700 border border-blue-200';
      case 'Scheduled':
        return 'bg-amber-100 text-amber-700 border border-amber-200';
      default:
        return 'bg-slate-100 text-slate-700 border border-slate-200';
    }
  };

  return (
    <div className="p-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Operations</h1>
        <p className="text-slate-500">Monitor ongoing and scheduled surgical procedures</p>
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
              <p className="text-sm text-slate-500 mb-1">Total Today</p>
              <p className="text-3xl font-bold text-slate-900">5</p>
            </div>
            <div className="bg-indigo-50 rounded-2xl p-3">
              <Activity className="w-6 h-6 text-[#5D5FEF]" />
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
              <p className="text-sm text-slate-500 mb-1">Live Operations</p>
              <p className="text-3xl font-bold text-green-600">3</p>
            </div>
            <div className="bg-green-50 rounded-2xl p-3">
              <div className="relative">
                <Activity className="w-6 h-6 text-green-600" />
                <span className="absolute -top-1 -right-1 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
              </div>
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
              <p className="text-sm text-slate-500 mb-1">Completed</p>
              <p className="text-3xl font-bold text-blue-600">1</p>
            </div>
            <div className="bg-blue-50 rounded-2xl p-3">
              <TrendingUp className="w-6 h-6 text-blue-600" />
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
              <p className="text-sm text-slate-500 mb-1">Active ORs</p>
              <p className="text-3xl font-bold text-slate-900">4</p>
            </div>
            <div className="bg-slate-50 rounded-2xl p-3">
              <DoorOpen className="w-6 h-6 text-slate-700" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Operations Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white rounded-3xl border border-slate-100 overflow-hidden"
      >
        <div className="p-6 border-b border-slate-100">
          <h2 className="text-xl font-bold text-slate-900">Surgical Procedures</h2>
          <p className="text-sm text-slate-500 mt-1">Real-time tracking of operations</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  Operation ID
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  Procedure
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  OR Room
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  Lead Surgeon
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  Start Time
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  Duration
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  Progress
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {operations.map((operation, index) => (
                <motion.tr
                  key={operation.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.05 }}
                  className="hover:bg-slate-50 transition-colors duration-150"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm font-medium text-slate-900">{operation.id}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="bg-indigo-50 rounded-full p-2">
                        <Activity className="w-4 h-4 text-[#5D5FEF]" />
                      </div>
                      <span className="text-sm font-medium text-slate-900">{operation.procedureName}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <DoorOpen className="w-4 h-4 text-slate-400" />
                      <span className="text-sm font-semibold text-slate-700">{operation.operationRoom}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <Stethoscope className="w-4 h-4 text-slate-400" />
                      <span className="text-sm text-slate-700">{operation.leadSurgeon}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-slate-400" />
                      <span className="text-sm text-slate-700">{operation.startTime}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <Timer className="w-4 h-4 text-slate-400" />
                      <span className="text-sm text-slate-700">{operation.estimatedDuration}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${getStatusBadge(operation.status)}`}>
                      {operation.status === 'Live' && (
                        <span className="flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-green-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                        </span>
                      )}
                      {operation.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="w-full">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-slate-100 rounded-full h-2 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${operation.progress}%` }}
                            transition={{ duration: 1, delay: 0.8 + index * 0.1 }}
                            className={`h-full rounded-full ${
                              operation.status === 'Live' 
                                ? 'bg-green-500' 
                                : operation.status === 'Completed' 
                                ? 'bg-blue-500' 
                                : 'bg-amber-500'
                            }`}
                          />
                        </div>
                        <span className="text-xs font-medium text-slate-600 min-w-[3rem] text-right">
                          {operation.progress}%
                        </span>
                      </div>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
};

export default Operations;
