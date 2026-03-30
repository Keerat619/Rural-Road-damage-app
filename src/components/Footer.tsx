import { Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-3xl">🛣️</span>
              <span className="text-2xl font-bold text-green-400">RoadWatch</span>
            </div>
            <p className="text-gray-400 mb-4">
              Citizen-powered rural road monitoring and damage reporting system.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-green-400 transition-colors text-xl">
                📘
              </a>
              <a href="#" className="text-gray-400 hover:text-green-400 transition-colors text-xl">
                🐦
              </a>
              <a href="#" className="text-gray-400 hover:text-green-400 transition-colors text-xl">
                📷
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-green-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/report" className="text-gray-400 hover:text-green-400 transition-colors">
                  Report Damage
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="text-gray-400 hover:text-green-400 transition-colors">
                  Track Reports
                </Link>
              </li>
              <li>
                <a href="#about" className="text-gray-400 hover:text-green-400 transition-colors">
                  About Us
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                  FAQs
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2 text-gray-400">
                <Mail size={16} />
                <span>support@roadwatch.gov.in</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-400">
                <Phone size={16} />
                <span>1800-XXX-XXXX</span>
              </li>
              <li className="flex items-start space-x-2 text-gray-400">
                <MapPin size={16} className="mt-1" />
                <span>Ministry of Rural Development<br />Government of India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Government Logo Section */}
        <div className="mt-8 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-4 mb-4 md:mb-0">
              <div className="text-4xl">🇮🇳</div>
              <div>
                <p className="text-sm text-gray-400">An initiative by</p>
                <p className="font-semibold">Ministry of Rural Development</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm">
              © 2024 RoadWatch. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
