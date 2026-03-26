import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import BookingCalendar from '../components/BookingCalendar';
import { ADDRESS, PHONE_NUMBER, EMAIL, WORKING_HOURS } from '../constants';

export default function Contact() {
  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="bg-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h1 className="text-4xl md:text-6xl font-extrabold text-blue-950 tracking-tight">
            Contact Us & Online Booking
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Ready to schedule your visit? Use our real-time booking calendar below or reach out to us directly.
          </p>
        </div>
      </section>

      {/* Booking Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-12">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-blue-950">Get in Touch</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Whether you're a new patient or a returning one, we're always happy to hear from you. Our team is ready to assist you with scheduling, insurance, or any other inquiries.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Our Location</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">{ADDRESS}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Phone Number</h4>
                  <a href={`tel:${PHONE_NUMBER.replace(/\D/g, '')}`} className="text-blue-600 font-bold hover:underline">{PHONE_NUMBER}</a>
                </div>
              </div>

              <div className="space-y-4">
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Email Address</h4>
                  <a href={`mailto:${EMAIL}`} className="text-blue-600 font-bold hover:underline">{EMAIL}</a>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-8 rounded-3xl space-y-6 border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 flex items-center space-x-2">
                <Clock className="text-blue-600" />
                <span>Full Schedule</span>
              </h3>
              <ul className="space-y-3 text-sm">
                {WORKING_HOURS.map((item) => (
                  <li key={item.day} className="flex justify-between border-b border-gray-200 pb-2 last:border-0">
                    <span className="font-medium text-gray-700">{item.day}</span>
                    <span className={item.hours === 'Closed' ? 'text-red-500 font-bold' : 'text-gray-600'}>{item.hours}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Booking Calendar */}
          <div className="lg:col-span-2">
            <BookingCalendar />
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-[500px] rounded-[40px] overflow-hidden shadow-2xl border-8 border-white">
          <iframe
            title="Google Maps"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3023.123!2d-73.445!3d40.735!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89e9d5!2s17%20Conklin%20St%20%232%2C%20Farmingdale%2C%20NY%2011735!5e0!3m2!1sen!2sus!4v1234567890"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </section>
    </div>
  );
}

