import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaCar, FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="bg-stone-800 text-stone-100 shadow-md">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center py-3">
          <Link to="/" className="flex items-center space-x-2">
            <FaCar className="text-stone-100 text-xl" />
            <span className="font-bold text-lg">CARVIEW</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <Link 
              to="/" 
              className={`py-2 px-3 rounded-sm transition-colors ${
                location.pathname === '/' 
                  ? 'bg-stone-700 text-stone-100' 
                  : 'text-stone-300 hover:text-stone-100 hover:bg-stone-700/50'
              }`}
            >
              Home
            </Link>
            <Link 
              to="/gallery" 
              className={`py-2 px-3 rounded-sm transition-colors ${
                location.pathname === '/gallery' 
                  ? 'bg-stone-700 text-stone-100' 
                  : 'text-stone-300 hover:text-stone-100 hover:bg-stone-700/50'
              }`}
            >
              Gallery
            </Link>
            <Link 
              to="/car" 
              className={`py-2 px-3 rounded-sm transition-colors ${
                location.pathname === '/car' 
                  ? 'bg-stone-700 text-stone-100' 
                  : 'text-stone-300 hover:text-stone-100 hover:bg-stone-700/50'
              }`}
            >
              360° View
            </Link>
            <Link 
              to="/about" 
              className={`py-2 px-3 rounded-sm transition-colors ${
                location.pathname === '/about' 
                  ? 'bg-stone-700 text-stone-100' 
                  : 'text-stone-300 hover:text-stone-100 hover:bg-stone-700/50'
              }`}
            >
              About
            </Link>
          </div>

          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-stone-100 focus:outline-none focus:ring-2 focus:ring-stone-500 p-2 rounded-sm"
            >
              {isOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-stone-700 mt-2 py-3 rounded-sm">
            <div className="flex flex-col space-y-2 px-4">
              <Link 
                to="/" 
                onClick={() => setIsOpen(false)}
                className={`py-2 px-3 rounded-sm transition-colors ${
                  location.pathname === '/' 
                    ? 'bg-stone-600 text-stone-100' 
                    : 'text-stone-300 hover:text-stone-100 hover:bg-stone-600'
                }`}
              >
                Home
              </Link>
              <Link 
                to="/gallery" 
                onClick={() => setIsOpen(false)}
                className={`py-2 px-3 rounded-sm transition-colors ${
                  location.pathname === '/gallery' 
                    ? 'bg-stone-600 text-stone-100' 
                    : 'text-stone-300 hover:text-stone-100 hover:bg-stone-600'
                }`}
              >
                Gallery
              </Link>
              <Link 
                to="/car" 
                onClick={() => setIsOpen(false)}
                className={`py-2 px-3 rounded-sm transition-colors ${
                  location.pathname === '/car' 
                    ? 'bg-stone-600 text-stone-100' 
                    : 'text-stone-300 hover:text-stone-100 hover:bg-stone-600'
                }`}
              >
                360° View
              </Link>
              <Link 
                to="/about" 
                onClick={() => setIsOpen(false)}
                className={`py-2 px-3 rounded-sm transition-colors ${
                  location.pathname === '/about' 
                    ? 'bg-stone-600 text-stone-100' 
                    : 'text-stone-300 hover:text-stone-100 hover:bg-stone-600'
                }`}
              >
                About
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;