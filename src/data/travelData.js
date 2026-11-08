export const VEHICLES = [
  {
    id: 'compact',
    name: 'Swift / WagonR',
    category: 'City Cabs',
    type: 'Compact Hatchback',
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80',
    seats: 4,
    luggage: 2,
    ac: true,
    basePrice: 250,
    perKm: 11,
    tag: 'Best for City',
    description: 'Agile and cost-effective for daily city commute, quick errands, and solo or couple travels.',
    features: ['Air Conditioned', 'Standard Boot Space', 'Fast City Nav', 'Clean Interiors'],
    badge: 'Economy'
  },
  {
    id: 'sedan',
    name: 'Dzire / Etios / Aura',
    category: 'City Cabs',
    type: 'Prime Sedan',
    image: 'https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&w=800&q=80',
    seats: 4,
    luggage: 3,
    ac: true,
    basePrice: 350,
    perKm: 13,
    tag: 'Most Popular',
    description: 'Spacious trunk and comfortable legroom. Perfect for business trips, airport runs, and short outstation trips.',
    features: ['Spacious Boot', 'Chauffeur Driven', 'Mobile Charger', 'High Fuel Efficiency'],
    badge: 'Popular'
  },
  {
    id: 'suv-crysta',
    name: 'Innova Crysta / Ertiga',
    category: 'Highway & Outstation',
    type: 'Premium SUV',
    image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=800&q=80',
    seats: 6,
    luggage: 5,
    ac: true,
    basePrice: 650,
    perKm: 18,
    tag: 'Highway Champion',
    description: 'The undisputed king of long-distance highways. Plush captain seats, silent cabin, and ample room for whole family luggage.',
    features: ['Captain Chairs', 'Dual AC Climate', 'Massive Luggage Space', 'Highway Suspension', 'Toll Fastag'],
    badge: 'Best for Long Distance'
  },
  {
    id: 'luxury-suv',
    name: 'Toyota Fortuner / Gloster',
    category: 'Highway & Outstation',
    type: 'Executive 4x4 SUV',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80',
    seats: 7,
    luggage: 5,
    ac: true,
    basePrice: 1200,
    perKm: 26,
    tag: 'Rough & Tough',
    description: 'Commanding road presence with 4x4 high ground clearance. Ideal for mountain getaways, steep hills, and rugged expeditions.',
    features: ['All-Terrain Drive', 'Sunroof & Leather Seats', 'Rear Entertainment', 'Emergency 4x4 Assist'],
    badge: 'Hill & Mountain Ready'
  },
  {
    id: 'luxury-sedan',
    name: 'Mercedes E-Class / BMW 5 Series',
    category: 'Luxury VIP',
    type: 'VIP Chauffeur Limousine',
    image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=800&q=80',
    seats: 4,
    luggage: 3,
    ac: true,
    basePrice: 2400,
    perKm: 45,
    tag: 'VIP Luxury',
    description: 'First-class travel experience with suited chauffeurs, champagne acoustics, ambient lighting, and mineral water.',
    features: ['Suited Chauffeur', 'Complimentary WiFi & Water', 'Noise Isolating Glass', 'VIP Airport Placard'],
    badge: 'Executive VIP'
  },
  {
    id: 'tempo-12',
    name: 'Force Urbania / Luxury Tempo',
    category: 'Group Travellers',
    type: 'Luxury Minicoach (12 Seater)',
    image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=800&q=80',
    seats: 12,
    luggage: 12,
    ac: true,
    basePrice: 1600,
    perKm: 28,
    tag: 'Group Travel',
    description: 'Individual push-back seats with LED TV, premium sound system, and generous overhead & rear baggage compartments for group vacations.',
    features: ['Push-back Recliners', 'Dedicated Luggage Carrier', 'Individual AC Vents', 'Stereo & Mic System'],
    badge: 'Group Choice'
  },
  {
    id: 'tempo-20',
    name: 'Executive Cruiser 20 Seater',
    category: 'Group Travellers',
    type: 'Grand Tourer Coach',
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80',
    seats: 20,
    luggage: 20,
    ac: true,
    basePrice: 2200,
    perKm: 38,
    tag: 'Events & Corporate',
    description: 'Ultimate vehicle for weddings, corporate off-sites, and pilgrimage tours. Air suspension for effortless long-haul cruising.',
    features: ['Air Suspension', 'Wide Panoramic Windows', 'USB Ports on Every Seat', 'Huge Underbelly Luggage'],
    badge: 'Grand Coach'
  }
];

export const POPULAR_ROUTES = [
  {
    id: 'route-1',
    from: 'Mumbai',
    to: 'Pune / Lonavala',
    distance: 148,
    duration: '2.5 - 3 Hours',
    recommendedVehicle: 'Innova Crysta / Prime Sedan',
    price: 2499,
    highlights: ['Expressway Tolling Included', 'Scenic Western Ghats Stops', 'Doorstep Pickup'],
    badge: 'Top Highway Corridor'
  },
  {
    id: 'route-2',
    from: 'Delhi NCR',
    to: 'Agra / Jaipur (Golden Triangle)',
    distance: 235,
    duration: '3.5 - 4 Hours',
    recommendedVehicle: 'Innova Crysta / Fortuner',
    price: 3299,
    highlights: ['Yamuna Expressway Speed', 'Monument Parking Guidance', 'Zero Hidden Tolls'],
    badge: 'Popular Tourism'
  },
  {
    id: 'route-3',
    from: 'Bangalore',
    to: 'Mysore / Coorg Hills',
    distance: 260,
    duration: '4.5 Hours',
    recommendedVehicle: 'Prime SUV / Luxury Sedan',
    price: 3799,
    highlights: ['10-Lane Expressway Ride', 'Coffee Plantation Drop', 'Chauffeur Hill Trained'],
    badge: 'Weekend Getaway'
  },
  {
    id: 'route-4',
    from: 'Chandigarh',
    to: 'Shimla / Manali Heights',
    distance: 310,
    duration: '7.5 Hours',
    recommendedVehicle: 'Toyota Fortuner 4x4',
    price: 5499,
    highlights: ['Special Hill Driving Certified Chauffeur', 'Snow Chain Equipt', 'Scenic Valley Halts'],
    badge: 'Himalayan Corridor'
  },
  {
    id: 'route-5',
    from: 'Ahmedabad',
    to: 'Udaipur Lake City',
    distance: 260,
    duration: '4.5 Hours',
    recommendedVehicle: 'Prime Sedan / Crysta',
    price: 3899,
    highlights: ['Border Permit Managed', 'Heritage Hotel Drops', 'Smooth 6-Lane Highway'],
    badge: 'Heritage Run'
  },
  {
    id: 'route-6',
    from: 'Chennai',
    to: 'Pondicherry (East Coast Road)',
    distance: 155,
    duration: '3 Hours',
    recommendedVehicle: 'Luxury Sedan / SUV',
    price: 2699,
    highlights: ['Stunning Ocean Views', 'Beach Resort Transfers', 'Driver Coastal Route Specialist'],
    badge: 'Coastal Expressway'
  }
];

export const TOUR_PACKAGES = [
  {
    id: 'pkg-1',
    title: 'Hill Station Escape',
    duration: '2 Days / 1 Night',
    distanceLimit: '500 km Included',
    startingPrice: 6999,
    suitableFor: 'Families & Couples',
    features: ['Dedicated Driver at disposal 24/7', 'Night driver allowances included', 'Local sightseeing halts', 'No surge on weekend peaks'],
    popularFor: 'Lonavala, Coorg, Ooty, Shimla'
  },
  {
    id: 'pkg-2',
    title: 'Heritage & Pilgrimage Circuit',
    duration: '3 Days / 2 Nights',
    distanceLimit: '850 km Included',
    startingPrice: 11499,
    suitableFor: 'Elderly Parents & Families',
    features: ['Doorstep temple & fort drops', 'Slow & smooth driving protocol', 'Luggage handling support', 'Flexible itinerary changes'],
    popularFor: 'Tirupati, Shirdi, Varanasi, Golden Triangle'
  },
  {
    id: 'pkg-3',
    title: 'Corporate Interstate Tour',
    duration: '4 Days / 3 Nights',
    distanceLimit: '1200 km Included',
    startingPrice: 18999,
    suitableFor: 'Business Executives & Delegations',
    features: ['High-speed in-cab Wi-Fi hotspot', 'Executive luxury vehicle guarantee', 'GST tax invoice with corporate GSTIN', 'Airport pickup & drop incorporated'],
    popularFor: 'Inter-plant visits, multi-city roadshows'
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Rajesh Varma',
    role: 'Corporate VP, FinTech',
    route: 'Mumbai to Pune (Executive Sedan)',
    comment: 'I travel weekly for board meetings. The car was spotless, the chauffeur arrived 15 minutes early, and I was able to take conference calls smoothly on the highway with zero road noise.',
    rating: 5,
    verified: true
  },
  {
    id: 2,
    name: 'Dr. Ananya Sengupta',
    role: 'Family Vacationer',
    route: 'Bangalore to Coorg (Innova Crysta)',
    comment: 'Traveling with elderly parents and two kids is usually stressful, but Velox made it a breeze. The driver handled hairpin bends so smoothly that no one got motion sickness. Will never use trains or regular cabs again!',
    rating: 5,
    verified: true
  },
  {
    id: 3,
    name: 'Vikram & Friends',
    role: 'Group Trekking Crew',
    route: 'Delhi to Manali (12-Seater Luxury Tempo)',
    comment: 'Booked the 12-seater Urbania. The recliners were luxurious, luggage fit effortlessly, and the driver knew every scenic dhaba on the highway. Incredible value when split among 10 people.',
    rating: 5,
    verified: true
  }
];

export const SAFETY_PILLARS = [
  {
    title: 'Highway-Certified Chauffeurs',
    desc: 'Each driver has a minimum of 7+ years of accident-free highway experience, defensive driving certifications, and rigorous police background checks.',
    icon: 'ShieldCheck'
  },
  {
    title: '48-Point Telematics & Inspection',
    desc: 'Brake pads, tire tread depth, suspension health, and fluids are inspected prior to each outstation voyage. Real-time GPS and speed tracking active 24/7.',
    icon: 'Gauge'
  },
  {
    title: 'Guaranteed Zero Cancellation',
    desc: 'Once your reservation is confirmed, your car is locked. We back every long-distance booking with a 100% on-time guarantee or receive a compensatory ride voucher.',
    icon: 'CheckCircle2'
  },
  {
    title: 'Transparent Highway Tolls & State Tax',
    desc: 'No arguing with drivers at toll booths. All FASTag clearances and interstate border permits are handled proactively with zero surprise charges.',
    icon: 'Receipt'
  }
];
