import React, { useState } from 'react';
import { 
  Users, 
  Briefcase, 
  Wind, 
  Wifi, 
  Check, 
  ChevronRight, 
  Fuel, 
  Sparkles,
  ShieldCheck
} from 'lucide-react';
import { VEHICLES } from '../data/travelData';

const CATEGORIES = ['All Fleet', 'City Cabs', 'Highway & Outstation', 'Luxury VIP', 'Group Travellers'];

export default function FleetSection({ onSelectVehicleForBooking }) {
  const [activeCategory, setActiveCategory] = useState('All Fleet');

  const filteredVehicles = activeCategory === 'All Fleet' 
    ? VEHICLES 
    : VEHICLES.filter(v => v.category === activeCategory);

  const handleBookVehicle = (vehicle) => {
    onSelectVehicleForBooking({
      vehicle,
      tripType: vehicle.category.includes('Highway') || vehicle.category.includes('Group') ? 'outstation' : 'city'
    });
    // Smooth scroll to booking widget
    const bookingElement = document.getElementById('booking-engine');
    if (bookingElement) {
      bookingElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="fleet" className="py-16 sm:py-24 bg-[#070a10] border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-semibold text-amber-400 mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Modern Traveling Fleet</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Vehicles Engineered for Comfort & Long Distance
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-400 max-w-xl">
              From nimble hatchbacks for busy city streets to spacious 7-seater SUVs and luxury 12-seater executive coaches for multi-state vacations.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2 mt-6 md:mt-0 bg-[#0d1422] p-1.5 rounded-xl border border-slate-800">
            {CATEGORIES.map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeCategory === category
                    ? 'bg-amber-500 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Vehicles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVehicles.map(vehicle => (
            <div 
              key={vehicle.id}
              className="group bg-[#0d1422] border border-slate-800 hover:border-slate-700/80 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-amber-500/5 flex flex-col justify-between"
            >
              <div>
                {/* Vehicle Image Container */}
                <div className="relative h-52 w-full overflow-hidden bg-slate-950">
                  <img 
                    src={vehicle.image} 
                    alt={vehicle.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d1422] via-[#0d1422]/20 to-transparent" />
                  
                  {/* Badges */}
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-md text-[10px] font-extrabold uppercase tracking-wider bg-slate-900/90 text-amber-400 border border-amber-500/30 backdrop-blur-sm">
                      {vehicle.badge}
                    </span>
                  </div>

                  <div className="absolute top-3 right-3">
                    <span className="px-2.5 py-1 rounded-md text-[10px] font-bold bg-slate-900/80 text-emerald-400 border border-emerald-500/20 backdrop-blur-sm flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3" /> Sanitized
                    </span>
                  </div>

                  {/* Type / Name Overlay */}
                  <div className="absolute bottom-3 left-4 right-4">
                    <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider">
                      {vehicle.type}
                    </span>
                    <h3 className="text-xl font-bold text-white drop-shadow-sm">
                      {vehicle.name}
                    </h3>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-5 space-y-4">
                  <p className="text-xs text-slate-400 leading-relaxed min-h-[36px]">
                    {vehicle.description}
                  </p>

                  {/* Key Metrics Chips */}
                  <div className="grid grid-cols-3 gap-2 py-3 border-y border-slate-800/80 text-center">
                    <div className="bg-[#090d16] p-2 rounded-lg border border-slate-800/60">
                      <div className="flex items-center justify-center text-slate-400 mb-1">
                        <Users className="w-3.5 h-3.5" />
                      </div>
                      <div className="text-xs font-bold text-slate-200">{vehicle.seats} Seats</div>
                      <div className="text-[9px] text-slate-400 uppercase">Passengers</div>
                    </div>

                    <div className="bg-[#090d16] p-2 rounded-lg border border-slate-800/60">
                      <div className="flex items-center justify-center text-slate-400 mb-1">
                        <Briefcase className="w-3.5 h-3.5" />
                      </div>
                      <div className="text-xs font-bold text-slate-200">{vehicle.luggage} Bags</div>
                      <div className="text-[9px] text-slate-400 uppercase">Boot Space</div>
                    </div>

                    <div className="bg-[#090d16] p-2 rounded-lg border border-slate-800/60">
                      <div className="flex items-center justify-center text-slate-400 mb-1">
                        <Wind className="w-3.5 h-3.5" />
                      </div>
                      <div className="text-xs font-bold text-slate-200">AC</div>
                      <div className="text-[9px] text-slate-400 uppercase">Climate</div>
                    </div>
                  </div>

                  {/* Feature Checklist */}
                  <div className="space-y-1.5">
                    {vehicle.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                        <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer with Price and Book Button */}
              <div className="p-5 pt-0">
                <div className="bg-[#090d16] border border-slate-800 rounded-xl p-3 flex items-center justify-between mb-3">
                  <div>
                    <span className="text-[10px] uppercase text-slate-400 font-semibold block">Highway Rate</span>
                    <span className="text-lg font-extrabold text-amber-400">₹{vehicle.perKm}</span>
                    <span className="text-xs text-slate-400"> / km</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] uppercase text-slate-400 font-semibold block">Base Minimum</span>
                    <span className="text-xs font-bold text-slate-300">₹{vehicle.basePrice}</span>
                  </div>
                </div>

                <button
                  onClick={() => handleBookVehicle(vehicle)}
                  className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-slate-200 font-bold text-xs sm:text-sm border border-slate-700/80 transition-all flex items-center justify-center gap-1.5 group active:scale-95"
                >
                  <span>Select & Book Ride</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
