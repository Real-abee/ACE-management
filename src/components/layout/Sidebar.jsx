import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, BookOpen, Calendar, DollarSign, MessageSquare, FileText, Menu, X } from 'lucide-react';

const navItems = [
  { path: '/', name: 'Dashboard', icon: LayoutDashboard },
  { path: '/students', name: 'Students', icon: Users },
  { path: '/pace-tracking', name: 'PACE Tracking', icon: BookOpen },
  { path: '/attendance', name: 'Attendance', icon: Calendar },
  { path: '/fees', name: 'Fees', icon: DollarSign },
  { path: '/communication', name: 'Communication', icon: MessageSquare },
  { path: '/reports', name: 'Reports', icon: FileText },
];

export const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <>
      {/* Mobile menu button */}
      <button onClick={toggleSidebar} className="md:hidden fixed top-4 left-4 z-50 bg-primary-600 text-white p-2 rounded-lg shadow-lg">
        <Menu className="w-5 h-5" />
      </button>

      {/* Overlay for mobile */}
      {isOpen && <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={toggleSidebar} />}

      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 h-full w-64 bg-white shadow-xl z-40 transform transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}>
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-xl font-bold text-primary-700">Sulazi Academy</h2>
          <button onClick={toggleSidebar} className="md:hidden text-gray-500"><X className="w-5 h-5" /></button>
        </div>
        
        <nav className="mt-6">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 mx-2 rounded-lg transition-colors ${isActive ? 'bg-primary-50 text-primary-700' : 'text-gray-600 hover:bg-gray-100'}`}
                onClick={() => setIsOpen(false)}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.name}</span>
              </Link>
            );
          })}
          <Link to="/" className="flex items-center gap-3 px-4 py-3 mx-2 rounded-lg text-gray-600 hover:bg-gray-100 mt-6">
  ← Back to Public Site
</Link>
        </nav>
      </aside>
    </>
  );
};