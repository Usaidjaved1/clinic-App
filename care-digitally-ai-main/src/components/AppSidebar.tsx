import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { motion } from 'framer-motion';
import {
  Heart, LayoutDashboard, Users, Calendar, FileText, Activity,
  Brain, LogOut, Settings, Stethoscope, UserPlus, ClipboardList, BarChart3
} from 'lucide-react';
import { UserRole } from '@/types/clinic';

interface NavItem {
  label: string;
  path: string;
  icon: React.ElementType;
  roles: UserRole[];
}

const navItems: NavItem[] = [
  { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, roles: ['admin', 'doctor', 'receptionist', 'patient'] },
  { label: 'Patients', path: '/patients', icon: Users, roles: ['admin', 'doctor', 'receptionist'] },
  { label: 'Appointments', path: '/appointments', icon: Calendar, roles: ['admin', 'doctor', 'receptionist', 'patient'] },
  { label: 'Prescriptions', path: '/prescriptions', icon: FileText, roles: ['admin', 'doctor', 'patient'] },
  { label: 'AI Diagnosis', path: '/ai-diagnosis', icon: Brain, roles: ['doctor'] },
  { label: 'Medical History', path: '/medical-history', icon: Activity, roles: ['doctor', 'patient'] },
  { label: 'Analytics', path: '/analytics', icon: BarChart3, roles: ['admin', 'doctor'] },
  { label: 'Doctors', path: '/doctors', icon: Stethoscope, roles: ['admin'] },
  { label: 'Staff', path: '/staff', icon: UserPlus, roles: ['admin'] },
];

const AppSidebar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const filteredNav = navItems.filter(item => user && item.roles.includes(user.role));

  return (
    <aside className="w-64 h-screen gradient-sidebar flex flex-col border-r border-sidebar-border sticky top-0">
      {/* Logo */}
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-glow">
          <Heart className="w-5 h-5 text-primary-foreground" />
        </div>
        <span className="text-xl font-display font-bold text-sidebar-primary-foreground">MediSync</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
        {filteredNav.map(item => {
          const isActive = location.pathname === item.path;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className="relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all group"
            >
              {isActive && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute inset-0 bg-sidebar-accent rounded-lg"
                  transition={{ type: 'spring', bounce: 0.15, duration: 0.4 }}
                />
              )}
              <item.icon className={`w-[18px] h-[18px] relative z-10 transition-colors ${isActive ? 'text-sidebar-primary' : 'text-sidebar-muted group-hover:text-sidebar-foreground'}`} />
              <span className={`relative z-10 transition-colors ${isActive ? 'text-sidebar-accent-foreground' : 'text-sidebar-muted group-hover:text-sidebar-foreground'}`}>
                {item.label}
              </span>
            </NavLink>
          );
        })}
      </nav>

      {/* User section */}
      <div className="p-4 border-t border-sidebar-border">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-9 h-9 rounded-full gradient-primary flex items-center justify-center text-primary-foreground text-sm font-semibold">
            {user?.name?.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-sidebar-foreground truncate">{user?.name}</p>
            <p className="text-xs text-sidebar-muted capitalize">{user?.role}</p>
          </div>
        </div>
        <button
          onClick={logout}
          className="flex items-center gap-2 w-full px-3 py-2 rounded-lg text-sm text-sidebar-muted hover:text-sidebar-foreground hover:bg-sidebar-accent transition-all"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </button>
      </div>
    </aside>
  );
};

export default AppSidebar;
