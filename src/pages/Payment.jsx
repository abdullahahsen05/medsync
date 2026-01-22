import { motion } from 'framer-motion';
import { 
  CreditCard, 
  DollarSign,
  Clock,
  CheckCircle2,
  AlertCircle,
  FileText,
  User,
  TrendingUp,
  Calendar
} from 'lucide-react';

const payments = [
  {
    id: 'INV-2024-001',
    patientName: 'Sarah Johnson',
    serviceType: 'Surgical Procedure',
    amount: 4500,
    status: 'Paid',
    date: '2026-01-20',
    paymentMethod: 'Credit Card',
  },
  {
    id: 'INV-2024-002',
    patientName: 'Robert Williams',
    serviceType: 'Lab Tests',
    amount: 350,
    status: 'Insurance Pending',
    date: '2026-01-20',
    paymentMethod: 'Insurance',
  },
  {
    id: 'INV-2024-003',
    patientName: 'Jennifer Martinez',
    serviceType: 'Consultation',
    amount: 150,
    status: 'Paid',
    date: '2026-01-19',
    paymentMethod: 'Cash',
  },
  {
    id: 'INV-2024-004',
    patientName: 'Michael Brown',
    serviceType: 'Radiology Scan',
    amount: 800,
    status: 'Unpaid',
    date: '2026-01-19',
    paymentMethod: 'Pending',
  },
  {
    id: 'INV-2024-005',
    patientName: 'Emily Davis',
    serviceType: 'Emergency Care',
    amount: 2200,
    status: 'Insurance Pending',
    date: '2026-01-18',
    paymentMethod: 'Insurance',
  },
  {
    id: 'INV-2024-006',
    patientName: 'David Wilson',
    serviceType: 'Physical Therapy',
    amount: 120,
    status: 'Paid',
    date: '2026-01-18',
    paymentMethod: 'Debit Card',
  },
  {
    id: 'INV-2024-007',
    patientName: 'Amanda Taylor',
    serviceType: 'Medication',
    amount: 75,
    status: 'Paid',
    date: '2026-01-17',
    paymentMethod: 'Credit Card',
  },
  {
    id: 'INV-2024-008',
    patientName: 'Christopher Moore',
    serviceType: 'Dental Procedure',
    amount: 650,
    status: 'Unpaid',
    date: '2026-01-17',
    paymentMethod: 'Pending',
  },
];

const Payment = () => {
  const getStatusBadge = (status) => {
    switch (status) {
      case 'Paid':
        return 'bg-green-100 text-green-700 border border-green-200';
      case 'Unpaid':
        return 'bg-red-100 text-red-700 border border-red-200';
      case 'Insurance Pending':
        return 'bg-amber-100 text-amber-700 border border-amber-200';
      default:
        return 'bg-slate-100 text-slate-700 border border-slate-200';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Paid':
        return <CheckCircle2 className="w-4 h-4" />;
      case 'Unpaid':
        return <AlertCircle className="w-4 h-4" />;
      case 'Insurance Pending':
        return <Clock className="w-4 h-4" />;
      default:
        return null;
    }
  };

  const totalRevenue = payments
    .filter(p => p.status === 'Paid')
    .reduce((sum, p) => sum + p.amount, 0);
  
  const outstandingBalance = payments
    .filter(p => p.status === 'Unpaid')
    .reduce((sum, p) => sum + p.amount, 0);

  const insurancePending = payments
    .filter(p => p.status === 'Insurance Pending')
    .reduce((sum, p) => sum + p.amount, 0);

  const paidCount = payments.filter(p => p.status === 'Paid').length;

  return (
    <div className="p-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Payments</h1>
        <p className="text-slate-500">Track billing, invoices, and financial transactions</p>
      </motion.div>

      {/* Financial Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-[#5D5FEF] to-[#925FE2] rounded-3xl p-6 text-white"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/80 text-sm mb-1">Total Revenue</p>
              <p className="text-3xl font-bold">${totalRevenue.toLocaleString()}</p>
            </div>
            <div className="bg-white/20 rounded-2xl p-3">
              <DollarSign className="w-6 h-6 text-white" />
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
              <p className="text-sm text-slate-500 mb-1">Outstanding</p>
              <p className="text-3xl font-bold text-red-600">${outstandingBalance.toLocaleString()}</p>
            </div>
            <div className="bg-red-50 rounded-2xl p-3">
              <AlertCircle className="w-6 h-6 text-red-600" />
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
              <p className="text-sm text-slate-500 mb-1">Insurance Pending</p>
              <p className="text-3xl font-bold text-amber-600">${insurancePending.toLocaleString()}</p>
            </div>
            <div className="bg-amber-50 rounded-2xl p-3">
              <Clock className="w-6 h-6 text-amber-600" />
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
              <p className="text-sm text-slate-500 mb-1">Paid Invoices</p>
              <p className="text-3xl font-bold text-green-600">{paidCount}</p>
            </div>
            <div className="bg-green-50 rounded-2xl p-3">
              <CheckCircle2 className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Payments Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white rounded-3xl border border-slate-100 overflow-hidden"
      >
        <div className="p-6 border-b border-slate-100">
          <h2 className="text-xl font-bold text-slate-900">Recent Transactions</h2>
          <p className="text-sm text-slate-500 mt-1">Latest billing activity and invoice statuses</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  Invoice ID
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  Patient
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  Service Type
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  Payment Method
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {payments.map((payment, index) => (
                <motion.tr
                  key={payment.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.05 }}
                  className="hover:bg-slate-50 transition-colors duration-150"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-slate-400" />
                      <span className="text-sm font-medium text-slate-900">{payment.id}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div className="bg-indigo-50 rounded-full p-2">
                        <User className="w-4 h-4 text-[#5D5FEF]" />
                      </div>
                      <span className="text-sm font-medium text-slate-900">{payment.patientName}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-slate-700">{payment.serviceType}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-1">
                      <DollarSign className="w-4 h-4 text-slate-400" />
                      <span className="text-sm font-bold text-slate-900">{payment.amount.toLocaleString()}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <CreditCard className="w-4 h-4 text-slate-400" />
                      <span className="text-sm text-slate-700">{payment.paymentMethod}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-slate-400" />
                      <span className="text-sm text-slate-700">{payment.date}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${getStatusBadge(payment.status)}`}>
                      {getStatusIcon(payment.status)}
                      {payment.status}
                    </span>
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

export default Payment;
