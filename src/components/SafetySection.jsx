import React from 'react';
import { 
  ShieldCheck, 
  Gauge, 
  CheckCircle2, 
  Receipt, 
  Radio, 
  LifeBuoy, 
  MapPin, 
  HeartHandshake
} from 'lucide-react';

const SAFETY_CARDS = [
  {
    icon: ShieldCheck,
    title: 'Highway-Certified Chauffeurs',
    desc: 'Every chauffeur undergoes thorough background verification, drug screening, and a mandatory 7-year highway safety certification with night-driving clearance.',
    pill: 'Zero Incidents'
  },
  {
    icon: Gauge,
    title: '48-Point Pre-Trip Vehicle Audit',
    desc: 'Tire tread depth, brake fluid, engine diagnostics, air conditioning cooling, and safety spare tires are thoroughly inspected before dispatching for long trips.',
    pill: 'Mechanic Audited'
  },
  {
    icon: Radio,
    title: '24/7 Live Telematics & SOS Response',
    desc: 'All vehicles are connected to our 24/7 centralized monitoring center. Passengers can share live trip tracking links with family with one tap.',
    pill: 'Active Telematics'
  },
  {
    icon: CheckCircle2,
    title: 'Guaranteed Zero Cancellation',
    desc: 'Unlike rideshare apps that leave you stranded on outstation mornings, your car and driver are reserved and locked with an on-time pickup guarantee.',
    pill: '100% Reliability'
  },
  {
    icon: Receipt,
    title: 'Pre-Cleared FASTag & State Permits',
    desc: 'No stopping at border toll gates or arguing over toll receipts. All FASTag tolls, commercial road permits, and tourist permits are handled seamlessly.',
    pill: 'Zero Delays'
  },
  {
    icon: LifeBuoy,
    title: 'Interstate Roadside Assistance',
    desc: 'In the rare event of a tire puncture or mechanical halt, our highway support team dispatches a nearby replacement vehicle immediately.',
    pill: 'Pan-Highway Assist'
  }
];

export default function SafetySection() {
  return (
    <section id="safety" className="py-16 sm:py-24 bg-[#080c14] border-t border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-emerald-500/30 text-xs font-semibold text-emerald-400 mb-3">
            <ShieldCheck className="w-4 h-4" />
            <span>Highway Travel Safety Protocols</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Safety Engineered for High-Speed Highways
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-400">
            Long-distance travel demands much higher safety rigor than short city hops. Here is how we ensure you and your family reach safely, relaxed and on schedule.
          </p>
        </div>

        {/* Safety Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SAFETY_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div
                key={idx}
                className="bg-[#0d1422] border border-slate-800 hover:border-slate-700 rounded-2xl p-6 transition-all duration-300 hover:shadow-lg flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-amber-400">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/20">
                      {card.pill}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2">
                    {card.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {card.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center gap-1.5 text-xs text-slate-400">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                  <span>Standard on every booking</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
