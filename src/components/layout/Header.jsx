import React from 'react';
import { Bell, User } from 'lucide-react';

export const Header = () => {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-30">
      <div className="flex justify-between items-center px-6 py-3 md:ml-64">
        <h1 className="text-xl font-semibold text-gray-800">Welcome back, James</h1>
        <div className="flex items-center gap-4">
          <Bell className="w-5 h-5 text-gray-500 cursor-pointer hover:text-primary-600" />
          <div className="flex items-center gap-2 cursor-pointer">
            <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center">
              <User className="w-4 h-4 text-primary-700" />
            </div>
            <span className="text-sm font-medium hidden sm:inline">Admin</span>
          </div>
        </div>
      </div>
    </header>
  );
};