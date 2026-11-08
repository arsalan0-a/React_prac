import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import FleetSection from './components/FleetSection';
import OutstationRoutes from './components/OutstationRoutes';
import ServicesSection from './components/ServicesSection';
import TourPackagesSection from './components/TourPackagesSection';
import SafetySection from './components/SafetySection';
import TestimonialsSection from './components/TestimonialsSection';
import DriverPartnerBanner from './components/DriverPartnerBanner';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import MyBookingsModal from './components/MyBookingsModal';
import { VEHICLES } from './data/travelData';

export default function App() {
  const [activeBookingData, setActiveBookingData] = useState(null);
  const [isMyBookingsOpen, setIsMyBookingsOpen] = useState(false);
  const [selectedVehicleId, setSelectedVehicleId] = useState('suv-crysta');

  // Trigger booking modal from BookingWidget
  const handleProceedBooking = (bookingPayload) => {
    setActiveBookingData(bookingPayload);
  };

  // When user selects a vehicle from FleetSection
  const handleSelectVehicleFromFleet = ({ vehicle, tripType }) => {
    setSelectedVehicleId(vehicle.id);
    const estimatedDistance = tripType === 'outstation' ? 180 : 25;
    const base = vehicle.basePrice + (estimatedDistance * vehicle.perKm);
    const tolls = tripType === 'outstation' ? 280 : 0;
    const taxes = Math.round(base * 0.05);

    setActiveBookingData({
      vehicle,
      tripType,
      outstationType: 'oneway',
      pickup: 'Your Current City / Doorstep',
      drop: tripType === 'outstation' ? 'Destination Outstation City (180 km)' : 'City Downtown Landmark',
      date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
      time: '08:00',
      passengers: vehicle.seats > 4 ? 6 : 2,
      fare: {
        baseFare: base,
        distanceKm: estimatedDistance,
        tollEstimate: tolls,
        driverAllowance: tripType === 'outstation' ? 350 : 0,
        taxes: taxes,
        total: base + tolls + (tripType === 'outstation' ? 350 : 0) + taxes
      }
    });
  };

  // When user selects a route from OutstationRoutes
  const handleSelectRoute = (route) => {
    const defaultVehicle = VEHICLES.find(v => v.id === 'suv-crysta') || VEHICLES[2];
    setSelectedVehicleId(defaultVehicle.id);

    setActiveBookingData({
      vehicle: defaultVehicle,
      tripType: 'outstation',
      outstationType: 'oneway',
      pickup: `${route.from} Doorstep Pickup`,
      drop: `${route.to} (${route.distance} km)`,
      date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
      time: '07:00',
      passengers: 4,
      fare: {
        baseFare: route.price - 400,
        distanceKm: route.distance,
        tollEstimate: 280,
        driverAllowance: 350,
        taxes: 120,
        total: route.price
      }
    });
  };

  // When user selects a package from TourPackagesSection
  const handleSelectPackage = (pkg) => {
    const defaultVehicle = VEHICLES.find(v => v.id === 'suv-crysta') || VEHICLES[2];
    setSelectedVehicleId(defaultVehicle.id);

    setActiveBookingData({
      vehicle: defaultVehicle,
      tripType: 'outstation',
      outstationType: 'roundtrip',
      pickup: 'City Doorstep Pickup',
      drop: `${pkg.title} - ${pkg.popularFor} (${pkg.distanceLimit})`,
      date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
      time: '06:30',
      returnDate: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
      passengers: 4,
      fare: {
        baseFare: pkg.startingPrice - 1000,
        distanceKm: 600,
        tollEstimate: 600,
        driverAllowance: 900,
        taxes: Math.round(pkg.startingPrice * 0.05),
        total: pkg.startingPrice
      }
    });
  };

  const scrollToBooking = () => {
    const el = document.getElementById('booking-engine');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#080c14] text-slate-100 flex flex-col font-sans selection:bg-amber-500/30 selection:text-amber-200">
      
      {/* Navbar */}
      <Navbar 
        onOpenBookings={() => setIsMyBookingsOpen(true)}
        onBookNowClick={scrollToBooking}
      />

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Section with Live Booking Engine */}
        <HeroSection 
          onSelectVehicleForBooking={handleProceedBooking}
          initialSelectedVehicleId={selectedVehicleId}
        />

        {/* Traveling Vehicles & Fleet Section */}
        <FleetSection 
          onSelectVehicleForBooking={handleSelectVehicleFromFleet}
        />

        {/* Popular Long-Distance Corridors & Highways */}
        <OutstationRoutes 
          onSelectRoute={handleSelectRoute}
        />

        {/* Comprehensive Transit Services */}
        <ServicesSection 
          onBookService={scrollToBooking}
        />

        {/* Multi-Day Long-Distance Vacation Packages */}
        <TourPackagesSection 
          onSelectPackage={handleSelectPackage}
        />

        {/* Highway Safety & 48-Point Audit */}
        <SafetySection />

        {/* Real Passenger Testimonials */}
        <TestimonialsSection />

        {/* Driver Partner & Fleet Owner Onboarding */}
        <DriverPartnerBanner />
      </main>

      {/* Luxury Footer */}
      <Footer />

      {/* Interactive Booking Reservation Modal */}
      {activeBookingData && (
        <BookingModal 
          bookingData={activeBookingData}
          onClose={() => setActiveBookingData(null)}
          onBookingSuccess={(confirmedBooking) => {
            console.log('Confirmed:', confirmedBooking);
          }}
        />
      )}

      {/* Saved Bookings / Trips Modal */}
      <MyBookingsModal 
        isOpen={isMyBookingsOpen}
        onClose={() => setIsMyBookingsOpen(false)}
      />

    </div>
  );
}
