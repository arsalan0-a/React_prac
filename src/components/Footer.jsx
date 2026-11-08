import React from 'react';
import { 
  Car, 
  PhoneCall, 
  Mail, 
  MapPin, 
  ShieldCheck, 
  Clock, 
  ChevronRight,
  Heart
} from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#05080f] text-slate-400 border-t border-slate-800/80 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800/80">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-slate-950 font-bold shadow-md">
                <Car className="w-5 h-5" />
              </div>
              <span className="text-xl font-extrabold text-white tracking-wider">
                VELOX <span className="text-amber-400 font-light">DRIVE</span>
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 max-w-sm leading-relaxed">
              India's premier executive intercity & city cab mobility network. Connecting metropolitan centers, industrial corridors, and mountain tourist circuits with guaranteed reliability and verified highway chauffeurs.
            </p>

            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2.5 text-slate-300">
                <PhoneCall className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>24/7 National Emergency Helpline: <strong>1800-VELOX-GO</strong></span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-300">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Executive Bookings: <strong>rides@veloxdrive.com</strong></span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-300">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                <span>Headquarters: Expressway Mobility Towers, Cyber City Hub</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Transit Services
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#booking-engine" className="hover:text-amber-400 transition-colors">One-Way Outstation Cabs</a></li>
              <li><a href="#booking-engine" className="hover:text-amber-400 transition-colors">Round-Trip Road Trips</a></li>
              <li><a href="#booking-engine" className="hover:text-amber-400 transition-colors">Airport Priority Transfers</a></li>
              <li><a href="#booking-engine" className="hover:text-amber-400 transition-colors">Hourly Chauffeur Rentals</a></li>
              <li><a href="#fleet" className="hover:text-amber-400 transition-colors">Luxury 7-Seater SUVs</a></li>
              <li><a href="#fleet" className="hover:text-amber-400 transition-colors">12 & 20-Seater Tempo Vans</a></li>
            </ul>
          </div>

          {/* Popular Outstation Corridors */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Popular Expressways
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#outstation-routes" className="hover:text-amber-400 transition-colors">Mumbai ➔ Pune / Lonavala</a></li>
              <li><a href="#outstation-routes" className="hover:text-amber-400 transition-colors">Delhi NCR ➔ Agra / Jaipur</a></li>
              <li><a href="#outstation-routes" className="hover:text-amber-400 transition-colors">Bangalore ➔ Mysore / Coorg</a></li>
              <li><a href="#outstation-routes" className="hover:text-amber-400 transition-colors">Chandigarh ➔ Shimla / Manali</a></li>
              <li><a href="#outstation-routes" className="hover:text-amber-400 transition-colors">Ahmedabad ➔ Udaipur</a></li>
              <li><a href="#outstation-routes" className="hover:text-amber-400 transition-colors">Chennai ➔ Pondicherry ECR</a></li>
            </ul>
          </div>

          {/* Operating Cities & Safety */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Safety & Governance
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#safety" className="hover:text-amber-400 transition-colors">48-Point Vehicle Auditing</a></li>
              <li><a href="#safety" className="hover:text-amber-400 transition-colors">Chauffeur Background Checks</a></li>
              <li><a href="#safety" className="hover:text-amber-400 transition-colors">FASTag & Interstate Permits</a></li>
              <li><a href="#safety" className="hover:text-amber-400 transition-colors">24/7 GPS Telematics Hub</a></li>
              <li><a href="#safety" className="hover:text-amber-400 transition-colors">Zero Hidden Surge Policy</a></li>
              <li><a href="#safety" className="hover:text-amber-400 transition-colors">Corporate Billing (GST)</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} VELOX DRIVE Mobility Technologies Ltd. All Rights Reserved.</span>
          </div>

          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-slate-300">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300">Terms of Transit</a>
            <a href="#" className="hover:text-slate-300">Fare Policy</a>
            <a href="#" className="hover:text-slate-300">Driver Agreement</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
