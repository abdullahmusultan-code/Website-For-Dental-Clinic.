import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

export default function Reviews() {
  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="bg-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h1 className="text-4xl md:text-6xl font-extrabold text-blue-950 tracking-tight">
            Patient Reviews
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Hear directly from our patients about their experiences at our Farmingdale practice.
          </p>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial) => (
            <div key={testimonial.id} className="bg-white p-10 rounded-[40px] shadow-sm border border-gray-100 space-y-6 relative overflow-hidden group hover:shadow-xl transition-all">
              <div className="absolute top-6 right-8 text-blue-50 opacity-50 group-hover:text-blue-100 transition-colors">
                <Quote size={80} fill="currentColor" />
              </div>
              <div className="relative z-10 space-y-6">
                <div className="flex items-center space-x-1 text-yellow-400">
                  {[...Array(testimonial.rating)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
                </div>
                <p className="text-lg text-gray-700 italic leading-relaxed">
                  "{testimonial.text}"
                </p>
                <div className="pt-6 border-t border-gray-50">
                  <p className="font-bold text-gray-900 text-lg">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.date}</p>
                </div>
              </div>
            </div>
          ))}
          {/* Mock additional reviews to fill the grid */}
          {[
            { id: '4', name: 'John D.', text: 'Fast, efficient, and very professional. The best dentist in town.', rating: 5, date: '1 month ago' },
            { id: '5', name: 'Linda K.', text: 'I was always afraid of the dentist until I found Dr. Kalogiannis. He is so gentle!', rating: 5, date: '2 months ago' },
            { id: '6', name: 'Mark T.', text: 'Great experience from start to finish. The office is modern and clean.', rating: 5, date: '3 months ago' }
          ].map((testimonial) => (
            <div key={testimonial.id} className="bg-white p-10 rounded-[40px] shadow-sm border border-gray-100 space-y-6 relative overflow-hidden group hover:shadow-xl transition-all">
              <div className="absolute top-6 right-8 text-blue-50 opacity-50 group-hover:text-blue-100 transition-colors">
                <Quote size={80} fill="currentColor" />
              </div>
              <div className="relative z-10 space-y-6">
                <div className="flex items-center space-x-1 text-yellow-400">
                  {[...Array(testimonial.rating)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
                </div>
                <p className="text-lg text-gray-700 italic leading-relaxed">
                  "{testimonial.text}"
                </p>
                <div className="pt-6 border-t border-gray-50">
                  <p className="font-bold text-gray-900 text-lg">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Google Reviews Badge */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gray-50 rounded-[40px] p-12 text-center space-y-6 border border-gray-100">
          <div className="flex items-center justify-center space-x-2 text-2xl font-bold text-gray-900">
            <img src="https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png" alt="Google" className="h-8" />
            <span>Rating</span>
          </div>
          <div className="flex items-center justify-center space-x-1 text-yellow-400">
            {[...Array(5)].map((_, i) => <Star key={i} size={32} fill="currentColor" />)}
          </div>
          <p className="text-2xl font-bold text-gray-900">5.0 / 5.0 Stars</p>
          <p className="text-gray-600">Based on over 100+ patient reviews on Google</p>
          <div className="pt-4">
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 bg-white text-gray-900 px-8 py-3 rounded-full font-bold shadow-md hover:shadow-lg transition-all border border-gray-200"
            >
              Write a Review
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
