// src/components/FullDayTrips.jsx
import { Link, useLocation } from 'react-router-dom';
import heroImages from '../config/heroImages';
import { 
  Star, ArrowRight, Clock, MapPin, 
  Waves, Ship, Camera, TreePalm, 
  Landmark, Sun, Store
} from 'lucide-react';

// ==========================================
// 1. DATA YA FULL-DAY TRIPS
// ==========================================
const fullDayTripsData = [
  { id:'dolphins-snorkeling-starfish', badge:'Sharing', badgeColor:'bg-[#087443]', badgeTextColor:'text-white', duration:'', image:'/SingleTour/dolphins1.jpeg', price:45, priceLabel:'per person', title:'Dolphins Tour + Snorkeling + Starfish Watching', description:'Spend a day on Zanzibar’s waters with three ocean experiences in one outing: look for dolphins, explore underwater by snorkel and watch for starfish in shallow coastal areas. This is a shared trip; confirm the day’s route and conditions when booking.', location:'Zanzibar Ocean', features:[{icon:<Waves size={18}/>,label:'Dolphins'},{icon:<Waves size={18}/>,label:'Snorkeling'},{icon:<Camera size={18}/>,label:'Starfish'}], bookingType:'Sharing' },
  { id:'stone-town-prison-nakupenda', badge:'Private & Sharing', badgeColor:'bg-[#087443]', badgeTextColor:'text-white', duration:'', image:'/SingleTour/town1.jpeg', price:85, priceLabel:'sharing / person', privatePrice:120, privateLabel:'private', title:'Stone Town + Prison Island + Nakupenda Sandbank', description:'Pair Zanzibar’s history with an easy island escape: explore Stone Town, visit Prison Island and finish at Nakupenda Sandbank. Choose a shared trip at $85 per person or a private option at $120 for a minimum of two guests.', location:'Stone Town • Prison Island • Nakupenda', features:[{icon:<Landmark size={18}/>,label:'Stone Town'},{icon:<TreePalm size={18}/>,label:'Prison Island'},{icon:<Waves size={18}/>,label:'Nakupenda'}], bookingType:'Sharing $85/person • Private $120 • Minimum 2 people' },
  { id:'jozani-stone-town-prison', badge:'Private', badgeColor:'bg-[#087443]', badgeTextColor:'text-white', duration:'', image:'/SingleTour/jozani1.jpeg', price:145, priceLabel:'per person', title:'Jozani Forest + Stone Town + Prison Island', description:'A private day combining three sides of Zanzibar: forest wildlife at Jozani, heritage streets in Stone Town and a visit to Prison Island. Designed for at least two guests; confirm the route and timing before booking.', location:'Jozani • Stone Town • Prison Island', features:[{icon:<TreePalm size={18}/>,label:'Jozani'},{icon:<Landmark size={18}/>,label:'Stone Town'},{icon:<Camera size={18}/>,label:'Prison Island'}], bookingType:'Private • Minimum 2 people' },
  { id:'spice-jozani-salam-cave', badge:'Private', badgeColor:'bg-[#087443]', badgeTextColor:'text-white', duration:'', image:'/SingleTour/spice1.jpeg', price:120, priceLabel:'per person', title:'Spice Farm + Jozani Forest + Salam Cave', description:'Explore Zanzibar’s spice heritage, the greenery of Jozani Forest and the natural swimming setting at Salam Cave in one private day. This package is for at least two guests.', location:'Spice Farm • Jozani • Salam Cave', features:[{icon:<Store size={18}/>,label:'Spice Farm'},{icon:<TreePalm size={18}/>,label:'Jozani'},{icon:<Waves size={18}/>,label:'Salam Cave'}], bookingType:'Private • Minimum 2 people' },
  { id:'stone-town-prison-spice', badge:'Private', badgeColor:'bg-[#087443]', badgeTextColor:'text-white', duration:'', image:'/SingleTour/prison1.jpeg', price:120, priceLabel:'price confirmation', title:'Stone Town + Prison Island + Spice Farm', description:'Discover Zanzibar’s heritage through Stone Town, a visit to Prison Island and a stop at a spice farm. This private combination is for at least two guests; confirm the price unit and inclusions before booking.', location:'Stone Town • Prison Island • Spice Farm', features:[{icon:<Landmark size={18}/>,label:'Stone Town'},{icon:<Camera size={18}/>,label:'Prison Island'},{icon:<Store size={18}/>,label:'Spice Farm'}], bookingType:'Private • Minimum 2 people • Price unit confirmation needed' },
  { id:'jozani-rock-salam-cave', badge:'Private', badgeColor:'bg-[#087443]', badgeTextColor:'text-white', duration:'', image:'/SingleTour/jozani1.jpeg', price:120, priceLabel:'price confirmation', title:'Jozani Forest + The Rock Restaurant + Salam Cave', description:'A private day that moves from Jozani’s forest setting to the ocean views around The Rock Restaurant and a swim stop at Salam Cave. For at least two guests; confirm restaurant arrangements and package inclusions before booking.', location:'Jozani • Rock Restaurant • Salam Cave', features:[{icon:<TreePalm size={18}/>,label:'Jozani'},{icon:<Sun size={18}/>,label:'Rock'},{icon:<Waves size={18}/>,label:'Salam Cave'}], bookingType:'Private • Minimum 2 people • Price unit confirmation needed' },
  { id:'salam-maalum-cuza-caves', badge:'Package', badgeColor:'bg-[#087443]', badgeTextColor:'text-white', duration:'', image:'/SingleTour/salamcave1.jpeg', price:120, priceLabel:'per person', title:'Salam Cave + Maalum Cave + Cuza Cave', description:'Visit three distinct cave settings—Salam, Maalum and Cuza—in one outing. A nature-focused package for at least two guests; confirm the booking type and swimming conditions in advance.', location:'Salam Cave • Maalum Cave • Cuza Cave', features:[{icon:<Waves size={18}/>,label:'Salam'},{icon:<Waves size={18}/>,label:'Maalum'},{icon:<Waves size={18}/>,label:'Cuza'}], bookingType:'Minimum 2 people • Type confirmation needed' },
  { id:'fukuchani-spice-stone-town', badge:'Private', badgeColor:'bg-[#087443]', badgeTextColor:'text-white', duration:'', image:'/SingleTour/fukuchani-cave.1.jpeg', price:100, priceLabel:'price confirmation', title:'Fukuchani Cave + Spice Farm + Stone Town', description:'Combine a visit to Fukuchani Cave with Zanzibar’s spice-growing heritage and the historic streets of Stone Town. This private trip is for at least two guests; confirm the price unit and inclusions before booking.', location:'Fukuchani • Spice Farm • Stone Town', features:[{icon:<Waves size={18}/>,label:'Fukuchani'},{icon:<Store size={18}/>,label:'Spice Farm'},{icon:<Landmark size={18}/>,label:'Stone Town'}], bookingType:'Private • Minimum 2 people • Price unit confirmation needed' },
  { id:'stone-town-prison-island', badge:'Private', badgeColor:'bg-[#087443]', badgeTextColor:'text-white', duration:'', image:'/SingleTour/town1.jpeg', price:110, priceLabel:'per person', title:'Stone Town + Prison Island', description:'Explore Stone Town’s heritage and continue by boat to Prison Island, known for its giant tortoises. A private combination for at least two guests.', location:'Stone Town • Prison Island', features:[{icon:<Landmark size={18}/>,label:'Stone Town'},{icon:<Camera size={18}/>,label:'Prison Island'}], bookingType:'Private • Minimum 2 people' },
  { id:'nakupenda-stone-town', badge:'Full-Day Package', badgeColor:'bg-[#087443]', badgeTextColor:'text-white', duration:'', image:'/SingleTour/nakupenda1.jpg', price:110, priceLabel:'price confirmation', title:'Nakupenda Sandbank + Stone Town', description:'Balance time by the sea at Nakupenda Sandbank with a cultural walk through Stone Town. Confirm the booking arrangement and what is included before choosing your date.', location:'Nakupenda • Stone Town', features:[{icon:<Waves size={18}/>,label:'Nakupenda'},{icon:<Landmark size={18}/>,label:'Stone Town'}], bookingType:'Booking condition confirmation needed' },
  { id:'prison-island-nakupenda', badge:'Full-Day Package', badgeColor:'bg-[#087443]', badgeTextColor:'text-white', duration:'', image:'/SingleTour/prison1.jpeg', price:115, priceLabel:'price confirmation', title:'Prison Island + Nakupenda Sandbank', description:'Pair a visit to Prison Island and its giant tortoises with time at Nakupenda Sandbank. Confirm the schedule, boat arrangements and inclusions before booking.', location:'Prison Island • Nakupenda', features:[{icon:<Camera size={18}/>,label:'Prison Island'},{icon:<Waves size={18}/>,label:'Nakupenda'}], bookingType:'Booking condition confirmation needed' },
  { id:'spice-stone-town', badge:'Full-Day Package', badgeColor:'bg-[#087443]', badgeTextColor:'text-white', duration:'', image:'/SingleTour/spice1.jpeg', price:100, priceLabel:'price confirmation', title:'Spice Tour + Stone Town', description:'Discover Zanzibar’s spice traditions, then explore the historic lanes and landmarks of Stone Town. Confirm the final schedule and inclusions when arranging this day trip.', location:'Spice Farm • Stone Town', features:[{icon:<Store size={18}/>,label:'Spice Tour'},{icon:<Landmark size={18}/>,label:'Stone Town'}], bookingType:'Booking condition confirmation needed' },
  { id:'spice-nakupenda', badge:'Full-Day Package', badgeColor:'bg-[#087443]', badgeTextColor:'text-white', duration:'', image:'/SingleTour/nakupenda1.jpg', price:100, priceLabel:'price confirmation', title:'Spice Tour + Nakupenda Sandbank', description:'Bring together two very different island experiences: a look at Zanzibar’s spice heritage and time at Nakupenda Sandbank. Confirm the day’s arrangements and inclusions before booking.', location:'Spice Farm • Nakupenda', features:[{icon:<Store size={18}/>,label:'Spice Tour'},{icon:<Waves size={18}/>,label:'Nakupenda'}], bookingType:'Booking condition confirmation needed' },
  { id:'jozani-spice-farm', badge:'Full-Day Package', badgeColor:'bg-[#087443]', badgeTextColor:'text-white', duration:'', image:'/SingleTour/jozani1.jpeg', price:100, priceLabel:'price confirmation', title:'Jozani Forest + Spice Tour', description:'Explore Jozani Forest and its wildlife, then discover the spices that have shaped Zanzibar’s history. Confirm the itinerary and inclusions for your chosen date.', location:'Jozani • Spice Farm', features:[{icon:<TreePalm size={18}/>,label:'Jozani'},{icon:<Store size={18}/>,label:'Spice Tour'}], bookingType:'Booking condition confirmation needed' },
  { id:'jozani-stone-town', badge:'Full-Day Package', badgeColor:'bg-[#087443]', badgeTextColor:'text-white', duration:'', image:'/SingleTour/jozani1.jpeg', price:100, priceLabel:'price confirmation', title:'Jozani Forest + Stone Town', description:'Pair a nature visit to Jozani Forest with time among Stone Town’s historic streets. A balanced day of wildlife and culture; confirm the schedule and inclusions before booking.', location:'Jozani • Stone Town', features:[{icon:<TreePalm size={18}/>,label:'Jozani'},{icon:<Landmark size={18}/>,label:'Stone Town'}], bookingType:'Booking condition confirmation needed' },
  { id:'deep-sea-fishing-dolphins', badge:'Full-Day Package', badgeColor:'bg-[#087443]', badgeTextColor:'text-white', duration:'', image:'/SingleTour/deep-sea-fishing1.jpg', price:300, priceLabel:'price confirmation', title:'Deep Sea Fishing + Dolphins + Snorkeling', description:'Spend a day on the water combining deep-sea fishing, dolphin watching and snorkeling. Confirm boat capacity, price unit, route and sea conditions with the owner before booking.', location:'Zanzibar Ocean', features:[{icon:<Ship size={18}/>,label:'Fishing'},{icon:<Waves size={18}/>,label:'Dolphins'},{icon:<Waves size={18}/>,label:'Snorkeling'}], bookingType:'Price unit and booking condition confirmation needed' },
  { id:'quad-jetski-kayak-drone', badge:'Adventure', badgeColor:'bg-[#087443]', badgeTextColor:'text-white', duration:'', image:'/SingleTour/quad-biking.1.jpeg', price:200, priceLabel:'for 2 people', title:'Quad Biking + Jet Ski Riding + Glass Kayak with Drone', description:'A high-energy combination of quad biking, Jet Ski riding and a glass kayak experience with drone coverage, listed for two people. Confirm activity locations, timings and what the drone package includes before booking.', location:'Zanzibar Adventure', features:[{icon:<Camera size={18}/>,label:'Quad Biking'},{icon:<Ship size={18}/>,label:'Jet Ski'},{icon:<Waves size={18}/>,label:'Glass Kayak'}], bookingType:'For 2 people' },
  { id:'mnemba-full-day-snorkeling', badge:'Full-Day Package', badgeColor:'bg-[#087443]', badgeTextColor:'text-white', duration:'', image:'/SingleTour/mnemba1.jpeg', price:60, priceLabel:'price confirmation', title:'Full-Day Snorkeling Trip to Mnemba Island + Lunch', description:'Spend a day exploring the waters around Mnemba Island by snorkel, with lunch listed in the package. Confirm the final route, price unit and inclusions before booking.', location:'Mnemba Island', features:[{icon:<Waves size={18}/>,label:'Mnemba'},{icon:<Store size={18}/>,label:'Lunch'}], bookingType:'Price unit and booking condition confirmation needed' }
];

// ==========================================
// 2. COMPONENT KUU
// ==========================================
const FullDayTrips = ({ showAll = true }) => {
  const location = useLocation();
  return (
    <>
    {showAll && (
      <section className="mobile-hero relative h-[460px] w-full overflow-hidden bg-[#10243A] md:h-[560px]">
        <img
          src={heroImages.zanzibarTour}
          alt="Zanzibar coast and island scenery"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#10243A]/85 via-[#10243A]/45 to-[#10243A]/10" />
        <div className="relative z-10 mx-auto flex h-full max-w-[1440px] items-center px-6 md:px-12">
          <div className="max-w-2xl text-white">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#F5B91B]/50 bg-black/20 px-4 py-2 text-xs font-bold tracking-[3px] text-[#F5B91B] backdrop-blur-md">
              <TreePalm size={16} /> FULL-DAY ISLAND EXPERIENCES
            </div>
            <h1 className="mb-5 text-4xl font-bold leading-tight md:text-6xl" style={{ fontFamily: "'Playfair Display', serif" }}>
              Discover More of Zanzibar in a Day
            </h1>
            <p className="mb-8 max-w-xl text-base leading-7 text-white/90 md:text-xl">
              From Stone Town and Jozani Forest to sandbanks, caves and ocean adventures, find a day trip that fits your stay.
            </p>
            <a href="#full-day-package-list" className="inline-flex items-center gap-2 rounded-full bg-[#F5B91B] px-7 py-3.5 font-bold text-[#10243A] shadow-xl transition hover:-translate-y-1 hover:bg-white">
              Explore Day Trips <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>
    )}
    <section className="relative w-full bg-[#fdfbf7] py-20 font-sans overflow-hidden">
      
      {/* Mapambo ya Majani (Palm Shadows) - Nyuma */}
      <div className="absolute top-0 left-0 w-64 h-64 opacity-20 pointer-events-none -translate-x-1/4 -translate-y-1/4" style={{ backgroundImage: `url('https://www.transparentpng.com/thumb/palm-tree/palm-tree-transparent-image-2.png')`, backgroundSize: 'contain', backgroundRepeat: 'no-repeat' }}></div>
      <div className="absolute top-0 right-0 w-64 h-64 opacity-20 pointer-events-none translate-x-1/4 -translate-y-1/4 rotate-45" style={{ backgroundImage: `url('https://www.transparentpng.com/thumb/palm-tree/palm-tree-transparent-image-2.png')`, backgroundSize: 'contain', backgroundRepeat: 'no-repeat' }}></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 opacity-20 pointer-events-none -translate-x-1/4 translate-y-1/4" style={{ backgroundImage: `url('https://www.transparentpng.com/thumb/palm-tree/palm-tree-transparent-image-2.png')`, backgroundSize: 'contain', backgroundRepeat: 'no-repeat' }}></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 opacity-20 pointer-events-none translate-x-1/4 translate-y-1/4 rotate-45" style={{ backgroundImage: `url('https://www.transparentpng.com/thumb/palm-tree/palm-tree-transparent-image-2.png')`, backgroundSize: 'contain', backgroundRepeat: 'no-repeat' }}></div>

      <div id="full-day-package-list" className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
        
        {/* ================= HEADER ================= */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#087443] bg-white text-[#087443] font-bold tracking-widest text-xs md:text-sm mb-6 shadow-sm">
            <TreePalm size={18} className="text-[#087443]" />
            FULL-DAY TRIPS
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#10243A] mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Amazing Full-Day Trip Packages
          </h2>
          
          <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto italic">
            Experience the best of Zanzibar in one unforgettable day.
          </p>

          {/* Wavy Gold Decorative Underline */}
          <div className="flex justify-center mt-6">
             <svg width="160" height="15" viewBox="0 0 160 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 10C35 10 35 5 65 5C95 5 95 10 125 10C140 10 145 7 155 7" stroke="#F5B91B" strokeWidth="4" strokeLinecap="round"/>
             </svg>
          </div>
        </div>

        {/* ================= GRID YA KADI ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {fullDayTripsData.slice(0, showAll ? fullDayTripsData.length : 6).map((trip) => (
            <div 
              key={trip.id} 
              className="home-pop-card group bg-white rounded-2xl overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.06)] hover:shadow-[0_20px_50px_rgba(8,116,67,0.15)] transition-all duration-300 border border-gray-100 flex flex-col hover:-translate-y-2"
            >
              
              {/* Image Area */}
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={trip.image} 
                  alt={trip.title} 
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Badge ya Kushoto Juu */}
                <div className={`absolute top-4 left-4 ${trip.badgeColor} ${trip.badgeTextColor} text-xs font-bold px-4 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg`}>
                  <Star size={12} fill="currentColor" />
                  {trip.badge}
                </div>

                {/* Muda wa Kulia Juu */}
                {trip.duration && <div className="absolute top-4 right-4 bg-[#10243A]/80 backdrop-blur-sm text-white text-xs font-medium px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg">
                  <Clock size={12} />
                  {trip.duration}
                </div>}

                {/* Bei (Price) - Kama Badge ya Njano Yenye Shape */}
                <div className="absolute bottom-4 right-4 bg-[#F5B91B] text-[#10243A] rounded-tl-xl rounded-br-xl rounded-tr-sm rounded-bl-sm shadow-lg p-3 px-4 text-center transform group-hover:scale-105 transition-transform duration-300">
                  {trip.privatePrice ? (
                    <>
                      <span className="text-[9px] uppercase block leading-none mb-1 font-bold">Sharing ${trip.price}/person</span>
                      <span className="text-xl font-extrabold leading-none">Private ${trip.privatePrice}</span>
                      <span className="text-[9px] block leading-none mt-1 font-semibold">Minimum 2 people</span>
                    </>
                  ) : (
                    <>
                      <span className="text-[10px] uppercase block leading-none mb-1 font-bold">Price</span>
                      <span className="text-2xl font-extrabold leading-none">${trip.price}</span>
                      <span className="text-[9px] block leading-none mt-1 font-semibold">{trip.priceLabel}</span>
                    </>
                  )}
                </div>
              </div>

              {/* Content Area */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold text-[#10243A] mb-2 group-hover:text-[#087443] transition-colors line-clamp-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {trip.title}
                </h3>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {trip.description}
                </p>

                {/* Location */}
                <div className="flex items-center gap-1.5 text-sm font-semibold text-[#10243A] mb-6">
                  <MapPin size={16} className="text-[#087443]" />
                  {trip.location}
                </div>

                {/* Features (Icons za Mviringo) */}
                <div className="flex justify-between items-center mb-6 border-t border-b border-gray-100 py-4">
                  {trip.features.map((feature, index) => (
                    <div key={index} className="flex flex-col items-center gap-2">
                      <div className="w-12 h-12 rounded-full bg-[#f0f7f3] text-[#087443] flex items-center justify-center group-hover:bg-[#087443] group-hover:text-white transition-colors duration-300">
                        {feature.icon}
                      </div>
                      <span className="text-[11px] font-semibold text-gray-600 text-center">{feature.label}</span>
                    </div>
                  ))}
                </div>

                {/* Footer: Rating & Button */}
                <div className="mt-auto flex items-center justify-between">
                  <span className="max-w-[55%] text-xs font-semibold leading-4 text-[#087443]">
                    {trip.bookingType || 'Full-day package'}
                  </span>

                  <Link 
                    to={`/full-day-trip/${trip.id}`} 
                    state={{ from: location.pathname }}
                    className="flex items-center gap-2 bg-[#087443] text-white text-sm font-bold px-5 py-2.5 rounded-full hover:bg-green-800 transition-colors group/btn shadow-md"
                  >
                    View Details
                    <ArrowRight size={16} className="transform group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* ================= VIEW ALL BUTTON ================= */}
        {!showAll && <div className="text-center">
          <Link 
            to="/full-package"
            className="inline-flex items-center gap-2 bg-[#087443] text-white font-bold px-8 py-4 rounded-full hover:bg-green-800 transition-all duration-300 shadow-lg shadow-green-900/20"
          >
            View All Full-Day Trips
            <ArrowRight size={18} />
          </Link>
        </div>}

      </div>

      {showAll && (
        <section className="relative z-10 mx-auto mt-20 max-w-[1440px] px-6 md:px-12">
          <div className="mb-10 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#F5B91B]/50 bg-white px-4 py-2 text-xs font-bold tracking-[3px] text-[#087443] shadow-sm">
              <TreePalm size={15} /> A GLIMPSE OF ZANZIBAR
            </span>
            <h2 className="mt-5 text-3xl font-bold text-[#10243A] md:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>
              Find Your Kind of Island Day
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-gray-600">
              Choose between time on the water, a taste of island history, or a closer look at Zanzibar’s natural side.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              {
                title: 'Ocean & Sandbanks',
                description: 'A sandbank escape on Zanzibar’s clear-water coast, with time to enjoy the island scenery.',
                image: '/SingleTour/nakupenda1.jpg',
                tripId: 'stone-town-prison-nakupenda'
              },
              {
                title: 'Stone Town & Heritage',
                description: 'Historic streets, island visits and Zanzibar’s layered past.',
                image: '/SingleTour/town1.jpeg',
                tripId: 'stone-town-prison-island'
              },
              {
                title: 'Forest & Caves',
                description: 'Green forest trails and natural cave settings.',
                image: '/SingleTour/jozani1.jpeg',
                tripId: 'spice-jozani-salam-cave'
              }
            ].map((experience) => (
              <Link
                key={experience.title}
                to={`/full-day-trip/${experience.tripId}`}
                state={{ from: location.pathname }}
                className="group relative h-64 overflow-hidden rounded-2xl shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl md:h-72"
              >
                <img
                  src={experience.image}
                  alt={experience.title}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#10243A]/95 via-[#10243A]/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <h3 className="text-xl font-bold md:text-2xl" style={{ fontFamily: "'Playfair Display', serif" }}>{experience.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/85">{experience.description}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#F5B91B]">
                    Explore this experience <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </section>
    </>
  );
};

export default FullDayTrips;
