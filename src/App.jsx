import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Patients from './pages/PatientProfile';
import Doctors from './pages/Doctors';
import Appointments from './pages/Appointments';
import Laboratory from './pages/Laboratory';
import Operation from './pages/Operation';
import Departments from './pages/Departments';
import Payment from './pages/Payment';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="patients" element={<Patients />} />
          <Route path="doctors" element={<Doctors />} />
          <Route path="appointments" element={<Appointments />} />
          <Route path="labs" element={<Laboratory />} />
          <Route path="operation" element={<Operation />} />
          <Route path="departments" element={<Departments />} />
          <Route path="payment" element={<Payment />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;