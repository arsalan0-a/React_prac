import React, { useState } from 'react';
import { 
  Car, 
  PhoneCall, 
  ShieldCheck, 
  Calendar, 
  Menu, 
  X, 
  MapPin, 
  Sparkles,
  BookmarkCheck
} from 'lucide-react';

export default function Navbar({ onOpenBookings, onBookNowClick }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#080c14]/90 backdrop-blur-md border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-500 via-amber-600 to-amber-700 flex items-center justify-center shadow-lg shadow-amber-500/20 group-hover:shadow-amber-500/40 transition-all duration-300">
              <Car className="w-6 h-6 text-black stroke-[2.2]" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-extrabold tracking-wider text-white flex items-center gap-1.5">
                VELOX <span className="text-amber-400 font-light text-base sm:text-lg">DRIVE</span>
              </span>
              <span className="text-[10px] uppercase tracking-widest text-slate-400 font-medium">
                Cabs & Long Distance Fleet
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            <a href="#booking-engine" className="text-sm font-medium text-slate-300 hover:text-amber-400 transition-colors">
              Book Cab
            </a>
            <a href="#fleet" className="text-sm font-medium text-slate-300 hover:text-amber-400 transition-colors">
              Vehicles & Fleet
            </a>
            <a href="#outstation-routes" className="text-sm font-medium text-slate-300 hover:text-amber-400 transition-colors flex items-center gap-1">
              <span>Outstation Routes</span>
              <span className="px-1.5 py-0.5 text-[10px] bg-amber-500/20 text-amber-300 rounded border border-amber-500/30">Long Dist</span>
            </a>
            <a href="#services" className="text-sm font-medium text-slate-300 hover:text-amber-400 transition-colors">
              Services
            </a>
            <a href="#packages" className="text-sm font-medium text-slate-300 hover:text-amber-400 transition-colors">
              Tour Packages
            </a>
            <a href="#safety" className="text-sm font-medium text-slate-300 hover:text-amber-400 transition-colors">
              Safety & GPS
            </a>
          </nav>

          {/* Actions & Phone CTA */}
          <div className="hidden sm:flex items-center gap-3">
            {/* 24/7 Helpline Pill */}
            <a 
              href="tel:18008356937" 
              className="hidden xl:flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-slate-900 border border-slate-700/60 hover:border-amber-500/40 text-slate-300 hover:text-white transition-all text-xs"
            >
              <div className="w-6 h-6 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                <PhoneCall className="w-3.5 h-3.5" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[9px] uppercase tracking-wider text-slate-400 font-semibold">24/7 Highway SOS</span>
                <span className="font-bold text-slate-200">1800-VELOX-GO</span>
              </div>
            </a>

            {/* My Bookings Button */}
            <button
              onClick={onOpenBookings}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800/80 hover:bg-slate-800 text-slate-200 hover:text-amber-300 text-xs font-semibold border border-slate-700 transition-all"
            >
              <BookmarkCheck className="w-4 h-4 text-amber-400" />
              <span>My Trips</span>
            </button>

            {/* Book Now Button */}
            <button
              onClick={onBookNowClick}
              className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm shadow-lg shadow-amber-500/20 hover:shadow-amber-500/30 transition-all duration-200 active:scale-95"
            >
              Book Instant Ride
            </button>
          </div>

          {/* Mobile Menu Hamburger */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={onOpenBookings}
              className="sm:hidden p-2 rounded-lg bg-slate-800 text-amber-400 border border-slate-700"
              title="My Bookings"
            >
              <BookmarkCheck className="w-5 h-5" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-800/80 text-slate-300 hover:text-white border border-slate-700"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0c121d] border-b border-slate-800 px-4 pt-3 pb-6 space-y-3">
          <nav className="flex flex-col space-y-2">
            <a 
              href="#booking-engine" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-lg text-slate-200 hover:bg-slate-800 font-medium text-sm flex items-center justify-between"
            >
              <span>Instant Cab Booking</span>
              <span className="text-xs text-amber-400">Reserve →</span>
            </a>
            <a 
              href="#fleet" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-lg text-slate-200 hover:bg-slate-800 font-medium text-sm"
            >
              Fleet & Car Options
            </a>
            <a 
              href="#outstation-routes" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-lg text-slate-200 hover:bg-slate-800 font-medium text-sm flex items-center justify-between"
            >
              <span>Long Distance & Outstation</span>
              <span className="text-[10px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded border border-amber-500/30">Popular</span>
            </a>
            <a 
              href="#services" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-lg text-slate-200 hover:bg-slate-800 font-medium text-sm"
            >
              Cab Services
            </a>
            <a 
              href="#packages" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-lg text-slate-200 hover:bg-slate-800 font-medium text-sm"
            >
              Multi-Day Road Trip Packages
            </a>
            <a 
              href="#safety" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-lg text-slate-200 hover:bg-slate-800 font-medium text-sm"
            >
              Safety, GPS & 48-Point Audit
            </a>
          </nav>

          <div className="pt-3 border-t border-slate-800/80 flex flex-col gap-2.5">
            <a 
              href="tel:18008356937" 
              className="flex items-center justify-center gap-2 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-semibold text-slate-200"
            >
              <PhoneCall className="w-4 h-4 text-emerald-400" />
              <span>24/7 Helpline: 1800-VELOX-GO</span>
            </a>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onBookNowClick();
              }}
              className="w-full py-3 rounded-lg bg-amber-500 text-slate-950 font-bold text-sm shadow-md"
            >
              Book Cab / Outstation Vehicle
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
