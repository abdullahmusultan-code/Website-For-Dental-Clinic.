import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { CheckCircle, ClipboardList, UserPlus, Calendar, ArrowRight } from 'lucide-react';
import { PHONE_NUMBER } from '../constants';

export default function NewPatients() {
  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="bg-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h1 className="text-4xl md:text-6xl font-extrabold text-blue-950 tracking-tight">
            Welcome New Patients
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We are excited to welcome you to our practice. Here is everything you need to know about your first visit.
          </p>
        </div>
      </section>

      {/* What to Expect */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-950">What to Expect on Your First Visit</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Your first visit is about getting to know you and your dental needs. We take the time to listen to your concerns and provide a thorough examination to create a personalized treatment plan.
            </p>
            <div className="space-y-6">
              {[
                { icon: UserPlus, title: 'Warm Welcome', desc: 'Our friendly staff will greet you and help you with any initial paperwork.' },
                { icon: ClipboardList, title: 'Comprehensive Exam', desc: 'A thorough checkup of your teeth, gums, and overall oral health.' },
                { icon: Calendar, title: 'Personalized Plan', desc: 'We’ll discuss our findings and create a treatment plan tailored to your goals.' }
              ].map((item) => (
                <div key={item.title} className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center shrink-0">
                    <item.icon size={24} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900">{item.title}</h4>
                    <p className="text-gray-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img
              src="https://picsum.photos/seed/new-patient/800/800"
              alt="Patient Consultation"
              className="rounded-[40px] shadow-2xl border-8 border-white"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Preparation Section */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-950">Preparing for Your Appointment</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              To make your first visit as smooth as possible, please keep the following in mind.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'What to Bring', items: ['Photo ID', 'Insurance Card', 'Previous dental records', 'List of medications'] },
              { title: 'Arrival Time', items: ['Please arrive 15 minutes early', 'Complete paperwork', 'Relax in our lobby'] },
              { title: 'Insurance Info', items: ['We accept most major plans', 'Call to verify coverage', 'Flexible payment options'] }
            ].map((section) => (
              <div key={section.title} className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 space-y-6">
                <h3 className="text-xl font-bold text-blue-900 border-b border-blue-50 pb-4">{section.title}</h3>
                <ul className="space-y-3">
                  {section.items.map((item) => (
                    <li key={item} className="flex items-center space-x-3 text-gray-700">
                      <CheckCircle className="text-blue-500 shrink-0" size={18} />
                      <span className="font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-blue-900 rounded-[40px] p-12 md:p-20 text-center text-white space-y-8 shadow-2xl">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">Ready to Join Our Practice?</h2>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
            We are currently accepting new patients and look forward to meeting you. Book your first appointment today.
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
