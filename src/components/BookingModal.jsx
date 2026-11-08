import React, { useState } from 'react';
import { 
  X, 
  CheckCircle2, 
  MapPin, 
  Calendar, 
  Clock, 
  Users, 
  Briefcase, 
  ShieldCheck, 
  Phone, 
  Mail, 
  User, 
  CreditCard, 
  Banknote, 
  FileText,
  Car,
  Sparkles,
  Download
} from 'lucide-react';

export default function BookingModal({ bookingData, onClose, onBookingSuccess }) {
  const [step, setStep] = useState('details'); // 'details' | 'confirmed'
  const [passengerName, setPassengerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cash_driver');
  const [needChildSeat, setNeedChildSeat] = useState(false);
  const [petFriendly, setPetFriendly] = useState(false);
  const [bookingResult, setBookingResult] = useState(null);

  if (!bookingData) return null;

  const { vehicle, fare, pickup, drop, date, time, tripType, returnDate, outstationType } = bookingData;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!passengerName.trim() || !phone.trim()) {
      alert('Please enter your full name and contact number');
      return;
    }

    const randomId = 'VLX-' + Math.floor(100000 + Math.random() * 900000);
    const assignedDriver = {
      name: 'Ramesh Kumar (Highway Star Chauffeur)',
      rating: '4.9★ (380+ trips)',
      vehiclePlate: 'DL-01-CY-' + Math.floor(1000 + Math.random() * 9000),
      contact: '+91 98765 ' + Math.floor(10000 + Math.random() * 90000)
    };

    const newBooking = {
      id: randomId,
      createdAt: new Date().toISOString(),
      passengerName,
      phone,
      email,
      notes,
      paymentMethod,
      vehicle: vehicle.name,
      vehicleType: vehicle.type,
      pickup,
      drop,
      date,
      time,
      returnDate,
      tripType,
      outstationType,
      totalFare: fare.total,
      assignedDriver
    };

    // Save to localStorage
    const saved = JSON.parse(localStorage.getItem('velox_bookings') || '[]');
    saved.unshift(newBooking);
    localStorage.setItem('velox_bookings', JSON.stringify(saved));

    setBookingResult(newBooking);
    setStep('confirmed');
    if (onBookingSuccess) {
      onBookingSuccess(newBooking);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-[#0c121e] border border-slate-700/80 rounded-2xl shadow-2xl shadow-black overflow-hidden my-8">
        
        {/* Header Bar */}
        <div className="bg-[#080d16] border-b border-slate-800 p-4 sm:p-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Car className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-white">
                {step === 'details' ? 'Complete Your Ride Reservation' : 'Ride Confirmed & Dispatched!'}
              </h3>
              <span className="text-[11px] text-slate-400">
                {step === 'details' ? 'Zero cancellation fee • Pay directly to driver' : `Booking ID: ${bookingResult?.id}`}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {step === 'details' ? (
          <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-6">
            
            {/* Trip Summary Card */}
            <div className="bg-[#070b12] border border-slate-800 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-2.5">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-white">{vehicle.name}</span>
                  <span className="text-[10px] text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/20">
                    {vehicle.type}
                  </span>
                </div>
                <div className="text-sm font-extrabold text-amber-400">
                  ₹{fare.total.toLocaleString()}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
                <div className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="truncate">From: <strong className="text-slate-200">{pickup}</strong></span>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <span className="truncate">To: <strong className="text-slate-200">{drop}</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>Date: <strong className="text-slate-200">{date}</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>Pickup Time: <strong className="text-slate-200">{time}</strong></span>
                </div>
              </div>
            </div>

            {/* Passenger Information */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Primary Passenger Details
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">Full Name *</label>
                  <div className="relative">
                    <User className="w-4 h-4 absolute left-3 top-3 text-slate-400 pointer-events-none" />
                    <input
                      type="text"
                      required
                      value={passengerName}
                      onChange={(e) => setPassengerName(e.target.value)}
                      placeholder="e.g. Amaan Sheikh"
                      className="w-full pl-9 pr-3 py-2.5 bg-[#080d16] border border-slate-700/80 rounded-xl text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">Mobile Number (For Driver SMS & Call) *</label>
                  <div className="relative">
                    <Phone className="w-4 h-4 absolute left-3 top-3 text-slate-400 pointer-events-none" />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +91 98765 43210"
                      className="w-full pl-9 pr-3 py-2.5 bg-[#080d16] border border-slate-700/80 rounded-xl text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-slate-400 mb-1">Email (For GST Receipt / Trip Slip)</label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3 top-3 text-slate-400 pointer-events-none" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. amaan@example.com"
                    className="w-full pl-9 pr-3 py-2.5 bg-[#080d16] border border-slate-700/80 rounded-xl text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-slate-400 mb-1">Pickup Landmark / Driver Instructions (Optional)</label>
                <textarea
                  rows="2"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Gate 2 near main lobby, will have 3 large suitcases"
                  className="w-full p-2.5 bg-[#080d16] border border-slate-700/80 rounded-xl text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                ></textarea>
              </div>
            </div>

            {/* Special Add-ons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-300 bg-[#080d16] px-3 py-2 rounded-lg border border-slate-800">
                <input
                  type="checkbox"
                  checked={needChildSeat}
                  onChange={(e) => setNeedChildSeat(e.target.checked)}
                  className="rounded text-amber-500 focus:ring-amber-500"
                />
                <span>Child Safety Seat Needed</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-300 bg-[#080d16] px-3 py-2 rounded-lg border border-slate-800">
                <input
                  type="checkbox"
                  checked={petFriendly}
                  onChange={(e) => setPetFriendly(e.target.checked)}
                  className="rounded text-amber-500 focus:ring-amber-500"
                />
                <span>Pet-Friendly Ride</span>
              </label>
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                Choose Payment Mode
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('cash_driver')}
                  className={`p-3 rounded-xl border text-left flex items-center gap-2.5 transition-all ${
                    paymentMethod === 'cash_driver'
                      ? 'bg-amber-500/10 border-amber-500 text-amber-300 ring-1 ring-amber-500'
                      : 'bg-[#080d16] border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Banknote className="w-4 h-4 shrink-0 text-amber-400" />
                  <div>
                    <div className="text-xs font-bold text-white">Cash / UPI to Driver</div>
                    <div className="text-[10px] text-slate-400">Pay at trip finish</div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('online_card')}
                  className={`p-3 rounded-xl border text-left flex items-center gap-2.5 transition-all ${
                    paymentMethod === 'online_card'
                      ? 'bg-amber-500/10 border-amber-500 text-amber-300 ring-1 ring-amber-500'
                      : 'bg-[#080d16] border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <CreditCard className="w-4 h-4 shrink-0 text-amber-400" />
                  <div>
                    <div className="text-xs font-bold text-white">Card / Netbanking</div>
                    <div className="text-[10px] text-slate-400">Secure Instant Pay</div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('corporate')}
                  className={`p-3 rounded-xl border text-left flex items-center gap-2.5 transition-all ${
                    paymentMethod === 'corporate'
                      ? 'bg-amber-500/10 border-amber-500 text-amber-300 ring-1 ring-amber-500'
                      : 'bg-[#080d16] border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <FileText className="w-4 h-4 shrink-0 text-amber-400" />
                  <div>
                    <div className="text-xs font-bold text-white">Corporate Invoice</div>
                    <div className="text-[10px] text-slate-400">Monthly Billing / GST</div>
                  </div>
                </button>
              </div>
            </div>

            {/* Submit Action */}
            <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-4">
              <div className="text-xs text-slate-400">
                Zero cancellation fees up to 1 hr before journey.
              </div>

              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm shadow-xl shadow-amber-500/20 transition-all active:scale-95 whitespace-nowrap"
              >
                Confirm & Lock Booking (₹{fare.total.toLocaleString()})
              </button>
            </div>

          </form>
        ) : (
          /* Confirmation Screen */
          <div className="p-6 sm:p-8 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/10">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                Reservation Confirmed
              </span>
              <h3 className="text-2xl font-extrabold text-white">
                Your Chauffeur Is Locked!
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto">
                A confirmation SMS and WhatsApp message has been dispatched with real-time tracking details.
              </p>
            </div>

            {/* Assigned Driver Box */}
            <div className="bg-[#070b12] border border-slate-800 rounded-xl p-4 text-left max-w-lg mx-auto space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
                <span className="text-xs text-slate-400 uppercase font-semibold">Assigned Chauffeur</span>
                <span className="text-xs text-amber-400 font-bold">{bookingResult.assignedDriver.rating}</span>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-bold text-white">{bookingResult.assignedDriver.name}</div>
                  <div className="text-xs text-slate-400 mt-0.5">Vehicle: <strong className="text-slate-200">{bookingResult.vehicle}</strong> ({bookingResult.assignedDriver.vehiclePlate})</div>
                </div>
                <a
                  href={`tel:${bookingResult.assignedDriver.contact}`}
                  className="px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold hover:bg-emerald-500 hover:text-slate-950 transition-colors"
                >
                  Call Driver
                </a>
              </div>

              <div className="pt-2 border-t border-slate-800/80 grid grid-cols-2 gap-2 text-xs text-slate-300">
                <div>Pickup: <span className="text-white font-medium">{bookingResult.time}, {bookingResult.date}</span></div>
                <div>Fare: <span className="text-amber-400 font-bold">₹{bookingResult.totalFare.toLocaleString()}</span></div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  window.print();
                }}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 flex items-center gap-1.5"
              >
                <Download className="w-4 h-4 text-amber-400" />
                <span>Download / Print Trip Slip</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold shadow-md"
              >
                Done / Back to Website
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
