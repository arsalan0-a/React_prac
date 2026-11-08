import React from 'react';
import { 
  Calendar, 
  MapPin, 
  Check, 
  Compass, 
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { TOUR_PACKAGES } from '../data/travelData';

export default function TourPackagesSection({ onSelectPackage }) {
  return (
    <section id="packages" className="py-16 sm:py-24 bg-[#090d16] border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-semibold text-amber-400 mb-3">
            <Compass className="w-3.5 h-3.5" />
            <span>Multi-Day Road Trip Vacations</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Curated Long-Distance Tour Packages
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-400">
            Enjoy complete freedom with a private chauffeur and luxury vehicle dedicated to your family or group for the entire duration of your vacation.
          </p>
        </div>

        {/* Packages Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {TOUR_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className="bg-[#0e1526] border border-slate-800 hover:border-slate-700 rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:shadow-2xl hover:shadow-black/60 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-bl-full pointer-events-none" />

              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
                    {pkg.duration}
                  </span>
                  <span className="text-xs text-slate-400 font-medium">
                    {pkg.distanceLimit}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-amber-300 transition-colors">
                  {pkg.title}
                </h3>

                <p className="text-xs text-slate-400 mb-4">
                  Ideal for: <strong className="text-slate-300">{pkg.suitableFor}</strong>
                </p>

                <div className="bg-[#090d16] p-3 rounded-xl border border-slate-800 mb-6">
                  <span className="text-[10px] uppercase tracking-wider text-slate-400 block font-semibold">Popular Destinations</span>
                  <span className="text-xs font-medium text-amber-200">{pkg.popularFor}</span>
                </div>

                <div className="space-y-2.5">
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Package Inclusions</span>
                  {pkg.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-slate-800">
                <div className="flex items-baseline justify-between mb-4">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-slate-400 block font-semibold">Starting All-Inclusive</span>
                    <span className="text-2xl font-extrabold text-amber-400">₹{pkg.startingPrice.toLocaleString()}</span>
                  </div>
                  <span className="text-xs text-slate-400">Tolls & Fuel Included</span>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPackage(pkg)}
                  className="w-full py-3 rounded-xl bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-slate-200 font-bold text-xs sm:text-sm border border-slate-700 transition-all flex items-center justify-center gap-2 group-hover:bg-amber-500 group-hover:text-slate-950 active:scale-95"
                >
                  <span>Book Tour Package</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
