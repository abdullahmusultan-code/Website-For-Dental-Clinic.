import React, { useState, useEffect } from 'react';
import { 
  collection, 
  query, 
  where, 
  getDocs, 
  addDoc, 
  serverTimestamp,
  Timestamp 
} from 'firebase/firestore';
import { db } from '../firebase';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  CheckCircle, 
  ChevronLeft, 
  ChevronRight,
  Loader2,
  AlertCircle
} from 'lucide-react';
import { cn } from '../lib/utils';
import { WORKING_HOURS } from '../constants';

const TIME_SLOTS = [
  '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'
];

interface BookingCalendarProps {
  onSuccess?: () => void;
}

export default function BookingCalendar({ onSuccess }: BookingCalendarProps) {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [availableSlots, setAvailableSlots] = useState<string[]>([]);
  const [isLoadingSlots, setIsLoadingSlots] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'General Checkup'
  });

  // Fetch available slots when date changes
  useEffect(() => {
    if (selectedDate) {
      fetchAvailableSlots(selectedDate);
    }
  }, [selectedDate]);

  const fetchAvailableSlots = async (date: Date) => {
    setIsLoadingSlots(true);
    setError(null);
    setSelectedTime(null);
    
    try {
      const dateStr = date.toISOString().split('T')[0];
      const appointmentsRef = collection(db, 'appointments');
      const q = query(appointmentsRef, where('date', '==', dateStr), where('status', '!=', 'cancelled'));
      const querySnapshot = await getDocs(q);
      
      const bookedSlots = querySnapshot.docs.map(doc => doc.data().time);
      
      // Filter slots based on working hours for that day
      const dayName = date.toLocaleDateString('en-US', { weekday: 'long' });
      const dayHours = WORKING_HOURS.find(h => h.day === dayName);
      
      if (!dayHours || dayHours.hours === 'Closed') {
        setAvailableSlots([]);
        return;
      }

      // Simple logic: check if slot is within working hours and not booked
      // In a real app, you'd parse "9:00 AM – 5:00 PM" properly
      const filteredSlots = TIME_SLOTS.filter(slot => !bookedSlots.includes(slot));
      setAvailableSlots(filteredSlots);
    } catch (err) {
      console.error('Error fetching slots:', err);
      setError('Failed to load available times. Please try again.');
    } finally {
      setIsLoadingSlots(false);
    }
  };

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDate || !selectedTime) return;

    setIsSubmitting(true);
    setError(null);

    try {
      const dateStr = selectedDate.toISOString().split('T')[0];
      await addDoc(collection(db, 'appointments'), {
        patientName: formData.name,
        patientEmail: formData.email,
        patientPhone: formData.phone,
        service: formData.service,
        date: dateStr,
        time: selectedTime,
        status: 'pending',
        createdAt: serverTimestamp()
      });

      setIsSuccess(true);
      if (onSuccess) onSuccess();
    } catch (err) {
      console.error('Error booking appointment:', err);
      setError('Failed to book appointment. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderCalendar = () => {
    const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();
    const firstDayOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay();
    const days = [];

    // Empty slots for previous month
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(<div key={`empty-${i}`} className="h-10 w-10" />);
    }

    // Days of the month
    for (let i = 1; i <= daysInMonth; i++) {
      const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), i);
      const isPast = date < new Date(new Date().setHours(0, 0, 0, 0));
      const isSelected = selectedDate?.toDateString() === date.toDateString();
      const isSunday = date.getDay() === 0;
      const isThursday = date.getDay() === 4;

      days.push(
        <button
          key={i}
          disabled={isPast || isSunday || isThursday}
          onClick={() => setSelectedDate(date)}
          className={cn(
            "h-10 w-10 rounded-full flex items-center justify-center text-sm font-medium transition-all",
            isSelected ? "bg-blue-600 text-white shadow-lg" : "hover:bg-blue-50 text-gray-700",
            (isPast || isSunday || isThursday) && "opacity-20 cursor-not-allowed hover:bg-transparent"
          )}
        >
          {i}
        </button>
      );
    }

    return days;
  };

  if (isSuccess) {
    return (
      <div className="bg-white p-12 rounded-3xl shadow-xl text-center space-y-6 border border-blue-50">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 text-green-600 rounded-full">
          <CheckCircle size={40} />
        </div>
        <h3 className="text-2xl font-bold text-gray-900">Appointment Requested!</h3>
        <p className="text-gray-600">
          Thank you, {formData.name}. We've received your request for {selectedDate?.toLocaleDateString()} at {selectedTime}. A confirmation email has been sent to {formData.email}.
        </p>
        <button
          onClick={() => {
            setIsSuccess(false);
            setSelectedDate(null);
            setSelectedTime(null);
            setFormData({ name: '', email: '', phone: '', service: 'General Checkup' });
          }}
          className="text-blue-600 font-bold hover:underline"
        >
          Book another appointment
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white p-8 md:p-12 rounded-[40px] shadow-2xl border border-blue-50 space-y-10">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold text-blue-950">Book Your Visit</h2>
        <p className="text-gray-600">Select a date and time that works best for you.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Step 1: Date Selection */}
        <div className="space-y-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-900 flex items-center space-x-2">
              <CalendarIcon size={20} className="text-blue-600" />
              <span>1. Select Date</span>
            </h3>
            <div className="flex items-center space-x-2">
              <button 
                onClick={() => setCurrentMonth(new Date(currentMonth.setMonth(currentMonth.getMonth() - 1)))}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <ChevronLeft size={20} />
              </button>
              <span className="text-sm font-bold min-w-[100px] text-center">
                {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              </span>
              <button 
                onClick={() => setCurrentMonth(new Date(currentMonth.setMonth(currentMonth.getMonth() + 1)))}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-7 gap-2 mb-2 text-center text-xs font-bold text-gray-400 uppercase tracking-wider">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => <div key={d}>{d}</div>)}
          </div>
          <div className="grid grid-cols-7 gap-2">
            {renderCalendar()}
          </div>
          <p className="text-[10px] text-gray-400 italic">* Office is closed on Thursdays and Sundays.</p>
        </div>

        {/* Step 2: Time Selection */}
        <div className="space-y-6">
          <h3 className="font-bold text-gray-900 flex items-center space-x-2">
            <Clock size={20} className="text-blue-600" />
            <span>2. Select Time</span>
          </h3>
          
          {!selectedDate ? (
            <div className="h-48 flex items-center justify-center border-2 border-dashed border-gray-100 rounded-3xl text-gray-400 text-sm">
              Please select a date first
            </div>
          ) : isLoadingSlots ? (
            <div className="h-48 flex flex-col items-center justify-center space-y-4">
              <Loader2 className="animate-spin text-blue-600" size={32} />
              <span className="text-sm text-gray-500">Checking availability...</span>
            </div>
          ) : availableSlots.length === 0 ? (
            <div className="h-48 flex flex-col items-center justify-center space-y-2 text-center p-6 bg-red-50 rounded-3xl">
              <AlertCircle className="text-red-500" size={32} />
              <p className="text-sm text-red-700 font-medium">No slots available for this date.</p>
              <p className="text-xs text-red-600">Please try another day.</p>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-3">
              {availableSlots.map(slot => (
                <button
                  key={slot}
                  onClick={() => setSelectedTime(slot)}
                  className={cn(
                    "py-3 rounded-xl text-sm font-bold transition-all border",
                    selectedTime === slot 
                      ? "bg-blue-600 text-white border-blue-600 shadow-md" 
                      : "bg-white text-gray-700 border-gray-100 hover:border-blue-200 hover:bg-blue-50"
                  )}
                >
                  {slot}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Step 3: Patient Info */}
      <div className={cn(
        "transition-all duration-500 overflow-hidden",
        selectedTime ? "max-h-[1000px] opacity-100 mt-12" : "max-h-0 opacity-0"
      )}>
        <form onSubmit={handleBooking} className="space-y-8 pt-12 border-t border-gray-100">
          <h3 className="text-xl font-bold text-gray-900">3. Your Information</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700">Full Name</label>
              <input
                required
                type="text"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                placeholder="John Doe"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700">Phone Number</label>
              <input
                required
                type="tel"
                value={formData.phone}
                onChange={e => setFormData({...formData, phone: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                placeholder="(516) 000-0000"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700">Email Address</label>
              <input
                required
                type="email"
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                placeholder="john@example.com"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700">Service</label>
              <select
                value={formData.service}
                onChange={e => setFormData({...formData, service: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all bg-white"
              >
                <option>General Checkup</option>
                <option>Family Dentistry</option>
                <option>Cosmetic Dentistry</option>
                <option>Preventive Care</option>
              </select>
            </div>
          </div>

          {error && (
            <div className="p-4 bg-red-50 text-red-700 rounded-xl text-sm flex items-center space-x-2">
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className={cn(
              "w-full bg-blue-600 text-white py-4 rounded-2xl font-bold text-lg shadow-xl hover:bg-blue-700 transition-all flex items-center justify-center space-x-2",
              isSubmitting && "opacity-70 cursor-not-allowed"
            )}
          >
            {isSubmitting ? (
              <Loader2 className="animate-spin" size={24} />
            ) : (
              <>
                <CheckCircle size={24} />
                <span>Confirm Appointment</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
