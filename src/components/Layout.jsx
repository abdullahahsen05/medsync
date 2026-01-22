import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  FlaskConical, 
  Activity,
  Building2,
  CreditCard,
  Stethoscope,
  Settings,
  LogOut
} from 'lucide-react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';

const navigationLinks = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { name: 'Appointment', path: '/appointments', icon: Calendar },
  { name: 'Doctor', path: '/doctors', icon: Stethoscope },
  { name: 'Patient', path: '/patients', icon: Users },
  { name: 'Laboratory', path: '/labs', icon: FlaskConical },
  { name: 'Operation', path: '/operation', icon: Activity },
  { name: 'Departments', path: '/departments', icon: Building2 },
  { name: 'Payment', path: '/payment', icon: CreditCard },
];

const bottomLinks = [
  { name: 'Settings', path: '/settings', icon: Settings },
  { name: 'Logout', path: '/logout', icon: LogOut },
];

const Layout = () => {
  const location = useLocation();

  return (
    <div className="flex flex-row h-screen w-screen overflow-hidden">
      {/* Sidebar - MedSync Design */}
      <aside className="w-64 h-full bg-white border-r border-slate-100 flex flex-col">
        {/* Header & Brand */}
        <div className="p-6 mb-4">
          <div className="flex items-center gap-3">
            <div className="bg-slate-100 rounded-full p-2 flex items-center justify-center">
              <Activity className="size-8 text-slate-900" strokeWidth={2.5} />
            </div>
            <h1 className="text-2xl font-bold text-slate-900">
              MedSync
            </h1>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-4 flex flex-col justify-evenly py-4">
          {navigationLinks.map((link) => {
            const Icon = link.icon;
            const isActive = location.pathname === link.path;
            
            return (
              <NavLink
                key={link.path}
                to={link.path}
                className={`
                  flex items-center gap-4 px-4 py-2.5 rounded-2xl
                  transition-colors duration-200
                  ${isActive 
                    ? 'bg-[#5D5FEF] text-white shadow-md' 
                    : 'text-slate-500 hover:bg-slate-50'
                  }
                `}
              >
                <Icon 
                  size={20} 
                  strokeWidth={2}
                />
                <span className="font-medium">
                  {link.name}
                </span>
              </NavLink>
            );
          })}
        </nav>

        {/* Sidebar Footer - Settings & Logout */}
        <div className="mt-auto p-4 border-t border-slate-50 space-y-5 pt-6">
          {bottomLinks.map((link) => {
            const Icon = link.icon;
            const isActive = location.pathname === link.path;
            
            return (
              <NavLink
                key={link.path}
                to={link.path}
                className={`
                  flex items-center gap-4 px-4 py-2.5 rounded-2xl
                  transition-colors duration-200
                  ${isActive 
                    ? 'bg-[#5D5FEF] text-white shadow-md' 
                    : 'text-slate-500 hover:bg-slate-50'
                  }
                `}
              >
                <Icon 
                  size={20} 
                  strokeWidth={2}
                />
                <span className="font-medium">
                  {link.name}
                </span>
              </NavLink>
            );
          })}
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 h-full overflow-y-auto bg-[#F8FAFC]">
        <Outlet />
      </div>
    </div>
  );
};

export default Layout;
