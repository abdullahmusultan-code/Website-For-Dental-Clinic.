import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter } from 'lucide-react';
import { CLINIC_NAME, PHONE_NUMBER, ADDRESS, EMAIL, WORKING_HOURS } from '../constants';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Clinic Info */}
          <div className="space-y-6">
            <Link to="/" className="flex flex-col">
              <span className="text-xl font-bold text-white tracking-tight">
                {CLINIC_NAME}
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-blue-400 font-semibold">
                General & Cosmetic Dentistry
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-gray-400">
              Providing gentle, high-quality dental care for over 20 years in Farmingdale, NY. Our mission is to help you achieve a healthy, beautiful smile in a comfortable environment.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-blue-400 transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-blue-400 transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-blue-400 transition-colors"><Twitter size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-6">Quick Links</h3>
            <ul className="space-y-4 text-sm">
              <li><Link to="/about" className="hover:text-blue-400 transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-blue-400 transition-colors">Our Services</Link></li>
              <li><Link to="/new-patients" className="hover:text-blue-400 transition-colors">New Patients</Link></li>
              <li><Link to="/reviews" className="hover:text-blue-400 transition-colors">Reviews</Link></li>
              <li><Link to="/contact" className="hover:text-blue-400 transition-colors">Book Appointment</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold mb-6">Contact Us</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-blue-400 mt-0.5 shrink-0" />
                <span>{ADDRESS}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-blue-400 shrink-0" />
                <a href={`tel:${PHONE_NUMBER.replace(/\D/g, '')}`} className="hover:text-blue-400 transition-colors">{PHONE_NUMBER}</a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-blue-400 shrink-0" />
                <a href={`mailto:${EMAIL}`} className="hover:text-blue-400 transition-colors">{EMAIL}</a>
              </li>
            </ul>
          </div>

          {/* Working Hours */}
          <div>
            <h3 className="text-white font-bold mb-6">Working Hours</h3>
            <ul className="space-y-3 text-sm">
              {WORKING_HOURS.map((item) => (
                <li key={item.day} className="flex justify-between">
                  <span className="text-gray-400">{item.day}</span>
                  <span className={item.hours === 'Closed' ? 'text-red-400' : 'text-gray-200'}>{item.hours}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 space-y-4 md:space-y-0">
          <p>© {new Date().getFullYear()} {CLINIC_NAME}. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-gray-300">Privacy Policy</a>
            <a href="#" className="hover:text-gray-300">Terms of Service</a>
            <a href="#" className="hover:text-gray-300">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
