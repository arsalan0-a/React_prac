import React from 'react';
import { Car, DollarSign, Shield, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function DriverPartnerBanner() {
  return (
    <section className="py-16 bg-[#080c14] border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-[#101726] via-[#141d30] to-[#0d1422] border border-slate-700/80 rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-2xl">
          
          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-xs font-semibold text-amber-300 mb-4">
              <Car className="w-3.5 h-3.5" />
              <span>Partner With Velox Drive</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Attach Your Vehicle or Drive as a Certified Highway Chauffeur
            </h2>

            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              Earn guaranteed weekly payouts, comprehensive commercial passenger insurance, and access high-value outstation bookings with zero dry runs.
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-200">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Earn up to ₹85,000 / month</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Guaranteed return trip load matching</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Zero commission on your first 15 trips</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Same-day digital onboarding</span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                onClick={() => alert('Driver Partner onboarding portal opening soon! Please contact partners@veloxdrive.com')}
                className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm shadow-lg shadow-amber-500/20 transition-all flex items-center gap-2"
              >
                <span>Join As Driver Partner</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <span className="text-xs text-slate-400">
                Helpline for Fleet Owners: <strong className="text-slate-200">+1 800-VELOX-PARTNER</strong>
              </span>
            </div>
          </div>

          <div className="absolute right-0 bottom-0 top-0 w-1/3 opacity-10 hidden lg:flex items-center justify-center pointer-events-none">
            <Car className="w-96 h-96 text-white stroke-1" />
          </div>

        </div>
      </div>
    </section>
  );
}
