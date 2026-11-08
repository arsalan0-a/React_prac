import React from 'react';
import { 
  Zap, 
  Navigation, 
  Plane, 
  Clock, 
  Users, 
  ShieldCheck, 
  Briefcase, 
  HeartHandshake,
  ArrowUpRight
} from 'lucide-react';

const SERVICES = [
  {
    icon: Navigation,
    title: 'One-Way Outstation Drops',
    tag: 'Save up to 45%',
    desc: 'Why pay for a two-way round trip when you only need to reach your destination? Get picked up from your doorstep and dropped off anywhere with zero return fare charges.',
    highlights: ['Door-to-door interstate drops', 'All state toll Fastag included', 'Verified highway chauffeurs']
  },
  {
    icon: HeartHandshake,
    title: 'Round-Trip Road Trips',
    tag: 'Dedicated Driver',
    desc: 'Planning a multi-day family holiday or mountain getaway? A dedicated chauffeur and vehicle stays with you for your entire itinerary, sightseeing, and return journey.',
    highlights: ['Unlimited local sightseeing', 'Zero surge on peak weekends', 'Flexible halt stops anytime']
  },
  {
    icon: Zap,
    title: 'City Cabs & Daily Commute',
    tag: 'Quick & Reliable',
    desc: 'Spontaneous city rides, office commutes, and shopping trips without surge pricing or sudden driver cancellations. Clean, AC cabs arriving at your doorstep.',
    highlights: ['Average 5 min pickup time', 'Sanitized, smoke-free interiors', 'Digital meter transparency']
  },
  {
    icon: Plane,
    title: 'Airport Transfer Concierge',
    tag: 'Flight Tracking',
    desc: 'Never stress about missing a flight. We track your inbound or outbound flight real-time. Complimentary 60-minute wait time for international flight baggage delays.',
    highlights: ['Meet & Greet with name placard', 'Luggage assistance included', 'Dedicated airport parking entry']
  },
  {
    icon: Clock,
    title: 'Hourly & Corporate Rentals',
    tag: 'Executive Mobility',
    desc: 'Reserve a luxury sedan or SUV for 4, 8, or 12 hours. Perfect for executives with packed multi-stop client schedules, weddings, or city shopping sprees.',
    highlights: ['Multi-stop flexibility', 'Corporate GSTIN invoice', 'Suit-clad professional drivers']
  },
  {
    icon: Users,
    title: 'Group Coaches & Luxury Vans',
    tag: '12 - 20 Seaters',
    desc: 'Spacious Force Urbania and luxury Tempo Travellers with individual push-back recliner seats, sound systems, and dedicated luggage racks for large groups.',
    highlights: ['Customizable offsite trips', 'Air-suspension comfort', 'Ample boot space for suitcases']
  }
];

export default function ServicesSection({ onBookService }) {
  return (
    <section id="services" className="py-16 sm:py-24 bg-[#080c14] border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-semibold text-amber-400 mb-3">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Comprehensive Transit Services</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Tailored for Every Mile You Travel
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-400">
            Whether it is an urgent morning city meeting, a midnight airport dash, or a 4-day mountain road expedition, our vehicles and drivers have you covered.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-[#0d1422] border border-slate-800/90 hover:border-amber-500/40 rounded-2xl p-6 transition-all duration-300 hover:shadow-xl hover:shadow-amber-500/5 group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-700/60 flex items-center justify-center text-amber-400 group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300 bg-amber-400/10 px-2.5 py-1 rounded-md border border-amber-400/20">
                      {service.tag}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed">
                    {service.desc}
                  </p>

                  <div className="mt-4 pt-4 border-t border-slate-800/80 space-y-2">
                    {service.highlights.map((h, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-300">
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800">
                  <a
                    href="#booking-engine"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:text-amber-300 transition-colors"
                  >
                    <span>Book This Service</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
