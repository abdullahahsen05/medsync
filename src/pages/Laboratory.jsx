import { motion } from 'framer-motion';
import { 
  FlaskConical, 
  User, 
  Calendar, 
  Clock,
  AlertCircle,
  CheckCircle2,
  TrendingUp,
  Activity
} from 'lucide-react';

const labOrders = [
  {
    id: 'LAB-2024-001',
    patientName: 'Sarah Johnson',
    testType: 'Complete Blood Count (CBC)',
    status: 'Completed',
    physician: 'Dr. Michael Chen',
    resultDate: '2026-01-20',
    result: 'Normal',
  },
  {
    id: 'LAB-2024-002',
    patientName: 'Robert Williams',
    testType: 'Lipid Profile',
    status: 'Critical',
    physician: 'Dr. Emily Rodriguez',
    resultDate: '2026-01-20',
    result: 'High Cholesterol',
  },
  {
    id: 'LAB-2024-003',
    patientName: 'Jennifer Martinez',
    testType: 'Glucose Fasting',
    status: 'Completed',
    physician: 'Dr. James Anderson',
    resultDate: '2026-01-19',
    result: 'Normal',
  },
  {
    id: 'LAB-2024-004',
    patientName: 'Michael Brown',
    testType: 'Thyroid Function Test (TFT)',
    status: 'Pending',
    physician: 'Dr. Lisa Thompson',
    resultDate: '2026-01-21',
    result: 'In Progress',
  },
  {
    id: 'LAB-2024-005',
    patientName: 'Emily Davis',
    testType: 'Liver Function Test (LFT)',
    status: 'Critical',
    physician: 'Dr. Michael Chen',
    resultDate: '2026-01-20',
    result: 'Elevated Enzymes',
  },
  {
    id: 'LAB-2024-006',
    patientName: 'David Wilson',
    testType: 'Hemoglobin A1C',
    status: 'Completed',
    physician: 'Dr. Sarah Lee',
    resultDate: '2026-01-19',
    result: 'Normal',
  },
  {
    id: 'LAB-2024-007',
    patientName: 'Amanda Taylor',
    testType: 'Urinalysis',
    status: 'Completed',
    physician: 'Dr. James Anderson',
    resultDate: '2026-01-20',
    result: 'Normal',
  },
  {
    id: 'LAB-2024-008',
    patientName: 'Christopher Moore',
    testType: 'D-Dimer Test',
    status: 'Pending',
    physician: 'Dr. Emily Rodriguez',
    resultDate: '2026-01-21',
    result: 'In Progress',
  },
  {
    id: 'LAB-2024-009',
    patientName: 'Jessica Garcia',
    testType: 'Kidney Function Test',
    status: 'Critical',
    physician: 'Dr. Lisa Thompson',
    resultDate: '2026-01-20',
    result: 'Low GFR',
  },
  {
    id: 'LAB-2024-010',
    patientName: 'Daniel Harris',
    testType: 'Vitamin D Test',
    status: 'Completed',
    physician: 'Dr. Sarah Lee',
    resultDate: '2026-01-19',
    result: 'Deficient',
  },
];

const Laboratory = () => {
  const getStatusBadge = (status) => {
    switch (status) {
      case 'Critical':
        return 'bg-red-100 text-red-700 border border-red-200';
      case 'Completed':
        return 'bg-green-100 text-green-700 border border-green-200';
      case 'Pending':
        return 'bg-amber-100 text-amber-700 border border-amber-200';
      default:
        return 'bg-slate-100 text-slate-700 border border-slate-200';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Critical':
        return <AlertCircle className="w-4 h-4" />;
      case 'Completed':
        return <CheckCircle2 className="w-4 h-4" />;
      case 'Pending':
        return <Clock className="w-4 h-4" />;
      default:
        return null;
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
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Laboratory</h1>
        <p className="text-slate-500">Manage and monitor lab test orders and results</p>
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
              <p className="text-sm text-slate-500 mb-1">Total Tests</p>
              <p className="text-3xl font-bold text-slate-900">10</p>
            </div>
            <div className="bg-indigo-50 rounded-2xl p-3">
              <FlaskConical className="w-6 h-6 text-[#5D5FEF]" />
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
              <p className="text-sm text-slate-500 mb-1">Completed</p>
              <p className="text-3xl font-bold text-green-600">5</p>
            </div>
            <div className="bg-green-50 rounded-2xl p-3">
              <CheckCircle2 className="w-6 h-6 text-green-600" />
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
              <p className="text-sm text-slate-500 mb-1">Critical</p>
              <p className="text-3xl font-bold text-red-600">3</p>
            </div>
            <div className="bg-red-50 rounded-2xl p-3">
              <AlertCircle className="w-6 h-6 text-red-600" />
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
              <p className="text-sm text-slate-500 mb-1">Pending</p>
              <p className="text-3xl font-bold text-amber-600">2</p>
            </div>
            <div className="bg-amber-50 rounded-2xl p-3">
              <Clock className="w-6 h-6 text-amber-600" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Lab Orders Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white rounded-3xl border border-slate-100 overflow-hidden"
      >
        <div className="p-6 border-b border-slate-100">
          <h2 className="text-xl font-bold text-slate-900">Recent Lab Orders</h2>
          <p className="text-sm text-slate-500 mt-1">Latest test results and pending orders</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  Order ID
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  Patient
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  Test Type
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  Physician
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  Result Date
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  Result
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {labOrders.map((order, index) => (
                <motion.tr
                  key={order.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.05 }}
                  className="hover:bg-slate-50 transition-colors duration-150"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm font-medium text-slate-900">{order.id}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div className="bg-indigo-50 rounded-full p-2">
                        <User className="w-4 h-4 text-[#5D5FEF]" />
                      </div>
                      <span className="text-sm font-medium text-slate-900">{order.patientName}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-slate-700">{order.testType}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm text-slate-700">{order.physician}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-slate-400" />
                      <span className="text-sm text-slate-700">{order.resultDate}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${getStatusBadge(order.status)}`}>
                      {getStatusIcon(order.status)}
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm font-medium text-slate-700">{order.result}</span>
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

export default Laboratory;
