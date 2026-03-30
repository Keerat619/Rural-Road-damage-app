import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-md sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <span className="text-3xl">🛣️</span>
              <span className="text-2xl font-bold text-[#1B5E20] dark:text-green-400">
                RoadWatch
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={`${
                isActive('/') 
                  ? 'text-[#1B5E20] dark:text-green-400 font-semibold' 
                  : 'text-gray-700 dark:text-gray-300 hover:text-[#1B5E20] dark:hover:text-green-400'
              } transition-colors`}
            >
              Home
            </Link>
            <Link
              to="/report"
              className={`${
                isActive('/report') 
                  ? 'text-[#1B5E20] dark:text-green-400 font-semibold' 
                  : 'text-gray-700 dark:text-gray-300 hover:text-[#1B5E20] dark:hover:text-green-400'
              } transition-colors`}
            >
              Report
            </Link>
            <Link
              to="/dashboard"
              className={`${
                isActive('/dashboard') 
                  ? 'text-[#1B5E20] dark:text-green-400 font-semibold' 
                  : 'text-gray-700 dark:text-gray-300 hover:text-[#1B5E20] dark:hover:text-green-400'
              } transition-colors`}
            >
              Track
            </Link>
            <a
              href="#about"
              className="text-gray-700 dark:text-gray-300 hover:text-[#1B5E20] dark:hover:text-green-400 transition-colors"
            >
              About
            </a>
            <div className="flex items-center space-x-3">
              <Link
                to="/admin"
                className="px-4 py-2 text-[#1B5E20] dark:text-green-400 border border-[#1B5E20] dark:border-green-400 rounded-lg hover:bg-[#1B5E20] hover:text-white dark:hover:bg-green-400 dark:hover:text-gray-900 transition-all"
              >
                Login
              </Link>
              <button className="px-4 py-2 bg-[#1B5E20] dark:bg-green-600 text-white rounded-lg hover:bg-[#155d1f] dark:hover:bg-green-700 transition-all shadow-md hover:shadow-lg">
                Register
              </button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 dark:text-gray-300 hover:text-[#1B5E20] dark:hover:text-green-400"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col space-y-3">
              <Link
                to="/"
                className={`${
                  isActive('/') 
                    ? 'text-[#1B5E20] dark:text-green-400 font-semibold' 
                    : 'text-gray-700 dark:text-gray-300'
                } px-2 py-2`}
                onClick={() => setIsOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/report"
                className={`${
                  isActive('/report') 
                    ? 'text-[#1B5E20] dark:text-green-400 font-semibold' 
                    : 'text-gray-700 dark:text-gray-300'
                } px-2 py-2`}
                onClick={() => setIsOpen(false)}
              >
                Report
              </Link>
              <Link
                to="/dashboard"
                className={`${
                  isActive('/dashboard') 
                    ? 'text-[#1B5E20] dark:text-green-400 font-semibold' 
                    : 'text-gray-700 dark:text-gray-300'
                } px-2 py-2`}
                onClick={() => setIsOpen(false)}
              >
                Track
              </Link>
              <a href="#about" className="text-gray-700 dark:text-gray-300 px-2 py-2">
                About
              </a>
              <div className="flex flex-col space-y-2 pt-2">
                <Link
                  to="/admin"
                  className="px-4 py-2 text-center text-[#1B5E20] dark:text-green-400 border border-[#1B5E20] dark:border-green-400 rounded-lg"
                  onClick={() => setIsOpen(false)}
                >
                  Login
                </Link>
                <button className="px-4 py-2 bg-[#1B5E20] dark:bg-green-600 text-white rounded-lg">
                  Register
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
