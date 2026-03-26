import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Phone, Calendar, CheckCircle } from 'lucide-react';
import { PHONE_NUMBER } from '../constants';

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden bg-gradient-to-br from-blue-50 via-white to-gray-50">
      {/* Background Shapes */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-600/5 rounded-l-[100px] -z-10 transform translate-x-1/4" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-400/10 rounded-full -z-10 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="space-y-8"
          >
            <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
              <CheckCircle size={14} />
              <span>Accepting New Patients</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-blue-950 leading-[1.1] tracking-tight">
              Trusted Family & <span className="text-blue-600">Cosmetic Dentist</span> in Farmingdale
            </h1>

            <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-xl">
              Providing gentle, high-quality dental care for over 20 years. We combine modern technology with a caring touch to give you the smile you deserve.
            </p>

            <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4 pt-4">
              <Link
                to="/contact"
                className="w-full sm:w-auto bg-blue-600 text-white px-8 py-4 rounded-full font-bold text-lg shadow-xl hover:bg-blue-700 hover:shadow-2xl transition-all transform hover:-translate-y-1 flex items-center justify-center space-x-2"
              >
                <Calendar size={20} />
                <span>Book Appointment</span>
              </Link>
              <a
                href={`tel:${PHONE_NUMBER.replace(/\D/g, '')}`}
                className="w-full sm:w-auto bg-white text-blue-900 border-2 border-blue-100 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all flex items-center justify-center space-x-2"
              >
                <Phone size={20} />
                <span>Call {PHONE_NUMBER}</span>
              </a>
            </div>

            <div className="flex items-center space-x-8 pt-8 border-t border-gray-100">
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-blue-900">20+</span>
                <span className="text-sm text-gray-500 font-medium">Years Experience</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-blue-900">5.0</span>
                <span className="text-sm text-gray-500 font-medium">Google Rating</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-blue-900">100%</span>
                <span className="text-sm text-gray-500 font-medium">Patient Comfort</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 rounded-[40px] overflow-hidden shadow-2xl border-8 border-white">
              <img
                src="https://picsum.photos/seed/dentist-office/800/1000"
                alt="Modern Dental Clinic"
                className="w-full h-auto object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative Elements */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-blue-600 rounded-full -z-10 opacity-20 blur-xl" />
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-blue-400 rounded-full -z-10 opacity-10 blur-2xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
