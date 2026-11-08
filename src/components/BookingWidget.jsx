import React, { useState, useMemo } from 'react';
import { 
  MapPin, 
  Calendar, 
  Clock, 
  ArrowRightLeft, 
  Shield, 
  Check, 
  Users, 
  Briefcase, 
  Info, 
  Navigation, 
  ChevronRight,
  Plane,
  RotateCcw,
  Sparkles,
  Zap
} from 'lucide-react';
import { VEHICLES } from '../data/travelData';

const POPULAR_PICKUPS = ['Downtown Terminal', 'Central Station', 'International Airport', 'Tech Park North'];
const POPULAR_OUTSTATION_DROPS = ['Lonavala / Pune (150 km)', 'Agra / Jaipur (230 km)', 'Coorg / Mysore (260 km)', 'Manali Foothills (310 km)'];

export default function BookingWidget({ onSelectVehicleForBooking, initialSelectedVehicleId }) {
  const [activeTab, setActiveTab] = useState('outstation'); // 'outstation' | 'city' | 'airport' | 'hourly'
  const [outstationType, setOutstationType] = useState('oneway'); // 'oneway' | 'roundtrip'
  const [airportType, setAirportType] = useState('drop'); // 'drop' | 'pickup'
  const [hourlyPackage, setHourlyPackage] = useState('8hr-80km'); // '4hr-40km', '8hr-80km', '12hr-120km'

  const [pickup, setPickup] = useState('Central Tech Park, Tower A');
  const [drop, setDrop] = useState('Lonavala / Pune (150 km)');
  const [date, setDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [time, setTime] = useState('07:30');
  const [returnDate, setReturnDate] = useState(() => {
    const after = new Date();
    after.setDate(after.getDate() + 3);
    return after.toISOString().split('T')[0];
  });
  const [flightNo, setFlightNo] = useState('');
  const [passengers, setPassengers] = useState(2);

  // Selected vehicle state
  const [selectedVehicleId, setSelectedVehicleId] = useState(initialSelectedVehicleId || 'suv-crysta');

  // Swap pickup & drop
  const handleSwap = () => {
    const temp = pickup;
    setPickup(drop);
    setDrop(temp);
  };

  // Estimated distance estimation based on route or inputs
  const estimatedKm = useMemo(() => {
    if (activeTab === 'city') return 18;
    if (activeTab === 'airport') return 35;
    if (activeTab === 'hourly') {
      if (hourlyPackage === '4hr-40km') return 40;
      if (hourlyPackage === '8hr-80km') return 80;
      return 120;
    }
    // Outstation
    let km = 180;
    if (drop.includes('150')) km = 150;
    else if (drop.includes('230')) km = 230;
    else if (drop.includes('260')) km = 260;
    else if (drop.includes('310')) km = 310;
    return outstationType === 'roundtrip' ? km * 2 : km;
  }, [activeTab, drop, outstationType, hourlyPackage]);

  // Selected vehicle object
  const selectedVehicle = useMemo(() => {
    return VEHICLES.find(v => v.id === selectedVehicleId) || VEHICLES[2];
  }, [selectedVehicleId]);

  // Fare Calculation
  const fareCalculation = useMemo(() => {
    let base = selectedVehicle.basePrice;
    let ratePerKm = selectedVehicle.perKm;

    if (activeTab === 'hourly') {
      let multiplier = hourlyPackage === '4hr-40km' ? 3.5 : hourlyPackage === '8hr-80km' ? 6.5 : 9.5;
      const hourlyTotal = Math.round(base * multiplier);
      return {
        baseFare: hourlyTotal,
        distanceKm: estimatedKm,
        tollEstimate: 0,
        driverAllowance: 0,
        taxes: Math.round(hourlyTotal * 0.05),
        total: Math.round(hourlyTotal * 1.05)
      };
    }

    if (activeTab === 'city') {
      const rideFare = base + (estimatedKm * ratePerKm);
      return {
        baseFare: Math.round(rideFare),
        distanceKm: estimatedKm,
        tollEstimate: 0,
        driverAllowance: 0,
        taxes: Math.round(rideFare * 0.05),
        total: Math.round(rideFare * 1.05)
      };
    }

    if (activeTab === 'airport') {
      const rideFare = base + (estimatedKm * ratePerKm) + 150; // airport parking included
      return {
        baseFare: Math.round(rideFare),
        distanceKm: estimatedKm,
        tollEstimate: 120,
        driverAllowance: 0,
        taxes: Math.round(rideFare * 0.05),
        total: Math.round(rideFare + 120 + (rideFare * 0.05))
      };
    }

    // Outstation
    const distanceFare = estimatedKm * ratePerKm;
    const toll = outstationType === 'roundtrip' ? 520 : 280;
    const driverAllowance = outstationType === 'roundtrip' ? 700 : 350;
    const subtotal = base + distanceFare;
    const taxes = Math.round(subtotal * 0.05);
    const total = subtotal + toll + driverAllowance + taxes;

    return {
      baseFare: Math.round(subtotal),
      distanceKm: estimatedKm,
      tollEstimate: toll,
      driverAllowance: driverAllowance,
      taxes: taxes,
      total: Math.round(total)
    };
  }, [activeTab, selectedVehicle, estimatedKm, outstationType, hourlyPackage]);

  const handleProceedBooking = () => {
    const bookingPayload = {
      tripType: activeTab,
      outstationType: activeTab === 'outstation' ? outstationType : null,
      airportType: activeTab === 'airport' ? airportType : null,
      hourlyPackage: activeTab === 'hourly' ? hourlyPackage : null,
      pickup,
      drop: activeTab === 'hourly' ? `${hourlyPackage} (City Local Sightseeing)` : drop,
      date,
      time,
      returnDate: activeTab === 'outstation' && outstationType === 'roundtrip' ? returnDate : null,
      flightNo: activeTab === 'airport' ? flightNo : null,
      passengers,
      vehicle: selectedVehicle,
      fare: fareCalculation
    };
    onSelectVehicleForBooking(bookingPayload);
  };

  return (
    <div id="booking-engine" className="w-full bg-[#0d1422] border border-slate-800 rounded-2xl shadow-2xl shadow-black/80 overflow-hidden">
      
      {/* Tab Switcher */}
      <div className="grid grid-cols-2 md:grid-cols-4 bg-[#090d16] border-b border-slate-800">
        <button
          onClick={() => {
            setActiveTab('outstation');
            setDrop('Lonavala / Pune (150 km)');
          }}
          className={`py-3.5 px-3 text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all border-b-2 ${
            activeTab === 'outstation'
              ? 'text-amber-400 border-amber-400 bg-amber-400/5'
              : 'text-slate-400 border-transparent hover:text-slate-200 hover:bg-slate-800/40'
          }`}
        >
          <Navigation className="w-4 h-4 text-amber-400" />
          <span>Outstation / Long Dist</span>
        </button>

        <button
          onClick={() => {
            setActiveTab('city');
            setDrop('Downtown Business Bay');
          }}
          className={`py-3.5 px-3 text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all border-b-2 ${
            activeTab === 'city'
              ? 'text-amber-400 border-amber-400 bg-amber-400/5'
              : 'text-slate-400 border-transparent hover:text-slate-200 hover:bg-slate-800/40'
          }`}
        >
          <Zap className="w-4 h-4 text-amber-400" />
          <span>City Cab (Point-to-Point)</span>
        </button>

        <button
          onClick={() => {
            setActiveTab('airport');
            setDrop('International Airport Terminal 2');
          }}
          className={`py-3.5 px-3 text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all border-b-2 ${
            activeTab === 'airport'
              ? 'text-amber-400 border-amber-400 bg-amber-400/5'
              : 'text-slate-400 border-transparent hover:text-slate-200 hover:bg-slate-800/40'
          }`}
        >
          <Plane className="w-4 h-4 text-amber-400" />
          <span>Airport Transfer</span>
        </button>

        <button
          onClick={() => {
            setActiveTab('hourly');
          }}
          className={`py-3.5 px-3 text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all border-b-2 ${
            activeTab === 'hourly'
              ? 'text-amber-400 border-amber-400 bg-amber-400/5'
              : 'text-slate-400 border-transparent hover:text-slate-200 hover:bg-slate-800/40'
          }`}
        >
          <Clock className="w-4 h-4 text-amber-400" />
          <span>Hourly Rental</span>
        </button>
      </div>

      <div className="p-4 sm:p-6 lg:p-8 space-y-6">

        {/* Sub-modes & Toggles */}
        {activeTab === 'outstation' && (
          <div className="flex items-center gap-4 border-b border-slate-800/80 pb-4">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Trip Type:</span>
            <div className="flex items-center gap-2 bg-[#090d16] p-1 rounded-lg border border-slate-800">
              <button
                onClick={() => setOutstationType('oneway')}
                className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all ${
                  outstationType === 'oneway'
                    ? 'bg-amber-500 text-slate-950 shadow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                One Way (Pay Only 1 Way)
              </button>
              <button
                onClick={() => setOutstationType('roundtrip')}
                className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all ${
                  outstationType === 'roundtrip'
                    ? 'bg-amber-500 text-slate-950 shadow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Round Trip (Dedicated Driver)
              </button>
            </div>
            <span className="hidden sm:inline-block text-xs text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
              ✓ No return toll penalty on One Way
            </span>
          </div>
        )}

        {activeTab === 'airport' && (
          <div className="flex items-center gap-3 border-b border-slate-800/80 pb-4">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Airport Transfer:</span>
            <div className="flex items-center gap-2 bg-[#090d16] p-1 rounded-lg border border-slate-800">
              <button
                onClick={() => {
                  setAirportType('drop');
                  setDrop('International Airport Terminal 2');
                  setPickup('City Center / Hotel');
                }}
                className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all ${
                  airportType === 'drop'
                    ? 'bg-amber-500 text-slate-950 shadow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Going to Airport
              </button>
              <button
                onClick={() => {
                  setAirportType('pickup');
                  setPickup('International Airport Terminal 2 (Arrivals)');
                  setDrop('City Center / Hotel');
                }}
                className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all ${
                  airportType === 'pickup'
                    ? 'bg-amber-500 text-slate-950 shadow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Pickup from Airport
              </button>
            </div>
            <span className="hidden sm:inline-block text-xs text-amber-400 bg-amber-400/10 px-2.5 py-1 rounded-full border border-amber-400/20">
              60 mins free flight delay waiting included
            </span>
          </div>
        )}

        {activeTab === 'hourly' && (
          <div className="flex flex-wrap items-center gap-2 sm:gap-4 border-b border-slate-800/80 pb-4">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Select Package:</span>
            <div className="flex flex-wrap items-center gap-2 bg-[#090d16] p-1 rounded-lg border border-slate-800">
              {[
                { id: '4hr-40km', label: '4 Hours / 40 KM' },
                { id: '8hr-80km', label: '8 Hours / 80 KM (Full Day)' },
                { id: '12hr-120km', label: '12 Hours / 120 KM (Extended)' }
              ].map((pkg) => (
                <button
                  key={pkg.id}
                  onClick={() => setHourlyPackage(pkg.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all ${
                    hourlyPackage === pkg.id
                      ? 'bg-amber-500 text-slate-950 shadow'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {pkg.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Inputs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-3 sm:gap-4">
          
          {/* Pickup Address */}
          <div className="lg:col-span-5 relative">
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                Pickup Location
              </span>
              <span className="text-[11px] text-slate-400 font-normal">Doorstep Pickup</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-emerald-400">
                <MapPin className="w-4 h-4" />
              </div>
              <input
                type="text"
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
                placeholder="Enter pickup address, landmark, or airport"
                className="w-full pl-10 pr-4 py-3 bg-[#080c14] border border-slate-700/80 rounded-xl text-white placeholder-slate-500 text-sm focus:outline-none focus:border-amber-400 transition-colors font-medium"
              />
            </div>
            
            {/* Quick Pick Suggestions */}
            <div className="flex flex-wrap items-center gap-1.5 mt-2">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider">Quick:</span>
              {POPULAR_PICKUPS.map(item => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setPickup(item)}
                  className="text-[11px] px-2 py-0.5 rounded bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-amber-300 transition-colors border border-slate-700/60"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Swap Button (Desktop) */}
          {activeTab !== 'hourly' && (
            <div className="hidden lg:flex lg:col-span-1 items-center justify-center pt-5">
              <button
                type="button"
                onClick={handleSwap}
                className="w-9 h-9 rounded-full bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-slate-300 flex items-center justify-center border border-slate-700 shadow-md transition-all active:scale-95"
                title="Swap Pickup & Drop"
              >
                <ArrowRightLeft className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Drop Address */}
          {activeTab !== 'hourly' ? (
            <div className="lg:col-span-6 relative">
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                  {activeTab === 'outstation' ? 'Destination City / Highway Stop' : 'Drop-off Destination'}
                </span>
                <span className="text-[11px] text-amber-400 font-normal">Direct Drop</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-amber-400">
                  <Navigation className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  value={drop}
                  onChange={(e) => setDrop(e.target.value)}
                  placeholder="Enter destination city, resort, or address"
                  className="w-full pl-10 pr-4 py-3 bg-[#080c14] border border-slate-700/80 rounded-xl text-white placeholder-slate-500 text-sm focus:outline-none focus:border-amber-400 transition-colors font-medium"
                />
              </div>

              {/* Quick Outstation Drops */}
              <div className="flex flex-wrap items-center gap-1.5 mt-2">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider">Popular:</span>
                {(activeTab === 'outstation' ? POPULAR_OUTSTATION_DROPS : ['Airport T2', 'Tech Park', 'Grand Hyatt']).map(item => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setDrop(item)}
                    className="text-[11px] px-2 py-0.5 rounded bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-amber-300 transition-colors border border-slate-700/60"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="lg:col-span-7 flex flex-col justify-center bg-[#090d16] p-4 rounded-xl border border-slate-800">
              <span className="text-xs text-amber-400 font-semibold">City Chauffeur at Your Command</span>
              <p className="text-xs text-slate-400 mt-1">
                Vehicle stays with you for multiple meetings, shopping halts, or city explorations within the selected duration ({hourlyPackage}).
              </p>
            </div>
          )}
        </div>

        {/* Date, Time, Passengers Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Pickup Date */}
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
              Pickup Date
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Calendar className="w-4 h-4" />
              </div>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full pl-10 pr-3 py-2.5 bg-[#080c14] border border-slate-700/80 rounded-xl text-white text-xs sm:text-sm focus:outline-none focus:border-amber-400"
              />
            </div>
          </div>

          {/* Pickup Time */}
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
              Pickup Time
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Clock className="w-4 h-4" />
              </div>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full pl-10 pr-3 py-2.5 bg-[#080c14] border border-slate-700/80 rounded-xl text-white text-xs sm:text-sm focus:outline-none focus:border-amber-400"
              />
            </div>
          </div>

          {/* Return Date (if Round Trip) */}
          {activeTab === 'outstation' && outstationType === 'roundtrip' ? (
            <div>
              <label className="block text-xs font-semibold text-amber-400 uppercase tracking-wider mb-1.5">
                Return Date
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-amber-400">
                  <RotateCcw className="w-4 h-4" />
                </div>
                <input
                  type="date"
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  className="w-full pl-10 pr-3 py-2.5 bg-[#080c14] border border-amber-500/50 rounded-xl text-white text-xs sm:text-sm focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>
          ) : activeTab === 'airport' ? (
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                Flight Number (Optional)
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Plane className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  value={flightNo}
                  onChange={(e) => setFlightNo(e.target.value.toUpperCase())}
                  placeholder="e.g. AI-804 / 6E-201"
                  className="w-full pl-10 pr-3 py-2.5 bg-[#080c14] border border-slate-700/80 rounded-xl text-white text-xs sm:text-sm focus:outline-none focus:border-amber-400 uppercase"
                />
              </div>
            </div>
          ) : (
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                Passengers
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Users className="w-4 h-4" />
                </div>
                <select
                  value={passengers}
                  onChange={(e) => setPassengers(Number(e.target.value))}
                  className="w-full pl-10 pr-3 py-2.5 bg-[#080c14] border border-slate-700/80 rounded-xl text-white text-xs sm:text-sm focus:outline-none focus:border-amber-400"
                >
                  <option value={1}>1 Passenger</option>
                  <option value={2}>2 Passengers</option>
                  <option value={4}>3 - 4 Passengers</option>
                  <option value={6}>5 - 6 Passengers</option>
                  <option value={12}>7 - 12 (Tempo Group)</option>
                  <option value={20}>13 - 20 (Grand Coach)</option>
                </select>
              </div>
            </div>
          )}

          {/* Guarantee Pill */}
          <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/90 border border-slate-800">
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400 shrink-0">
              <Shield className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-200">Zero Cancellation</div>
              <div className="text-[10px] text-slate-400">Guaranteed driver arrival</div>
            </div>
          </div>
        </div>

        {/* Vehicle Selection Chips */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <span>Choose Vehicle Category</span>
              <span className="text-[10px] text-amber-400 font-normal">({VEHICLES.length} Fleet Options Available)</span>
            </label>
            <span className="text-xs text-slate-400">
              Est. Distance: <span className="text-white font-bold">{estimatedKm} km</span>
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
            {VEHICLES.slice(0, 5).map((vehicle) => {
              const isSelected = selectedVehicleId === vehicle.id;
              return (
                <button
                  key={vehicle.id}
                  type="button"
                  onClick={() => setSelectedVehicleId(vehicle.id)}
                  className={`p-3 rounded-xl border text-left transition-all relative overflow-hidden flex flex-col justify-between ${
                    isSelected 
                      ? 'bg-gradient-to-b from-amber-500/15 to-transparent border-amber-500 shadow-md shadow-amber-500/10 ring-1 ring-amber-500' 
                      : 'bg-[#090d16] border-slate-800 hover:border-slate-700 hover:bg-slate-800/40'
                  }`}
                >
                  {isSelected && (
                    <div className="absolute top-2 right-2 w-4 h-4 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                  )}
                  
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-amber-400">
                      {vehicle.type}
                    </span>
                    <h4 className="text-xs sm:text-sm font-bold text-white mt-0.5 line-clamp-1">
                      {vehicle.name}
                    </h4>
                    <div className="flex items-center gap-2 text-[10px] text-slate-400 mt-1">
                      <span className="flex items-center gap-0.5">
                        <Users className="w-3 h-3" /> {vehicle.seats}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-0.5">
                        <Briefcase className="w-3 h-3" /> {vehicle.luggage} bags
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 pt-2 border-t border-slate-800/80 flex items-baseline justify-between">
                    <span className="text-[10px] text-slate-400">Rate</span>
                    <span className="text-xs font-bold text-amber-300">
                      ₹{vehicle.perKm}/km
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Fare Estimation & Action Card */}
        <div className="bg-[#080c14] border border-slate-800/90 rounded-xl p-4 sm:p-5 flex flex-col lg:flex-row items-center justify-between gap-4">
          
          {/* Price Breakdown */}
          <div className="w-full lg:w-auto space-y-2">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs text-slate-400 uppercase tracking-wider">Estimated Fare:</span>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl sm:text-3xl font-extrabold text-amber-400">
                  ₹{fareCalculation.total.toLocaleString()}
                </span>
                <span className="text-xs text-slate-400 font-medium">
                  (Includes GST & tolls)
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 sm:gap-6 text-xs text-slate-400">
              <span>Base Fare: <strong className="text-slate-200">₹{fareCalculation.baseFare}</strong></span>
              <span>•</span>
              <span>Tolls & Fastag: <strong className="text-slate-200">₹{fareCalculation.tollEstimate}</strong></span>
              {fareCalculation.driverAllowance > 0 && (
                <>
                  <span>•</span>
                  <span>Driver Allowance: <strong className="text-slate-200">₹{fareCalculation.driverAllowance}</strong></span>
                </>
              )}
              <span>•</span>
              <span className="text-emerald-400 font-medium">✓ No Hidden Costs</span>
            </div>
          </div>

          {/* Action Button */}
          <div className="w-full lg:w-auto flex flex-col sm:flex-row items-center gap-3">
            <div className="text-right hidden sm:block">
              <div className="text-xs font-semibold text-slate-200">{selectedVehicle.name}</div>
              <div className="text-[11px] text-slate-400">Instant Driver Allocation</div>
            </div>

            <button
              type="button"
              onClick={handleProceedBooking}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-sm shadow-xl shadow-amber-500/20 hover:shadow-amber-500/30 transition-all flex items-center justify-center gap-2 group active:scale-95"
            >
              <span>Confirm & Reserve Ride</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
