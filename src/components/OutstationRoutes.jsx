import React from 'react';
import { 
  MapPin, 
  Navigation, 
  Clock, 
  ChevronRight, 
  CheckCircle, 
  Fuel, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { POPULAR_ROUTES } from '../data/travelData';

export default function OutstationRoutes({ onSelectRoute }) {
  return (
    <section id="outstation-routes" className="py-16 sm:py-24 bg-[#090d16] relative overflow-hidden">
      
      {/* Subtle backdrop elements */}
      <div className="absolute right-0 top-1/3 w-96 h-96 bg-amber-500/5 blur-[120px] pointer-events-none rounded-full" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-amber-500/30 text-xs font-semibold text-amber-300 mb-3">
            <Navigation className="w-3.5 h-3.5 text-amber-400" />
            <span>Intercity Highways & Expressways</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Popular Long-Distance Cab Corridors
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-400">
            Transparent fixed fares with verified highway chauffeurs. Choose one-way drops or round trips with dedicated driver halts.
          </p>
        </div>

        {/* Routes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {POPULAR_ROUTES.map(route => (
            <div
              key={route.id}
              className="bg-[#0e1424] border border-slate-800 hover:border-slate-700 rounded-2xl p-6 transition-all duration-300 hover:shadow-xl hover:shadow-black/60 flex flex-col justify-between group"
            >
              <div>
                {/* Route Header Badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-400 bg-amber-400/10 px-2.5 py-1 rounded-md border border-amber-400/20">
                    {route.badge}
                  </span>
                  <span className="text-xs text-slate-400 font-medium">
                    {route.duration}
                  </span>
                </div>

                {/* From -> To Display */}
                <div className="space-y-3 relative py-1">
                  <div className="flex items-start gap-3">
                    <div className="w-3 h-3 rounded-full bg-emerald-400 ring-4 ring-emerald-400/20 mt-1 shrink-0" />
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Origin</div>
                      <div className="text-base font-bold text-white">{route.from}</div>
                    </div>
                  </div>

                  {/* Highway Line Indicator */}
                  <div className="ml-1.5 border-l-2 border-dashed border-slate-700 h-6 flex items-center pl-4">
                    <span className="text-[11px] text-amber-400 font-semibold bg-slate-900/80 px-2 py-0.5 rounded border border-slate-800">
                      {route.distance} km Expressway
                    </span>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-3 h-3 rounded-full bg-amber-400 ring-4 ring-amber-400/20 mt-1 shrink-0" />
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Destination</div>
                      <div className="text-base font-bold text-white">{route.to}</div>
                    </div>
                  </div>
                </div>

                {/* Highlights */}
                <div className="mt-5 pt-4 border-t border-slate-800/80 space-y-1.5">
                  {route.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-300">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-3 text-[11px] text-slate-400">
                  Ideal Vehicle: <span className="text-slate-200 font-semibold">{route.recommendedVehicle}</span>
                </div>
              </div>

              {/* Price & Book Route CTA */}
              <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-slate-400 block font-semibold">One-Way From</span>
                  <div className="text-xl font-extrabold text-amber-400">
                    ₹{route.price.toLocaleString()}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectRoute(route)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-slate-200 font-bold text-xs border border-slate-700 transition-all flex items-center gap-1 group-hover:bg-amber-500 group-hover:text-slate-950"
                >
                  <span>Book Route</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Custom Outstation Route Banner */}
        <div className="mt-12 bg-gradient-to-r from-slate-900 via-[#0d1422] to-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="text-lg sm:text-xl font-bold text-white">Need a Custom Cross-State Highway Route?</h3>
            <p className="text-xs sm:text-sm text-slate-400">
              We cover over 2,000+ towns, remote hill stations, and industrial corridors across all states with toll pre-clearance.
            </p>
          </div>
          <a
            href="#booking-engine"
            className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm shadow-lg shadow-amber-500/20 transition-all whitespace-nowrap active:scale-95"
          >
            Calculate Any Route Fare
          </a>
        </div>

      </div>
    </section>
  );
}
