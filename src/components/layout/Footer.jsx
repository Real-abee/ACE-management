import React from 'react';

export const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-16 py-8 text-center text-sm">
      <p>© {new Date().getFullYear()} Sulazi Academy. All rights reserved.</p>
      <p className="mt-1 text-gray-400">Durumi, Area 1, Abuja, Nigeria</p>
    </footer>
  );
};