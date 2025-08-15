import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail, Phone } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-green-700 text-white">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div>
            <h3 className="text-lg font-semibold mb-4">Agri Monitoring</h3>
            <p className="text-gray-200">
              Empowering farmers with digital solutions for better farming and market access.
            </p>
            <div className="mt-4 flex space-x-4">
              <a href="#" className="text-white hover:text-gray-200">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-white hover:text-gray-200">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-white hover:text-gray-200">
                <Instagram size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-200 hover:text-white">Home</Link>
              </li>
              <li>
                <Link to="/market" className="text-gray-200 hover:text-white">Market</Link>
              </li>
              <li>
                <Link to="/learning-hub" className="text-gray-200 hover:text-white">Learning Hub</Link>
              </li>
              <li>
                <Link to="/weather" className="text-gray-200 hover:text-white">Weather</Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-200 hover:text-white">Government Schemes</a>
              </li>
              <li>
                <a href="#" className="text-gray-200 hover:text-white">Farming Tips</a>
              </li>
              <li>
                <a href="#" className="text-gray-200 hover:text-white">Pest Control</a>
              </li>
              <li>
                <a href="#" className="text-gray-200 hover:text-white">Crop Calendar</a>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-2">
              <li className="flex items-center">
                <Mail size={16} className="mr-2" />
                <a href="mailto:info@agrimonitoring.com" className="text-gray-200 hover:text-white">
                  info@agrimonitoring.com
                </a>
              </li>
              <li className="flex items-center">
                <Phone size={16} className="mr-2" />
                <a href="tel:+919876543210" className="text-gray-200 hover:text-white">
                  +91 98765 43210
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-8 border-t border-green-600 pt-6 text-center">
          <p>&copy; 2025 Agri Monitoring. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}