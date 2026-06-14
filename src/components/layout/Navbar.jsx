import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-green-700">Sulazi Academy</Link>
        <div className="hidden md:flex gap-6">
          <Link to="/" className="hover:text-green-600">Home</Link>
          <Link to="/about" className="hover:text-green-600">About</Link>
          <Link to="/curriculum" className="hover:text-green-600">Curriculum</Link>
          <Link to="/contact" className="hover:text-green-600">Contact</Link>
          <Link to="/dashboard" className="bg-green-600 text-white px-4 py-2 rounded-full hover:bg-green-700">Dashboard →</Link>
        </div>
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>{isOpen ? <X /> : <Menu />}</button>
      </div>
      {isOpen && (
        <div className="md:hidden bg-white border-t p-4 flex flex-col gap-3">
          <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
          <Link to="/about" onClick={() => setIsOpen(false)}>About</Link>
          <Link to="/curriculum" onClick={() => setIsOpen(false)}>Curriculum</Link>
          <Link to="/contact" onClick={() => setIsOpen(false)}>Contact</Link>
          <Link to="/dashboard" onClick={() => setIsOpen(false)} className="bg-green-600 text-white px-3 py-2 rounded-full text-center">Dashboard</Link>
        </div>
      )}
    </nav>
  );
};