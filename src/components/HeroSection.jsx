import React from 'react';
import { 
  ShieldCheck, 
  Sparkles, 
  Navigation, 
  Clock, 
  MapPin, 
  Star,
  Award,
  Zap,
  CheckCircle2
} from 'lucide-react';
import BookingWidget from './BookingWidget';

export default function HeroSection({ onSelectVehicleForBooking, initialSelectedVehicleId }) {
  return (
    <section className="relative pt-6 pb-16 lg:pt-12 lg:pb-24 overflow-hidden">
      
      {/* Subtle Background Glows (Sophisticated Dark Accents, not tacky AI gradients) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-amber-500/5 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute top-48 left-10 w-72 h-72 bg-slate-800/20 blur-[100px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Announcement Tag */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-amber-500/30 text-xs font-semibold text-amber-300 shadow-inner">
            <span className="flex h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
            <span>Outstation & Long Distance Fleet Ready</span>
            <span className="text-slate-500">|</span>
            <span className="text-slate-400 font-normal">Zero Surge Guaranteed</span>
          </div>
        </div>

        {/* Hero Heading & Subtitle */}
        <div className="text-center max-w-4xl mx-auto mb-10 sm:mb-12">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15]">
            Sleek City Cabs &{' '}
            <span className="bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 bg-clip-text text-transparent">
              Luxury Long-Distance
            </span>{' '}
            Travel
          </h1>
          <p className="mt-4 sm:mt-5 text-base sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            From quick city sprints to cross-state highway journeys. Premium sedans, family SUVs, and luxury coaches with certified highway chauffeurs and doorstep pickup.
          </p>

          {/* Quick Trust Highlights */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs sm:text-sm text-slate-300">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-amber-400" />
              <span>Zero Cancellation Guarantee</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-amber-400" />
              <span>Transparent All-Inclusive Tolls</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-amber-400" />
              <span>48-Point Safety Audited Cars</span>
            </div>
          </div>
        </div>

        {/* Main Interactive Booking Engine */}
        <div className="max-w-5xl mx-auto">
          <BookingWidget 
            onSelectVehicleForBooking={onSelectVehicleForBooking} 
            initialSelectedVehicleId={initialSelectedVehicleId}
          />
        </div>

        {/* Live Counters / Proof Grid */}
        <div className="mt-14 max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-[#0b101b] border border-slate-800/80 rounded-xl p-4 text-center">
            <div className="text-2xl sm:text-3xl font-extrabold text-white">250,000+</div>
            <div className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-medium">Intercity Trips Completed</div>
          </div>
          <div className="bg-[#0b101b] border border-slate-800/80 rounded-xl p-4 text-center">
            <div className="text-2xl sm:text-3xl font-extrabold text-amber-400 flex items-center justify-center gap-1">
              4.92 <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
            </div>
            <div className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-medium">Average Highway Rating</div>
          </div>
          <div className="bg-[#0b101b] border border-slate-800/80 rounded-xl p-4 text-center">
            <div className="text-2xl sm:text-3xl font-extrabold text-white">1,800+</div>
            <div className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-medium">Verified Chauffeurs</div>
          </div>
          <div className="bg-[#0b101b] border border-slate-800/80 rounded-xl p-4 text-center">
            <div className="text-2xl sm:text-3xl font-extrabold text-white">100+</div>
            <div className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-medium">Outstation Routes</div>
          </div>
        </div>

      </div>
    </section>
  );
}
