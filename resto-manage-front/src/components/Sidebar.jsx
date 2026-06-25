import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Utensils, ClipboardList, LogOut } from 'lucide-react';

export default function Sidebar() {
  // 🚀 Hna m7ina l-line dyal Categories, khlina ghir l-links s7a7 basic
  const menuItems = [
    { icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: '/' },
    { icon: <Utensils size={20} />, label: 'Menu', path: '/menu' },
    { icon: <ClipboardList size={20} />, label: 'Orders / POS', path: '/orders' },
  ];

  // 🚀 Fonction dyal logout b localStorage
  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  };

  return (
    <div className="w-64 min-w-[256px] h-screen bg-[#1f1f1f] border-r border-neutral-800 flex flex-col justify-between flex-shrink-0 p-4">
      <div>
        {/* Logo */}
        <div className="flex items-center gap-3 px-2 py-4 mb-6">
          <div className="bg-brand-accent p-2 rounded-xl text-white font-bold text-xl">
            RM
          </div>
          <span className="text-xl font-bold tracking-wider text-white">RestoManage</span>
        </div>

        {/* Links */}
        <nav className="space-y-2">
          {menuItems.map((item, index) => (
            <NavLink
              key={index}
              to={item.path}
              className={({ isActive }) =>
                `w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 font-medium ${
                  isActive
                    ? 'bg-brand-accent text-white shadow-lg shadow-orange-600/20'
                    : 'text-brand-muted hover:bg-zinc-800/50 hover:text-white'
                }`
              }
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Logout - M'update b onClick w handleLogout */}
      <button 
        onClick={handleLogout}
        className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-colors font-medium mt-auto"
      >
        <LogOut size={20} />
        <span>Logout</span>
      </button>
    </div>
  );
}