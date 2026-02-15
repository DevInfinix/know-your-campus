import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from "@heroui/react";
import { LayoutDashboard, Map as MapIcon, Users, Calendar, Settings, LogOut } from 'lucide-react';
import useStore from '../../store/useStore';
import { auth } from '../../lib/firebase';

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isSidebarOpen } = useStore();

  const items = [
    { label: 'Dashboard', icon: LayoutDashboard, href: '/' },
    { label: 'Maps', icon: MapIcon, href: '/admin/maps' },
    { label: 'Committees', icon: Users, href: '/admin/committees' },
    { label: 'Events', icon: Calendar, href: '/admin/events' },
    { label: 'Settings', icon: Settings, href: '/admin/settings' },
  ];

  if (!isSidebarOpen) return null;

  return (
    <aside className="w-64 bg-surface border-r border-white/10 flex flex-col h-full shrink-0">
      <div className="p-6">
        <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          KYC Admin
        </h1>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        {items.map((item) => {
          const isActive = location.pathname === item.href || (item.href !== '/' && location.pathname.startsWith(item.href));
          return (
            <button
              key={item.href}
              onClick={() => navigate(item.href)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive 
                  ? 'bg-primary/10 text-primary font-medium shadow-[0_0_15px_rgba(6,182,212,0.15)]' 
                  : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/10">
        <Button 
          variant="light" 
          color="danger" 
          className="w-full justify-start gap-3"
          onPress={() => auth.signOut()}
        >
          <LogOut size={20} />
          Logout
        </Button>
      </div>
    </aside>
  );
};

export default Sidebar;
