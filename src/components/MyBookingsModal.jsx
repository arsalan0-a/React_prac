import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, MapPin, Car, Trash2, CheckCircle2 } from 'lucide-react';

export default function MyBookingsModal({ isOpen, onClose }) {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    if (isOpen) {
      const saved = JSON.parse(localStorage.getItem('velox_bookings') || '[]');
      setBookings(saved);
    }
  }, [isOpen]);

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      const updated = bookings.filter(b => b.id !== id);
      setBookings(updated);
      localStorage.setItem('velox_bookings', JSON.stringify(updated));
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-2xl bg-[#0c121e] border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden max-h-[85vh] flex flex-col">
        
        {/* Header */}
        <div className="bg-[#080d16] border-b border-slate-800 p-4 sm:p-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h3 className="text-base font-bold text-white">Your Booked Trips</h3>
            <span className="text-xs text-amber-400 bg-amber-400/10 px-2.5 py-0.5 rounded-full border border-amber-400/20 font-bold">
              {bookings.length} {bookings.length === 1 ? 'Trip' : 'Trips'}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-4 flex-1">
          {bookings.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-slate-500 mx-auto">
                <Car className="w-6 h-6" />
              </div>
              <h4 className="text-base font-bold text-white">No active bookings yet</h4>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                Select your pickup & drop destinations above to reserve a city cab or long-distance outstation vehicle.
              </p>
            </div>
          ) : (
            bookings.map((b) => (
              <div
                key={b.id}
                className="bg-[#070b12] border border-slate-800 rounded-xl p-4 sm:p-5 space-y-3 relative group"
              >
                <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-amber-400">{b.id}</span>
                    <span className="text-[10px] uppercase font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Confirmed
                    </span>
                  </div>
                  <div className="text-sm font-extrabold text-white">
                    ₹{b.totalFare?.toLocaleString()}
                  </div>
                </div>

                <div className="space-y-1 text-xs text-slate-300">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>From: <strong className="text-slate-100">{b.pickup}</strong></span>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                    <span>To: <strong className="text-slate-100">{b.drop}</strong></span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-400 pt-2 border-t border-slate-800/60">
                  <div>Vehicle: <strong className="text-slate-200">{b.vehicle}</strong></div>
                  <div>Time: <strong className="text-slate-200">{b.date} at {b.time}</strong></div>
                  <div>Driver: <strong className="text-slate-200">{b.assignedDriver?.name?.split(' ')[0]}</strong></div>
                  <div>Passenger: <strong className="text-slate-200">{b.passengerName}</strong></div>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    onClick={() => handleDelete(b.id)}
                    className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1 p-1 hover:bg-red-500/10 rounded transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Cancel Reservation</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="bg-[#080d16] border-t border-slate-800 p-4 text-center">
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}
