import { Phone, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PHONE_NUMBER } from '../constants';

export default function FloatingCTA() {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col space-y-4 md:hidden">
      <a
        href={`tel:${PHONE_NUMBER.replace(/\D/g, '')}`}
        className="bg-blue-600 text-white p-4 rounded-full shadow-2xl hover:bg-blue-700 transition-all transform hover:scale-110 active:scale-95"
        aria-label="Call Now"
      >
        <Phone size={24} />
      </a>
      <Link
        to="/contact"
        className="bg-blue-500 text-white p-4 rounded-full shadow-2xl hover:bg-blue-600 transition-all transform hover:scale-110 active:scale-95"
        aria-label="Book Appointment"
      >
        <Calendar size={24} />
      </Link>
    </div>
  );
}
