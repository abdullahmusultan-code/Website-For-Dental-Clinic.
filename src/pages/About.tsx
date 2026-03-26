import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { CheckCircle, Award, GraduationCap, Heart, Calendar } from 'lucide-react';
import { CLINIC_NAME, PHONE_NUMBER } from '../constants';

export default function About() {
  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="bg-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h1 className="text-4xl md:text-6xl font-extrabold text-blue-950 tracking-tight">
            About Our Practice
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Providing gentle, high-quality dental care for over 20 years in the Farmingdale community.
          </p>
        </div>
      </section>

      {/* Doctor Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="rounded-[40px] overflow-hidden shadow-2xl border-8 border-white">
              <img
                src="https://picsum.photos/seed/dentist-portrait/800/1000"
                alt="Dr. Mike M. Kalogiannis"
                className="w-full h-auto object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 bg-blue-600 text-white p-8 rounded-3xl shadow-xl hidden md:block max-w-[280px]">
              <div className="flex items-center space-x-3 mb-4">
                <Award size={32} />
                <span className="text-xl font-bold">20+ Years</span>
              </div>
              <p className="text-sm text-blue-100 leading-relaxed">
                Dedicated to providing the highest standard of dental care to our patients.
              </p>
            </div>
          </div>
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-blue-950">Meet Dr. Mike Kalogiannis, DMD</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Dr. Mike Kalogiannis is a highly experienced dentist dedicated to providing personalized and compassionate care to his patients. With over 20 years of experience in general and cosmetic dentistry, he has built a reputation for excellence in the Farmingdale area.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center shrink-0">
                  <GraduationCap size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-gray-900">Education</h4>
                  <p className="text-gray-600">Dr. Kalogiannis graduated from the prestigious <strong>Tufts School of Dental Medicine</strong>, where he received comprehensive training in all aspects of modern dentistry.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center shrink-0">
                  <Heart size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-gray-900">Our Philosophy</h4>
                  <p className="text-gray-600">We believe in a patient-centered approach. Our goal is to provide a comfortable, stress-free environment where every patient receives personalized care tailored to their unique needs.</p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <Link
                to="/contact"
                className="inline-flex items-center space-x-2 bg-blue-600 text-white px-8 py-4 rounded-full font-bold text-lg shadow-xl hover:bg-blue-700 transition-all"
              >
                <Calendar size={20} />
                <span>Book a Consultation</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-950">Our Core Values</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              These principles guide everything we do at our practice.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Patient Comfort', desc: 'We go above and beyond to ensure our patients feel relaxed and at ease during every visit.' },
              { title: 'Personalized Care', desc: 'No two smiles are the same. We create customized treatment plans for every patient.' },
              { title: 'Long-Term Health', desc: 'We focus on preventive care to help you maintain a healthy smile for a lifetime.' }
            ].map((value) => (
              <div key={value.title} className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 space-y-4">
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-4">
                  <CheckCircle size={24} />
                </div>
                <h3 className="text-xl font-bold text-gray-900">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-blue-900 rounded-[40px] p-12 md:p-20 text-center text-white space-y-8 shadow-2xl">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">Experience the Difference</h2>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
            Join our family of happy patients in Farmingdale. We look forward to meeting you and helping you achieve your dental goals.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 pt-4">
            <Link
              to="/contact"
              className="w-full sm:w-auto bg-white text-blue-900 px-10 py-4 rounded-full font-bold text-lg shadow-xl hover:bg-blue-50 transition-all"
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
