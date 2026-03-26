import React, { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';
import { cn } from '../lib/utils';

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div className="bg-white p-12 rounded-3xl shadow-xl text-center space-y-6 border border-blue-50">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 text-green-600 rounded-full">
          <CheckCircle size={40} />
        </div>
        <h3 className="text-2xl font-bold text-gray-900">Appointment Request Sent!</h3>
        <p className="text-gray-600">
          Thank you for reaching out. A member of our team will contact you shortly to confirm your appointment.
        </p>
        <button
          onClick={() => setIsSuccess(false)}
          className="text-blue-600 font-bold hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-8 md:p-12 rounded-3xl shadow-xl space-y-6 border border-blue-50">
      <div className="space-y-2">
        <h3 className="text-2xl font-bold text-gray-900">Request an Appointment</h3>
        <p className="text-sm text-gray-500">Fill out the form below and we'll get back to you soon.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label htmlFor="name" className="text-sm font-semibold text-gray-700">Full Name</label>
          <input
            type="text"
            id="name"
            required
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
            placeholder="John Doe"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="phone" className="text-sm font-semibold text-gray-700">Phone Number</label>
          <input
            type="tel"
            id="phone"
            required
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
            placeholder="(555) 000-0000"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="email" className="text-sm font-semibold text-gray-700">Email Address</label>
        <input
          type="email"
          id="email"
          required
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
          placeholder="john@example.com"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="service" className="text-sm font-semibold text-gray-700">Service Interested In</label>
        <select
          id="service"
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all bg-white"
        >
          <option>General Checkup</option>
          <option>Family Dentistry</option>
          <option>Cosmetic Dentistry</option>
          <option>Emergency Care</option>
          <option>Other</option>
        </select>
      </div>

      <div className="space-y-2">
        <label htmlFor="message" className="text-sm font-semibold text-gray-700">Message (Optional)</label>
        <textarea
          id="message"
          rows={4}
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all resize-none"
          placeholder="How can we help you?"
        ></textarea>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className={cn(
          "w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:bg-blue-700 transition-all flex items-center justify-center space-x-2",
          isSubmitting && "opacity-70 cursor-not-allowed"
        )}
      >
        {isSubmitting ? (
          <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        ) : (
          <>
            <Send size={20} />
            <span>Request Appointment</span>
          </>
        )}
      </button>
    </form>
  );
}
