import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { CheckCircle, ArrowRight, Star, Users, ShieldCheck, Sparkles, Stethoscope } from 'lucide-react';
import Hero from '../components/Hero';
import { SERVICES, TESTIMONIALS, PHONE_NUMBER, ADDRESS } from '../constants';

const ICON_MAP: Record<string, any> = {
  Users: Users,
  Stethoscope: Stethoscope,
  Sparkles: Sparkles,
  ShieldCheck: ShieldCheck,
};

export default function Home() {
  return (
    <div className="space-y-24 pb-24">
      <Hero />

      {/* Intro Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-950 leading-tight">
              A Comfortable Experience for the Whole Family
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              At the office of Mike M. Kalogiannis, DMD, we believe that dental care should be as stress-free as possible. Our Farmingdale clinic is designed to make you feel at home from the moment you walk through our doors.
            </p>
            <ul className="space-y-4">
              {[
                'Personalized treatment plans',
                'State-of-the-art dental technology',
                'Friendly and compassionate staff',
                'Focus on long-term oral health'
              ].map((item) => (
                <li key={item} className="flex items-center space-x-3 text-gray-700 font-medium">
                  <CheckCircle className="text-blue-600 shrink-0" size={20} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-4">
              <Link
                to="/about"
                className="inline-flex items-center space-x-2 text-blue-600 font-bold hover:text-blue-700 group"
              >
                <span>Learn more about our practice</span>
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://picsum.photos/seed/dentist-patient/800/600"
              alt="Happy Patient"
              className="rounded-3xl shadow-2xl"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-xl border border-blue-50 max-w-[240px] hidden md:block">
              <div className="flex items-center space-x-1 text-yellow-400 mb-2">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-sm font-bold text-gray-900 italic">"The best dental experience I've ever had!"</p>
              <p className="text-xs text-gray-500 mt-2">— Patient Review</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-950">Comprehensive Dental Services</h2>
            <p className="text-lg text-gray-600">
              From routine cleanings to advanced cosmetic procedures, we offer everything you need for a healthy, beautiful smile.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service) => {
              const Icon = ICON_MAP[service.icon];
              return (
                <motion.div
                  key={service.id}
                  whileHover={{ y: -10 }}
                  className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-gray-100 group"
                >
                  <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <Icon size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <Link
                    to="/services"
                    className="text-blue-600 font-bold text-sm flex items-center space-x-1 hover:underline"
                  >
                    <span>Learn more</span>
                    <ArrowRight size={14} />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-blue-900 rounded-[40px] overflow-hidden shadow-2xl relative">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-800/50 -skew-x-12 transform translate-x-1/2" />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 p-12 md:p-20 items-center">
            <div className="space-y-8">
              <h2 className="text-3xl md:text-4xl font-bold text-white">Why Patients Choose Us</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {[
                  { title: '20+ Years Experience', desc: 'Decades of clinical excellence and patient care.' },
                  { title: 'Friendly & Caring Staff', desc: 'A team that treats you like family.' },
                  { title: 'Modern Equipment', desc: 'Advanced technology for better results.' },
                  { title: 'Comfortable Environment', desc: 'Designed for your relaxation and peace of mind.' }
                ].map((item) => (
                  <div key={item.title} className="space-y-2">
                    <h4 className="text-blue-300 font-bold">{item.title}</h4>
                    <p className="text-blue-100/70 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
              <div className="pt-4">
                <Link
                  to="/contact"
                  className="inline-block bg-white text-blue-900 px-8 py-4 rounded-full font-bold hover:bg-blue-50 transition-all shadow-lg"
                >
                  Book Your Visit
                </Link>
              </div>
            </div>
            <div className="hidden lg:block">
              <img
                src="https://picsum.photos/seed/dentist-tech/600/600"
                alt="Modern Dental Tech"
                className="rounded-3xl shadow-2xl border-4 border-blue-800/50"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-950">What Our Patients Say</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We are proud to serve the Farmingdale community. Read what our patients have to say about their experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial) => (
            <div key={testimonial.id} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-4 flex flex-col">
              <div className="flex items-center space-x-1 text-yellow-400">
                {[...Array(testimonial.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-gray-700 italic flex-grow">"{testimonial.text}"</p>
              <div className="pt-4 border-t border-gray-50">
                <p className="font-bold text-gray-900">{testimonial.name}</p>
                <p className="text-xs text-gray-500">{testimonial.date}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link to="/reviews" className="text-blue-600 font-bold hover:underline">View all reviews</Link>
        </div>
      </section>

      {/* Map Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
          <div className="lg:col-span-1 space-y-6">
            <h2 className="text-3xl font-bold text-blue-950">Visit Our Office</h2>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center shrink-0">
                  <Sparkles size={20} />
                </div>
                <div>
                  <p className="font-bold text-gray-900">Address</p>
                  <p className="text-gray-600 text-sm">{ADDRESS}</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center shrink-0">
                  <Star size={20} />
                </div>
                <div>
                  <p className="font-bold text-gray-900">Phone</p>
                  <p className="text-gray-600 text-sm">{PHONE_NUMBER}</p>
                </div>
              </div>
            </div>
            <div className="pt-4">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-full font-bold hover:bg-blue-700 transition-all shadow-md"
              >
                Get Directions
              </a>
            </div>
          </div>
          <div className="lg:col-span-2 h-[400px] rounded-3xl overflow-hidden shadow-xl border border-gray-100">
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
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-[40px] p-12 md:p-20 text-center text-white space-y-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-10 left-10 w-40 h-40 border-4 border-white rounded-full" />
            <div className="absolute bottom-10 right-10 w-60 h-60 border-4 border-white rounded-full" />
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">Ready for a Brighter Smile?</h2>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Join our family of happy patients in Farmingdale. We are currently accepting new patients of all ages.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 pt-4">
            <Link
              to="/contact"
              className="w-full sm:w-auto bg-white text-blue-900 px-10 py-4 rounded-full font-bold text-lg shadow-xl hover:bg-blue-50 transition-all transform hover:scale-105"
            >
              Book Appointment
            </Link>
            <a
              href={`tel:${PHONE_NUMBER.replace(/\D/g, '')}`}
              className="w-full sm:w-auto bg-blue-500 text-white border-2 border-blue-400/30 px-10 py-4 rounded-full font-bold text-lg hover:bg-blue-400 transition-all"
            >
              Call Us Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
