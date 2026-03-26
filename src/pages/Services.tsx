import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { CheckCircle, Users, Stethoscope, Sparkles, ShieldCheck, ArrowRight, Calendar, Phone } from 'lucide-react';
import { SERVICES, PHONE_NUMBER } from '../constants';

const ICON_MAP: Record<string, any> = {
  Users: Users,
  Stethoscope: Stethoscope,
  Sparkles: Sparkles,
  ShieldCheck: ShieldCheck,
};

export default function Services() {
  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="bg-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h1 className="text-4xl md:text-6xl font-extrabold text-blue-950 tracking-tight">
            Our Dental Services
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From routine checkups to advanced cosmetic procedures, we provide comprehensive care for your entire family.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-20">
          {SERVICES.map((service, index) => {
            const Icon = ICON_MAP[service.icon];
            return (
              <div
                key={service.id}
                className={index % 2 === 0 ? "flex flex-col lg:flex-row gap-12 items-center" : "flex flex-col lg:flex-row-reverse gap-12 items-center"}
              >
                <div className="lg:w-1/2 space-y-8">
                  <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center">
                    <Icon size={32} />
                  </div>
                  <div className="space-y-4">
                    <h2 className="text-3xl md:text-4xl font-bold text-blue-950">{service.title}</h2>
                    <p className="text-lg text-gray-600 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-lg font-bold text-gray-900">Benefits:</h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {service.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-center space-x-3 text-gray-700 font-medium">
                          <CheckCircle className="text-blue-600 shrink-0" size={18} />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-4">
                    <Link
                      to="/contact"
                      className="inline-flex items-center space-x-2 bg-blue-600 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-blue-700 transition-all"
                    >
                      <span>Book this service</span>
                      <ArrowRight size={18} />
                    </Link>
                  </div>
                </div>
                <div className="lg:w-1/2">
                  <img
                    src={`https://picsum.photos/seed/${service.id}/800/600`}
                    alt={service.title}
                    className="rounded-[40px] shadow-2xl border-4 border-white"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Insurance Section */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white p-12 md:p-20 rounded-[40px] shadow-xl border border-gray-100 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-blue-950">Insurance & Payment</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                We believe that high-quality dental care should be accessible. We accept most major dental insurance plans and offer flexible payment options to fit your budget.
              </p>
              <ul className="space-y-3">
                {['Most major insurance accepted', 'Flexible payment plans', 'Major credit cards accepted', 'Transparent pricing'].map((item) => (
                  <li key={item} className="flex items-center space-x-3 text-gray-700">
                    <CheckCircle className="text-green-500 shrink-0" size={18} />
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-sm text-gray-500 italic">
                * Please call our office to verify your specific insurance coverage.
              </p>
            </div>
            <div className="bg-blue-50 p-10 rounded-3xl space-y-6 text-center">
              <h3 className="text-2xl font-bold text-blue-900">Have Questions?</h3>
              <p className="text-blue-800/70">Our friendly staff is here to help you navigate your insurance and payment options.</p>
              <a
                href={`tel:${PHONE_NUMBER.replace(/\D/g, '')}`}
                className="inline-flex items-center space-x-2 bg-blue-600 text-white px-8 py-4 rounded-full font-bold shadow-lg hover:bg-blue-700 transition-all"
              >
                <Phone size={20} />
                <span>Call {PHONE_NUMBER}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-blue-900 rounded-[40px] p-12 md:p-20 text-center text-white space-y-8 shadow-2xl">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">Ready to Book Your Visit?</h2>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
            Take the first step towards a healthier smile. Our team is ready to provide you with the best care in Farmingdale.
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
