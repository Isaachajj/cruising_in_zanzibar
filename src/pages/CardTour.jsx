// src/components/CardTour.jsx
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Clock, Star, ArrowRight, 
  Waves, Ship, MapPin, Camera, 
  Utensils, Users, TreePalm, Landmark
} from 'lucide-react';
import heroImages from '../config/heroImages';

// Kadi sita za kwanza huonekana homepage; ukurasa wa tours huonyesha orodha yote.
const tours = [
  { id: 1, badge: 'PRIVATE', badgeColor: 'bg-green-600', duration: '', image: '/SingleTour/dolphins1.jpeg', price: 50, priceUnit: 'person', title: 'Dolphins Tour', description: 'Head out on a private boat to look for dolphins along Zanzibar’s coast. This relaxed ocean outing is for two or more guests; the exact schedule and inclusions are confirmed when you book.', tags: [{ icon: <Users size={14} />, text: 'Private' }, { icon: <Users size={14} />, text: 'Minimum 2 people' }], rating: null, reviews: null },
  { id: 2, badge: 'PRIVATE', badgeColor: 'bg-green-600', duration: '', image: '/SingleTour/mnemba1.jpeg', price: 75, priceUnit: 'person', title: 'Snorkeling Mnemba Island', description: 'Explore the reef scenery around Mnemba Island on a private snorkeling outing. Enjoy time on the water and the island’s clear coastal setting; confirm the final schedule and inclusions before booking.', tags: [{ icon: <Waves size={14} />, text: 'Private' }, { icon: <Users size={14} />, text: 'Minimum 2 people' }], rating: null, reviews: null },
  { id: 3, badge: 'PRIVATE', badgeColor: 'bg-blue-600', duration: '', image: '/SingleTour/tumbatu-snorkeling1.jpeg', price: 50, priceUnit: 'person', title: 'Snorkeling Tumbatu Island', description: 'Discover the waters around Tumbatu Island on a private snorkeling outing. Take in the quieter island setting and enjoy time exploring the coast beneath the surface.', tags: [{ icon: <Waves size={14} />, text: 'Private' }, { icon: <Users size={14} />, text: 'Minimum 2 people' }], rating: null, reviews: null },
  { id: 4, badge: 'SHARING', badgeColor: 'bg-rose-600', duration: '', image: '/SingleTour/sunset-cruise1.jpg', price: 25, priceUnit: 'person', title: 'Sunset Cruise', description: 'Set sail as the day cools and watch the Zanzibar shoreline change colour at sunset. Share the boat, feel the ocean breeze and enjoy an easygoing evening on the water.', tags: [{ icon: <Ship size={14} />, text: 'Sharing' }], rating: null, reviews: null },
  { id: 5, badge: 'PRIVATE BOAT', badgeColor: 'bg-slate-700', duration: '', image: '/SingleTour/deep-sea-fishing1.jpg', price: 250, priceUnit: 'boat', title: 'Deep Sea Fishing', description: 'Spend time offshore on a private fishing boat with space for up to three guests. The listed $250 rate is for the boat, making this a small-group outing on the Indian Ocean.', tags: [{ icon: <Ship size={14} />, text: 'Per boat' }, { icon: <Users size={14} />, text: 'Maximum 3 people' }], rating: null, reviews: null },
  { id: 6, badge: 'PRIVATE BOAT', badgeColor: 'bg-teal-700', duration: '', image: '/SingleTour/local-fishing1.jpeg', price: 150, priceUnit: 'boat', title: 'Local Fishing', description: 'Join a private boat trip for a taste of local fishing around Zanzibar. With room for up to four guests, it is a small-group way to spend time on the water.', tags: [{ icon: <Ship size={14} />, text: 'Per boat' }, { icon: <Users size={14} />, text: 'Maximum 4 people' }], rating: null, reviews: null },
  { id: 7, badge: '15 MINUTES', badgeColor: 'bg-cyan-600', duration: '15 Minutes', image: '/SingleTour/jet-ski1.jpeg', price: 40, priceUnit: 'jet ski', title: 'Jet Ski', description: 'Take the controls for a 15-minute Jet Ski ride across Zanzibar’s warm coastal waters. A short, high-energy activity to add to your beach day.', tags: [{ icon: <Waves size={14} />, text: '15-minute ride' }, { icon: <Ship size={14} />, text: 'Per jet ski' }], rating: null, reviews: null },
  { id: 8, badge: 'ACTIVITY', badgeColor: 'bg-sky-700', duration: '', image: '/SingleTour/glass-kayak1.jpeg', price: 70, priceUnit: 'package', title: 'Glass Kayak', description: 'Paddle across Zanzibar’s turquoise water in a glass kayak and watch the sea beneath you as you go. Confirm the activity duration and inclusions when booking.', tags: [{ icon: <Waves size={14} />, text: 'Glass kayak' }], rating: null, reviews: null },
  { id: 9, badge: 'SHARING', badgeColor: 'bg-blue-700', duration: '', image: '/SingleTour/safari-blue1.jpg', price: 70, priceUnit: 'person', title: 'Safari Blue', description: 'Discover the waters of Menai Bay on a shared Safari Blue outing. Enjoy a change of scenery at sea, with Zanzibar’s coast and open water all around you; confirm the final itinerary before booking.', tags: [{ icon: <Ship size={14} />, text: 'Sharing' }, { icon: <Waves size={14} />, text: 'Ocean experience' }], rating: null, reviews: null },
  { id: 10, badge: 'PRIVATE', badgeColor: 'bg-emerald-700', duration: '', image: '/SingleTour/sea-turtles-aquarium1.jpeg', price: 30, priceUnit: 'person', title: 'Sea Turtles Aquarium', description: 'Spend a close-up visit with sea turtles at Zanzibar’s aquarium. This private experience is available for at least two guests and offers an engaging stop for curious travellers.', tags: [{ icon: <Users size={14} />, text: 'Minimum 2 people' }], rating: null, reviews: null },
  { id: 11, badge: 'PRIVATE', badgeColor: 'bg-violet-700', duration: '', image: '/SingleTour/cuza-cave1.jpeg', price: 75, priceUnit: 'package', title: 'Cuza Cave', description: 'Visit Cuza Cave for a refreshing pause in a natural setting. This private outing is for at least two guests; confirm swimming conditions and inclusions when arranging your visit.', tags: [{ icon: <MapPin size={14} />, text: 'Private' }, { icon: <Users size={14} />, text: 'Minimum 2 people' }], rating: null, reviews: null },
  { id: 12, badge: 'CAVE', badgeColor: 'bg-purple-700', duration: '', image: '/SingleTour/maalum-cave1.jpeg', price: 80, priceUnit: 'package', title: 'Maalum Cave', description: 'Visit Maalum Cave and enjoy its distinctive natural pool setting. A calm change of pace from the coast, arranged as a package for at least two guests.', tags: [{ icon: <MapPin size={14} />, text: 'Cave experience' }, { icon: <Users size={14} />, text: 'Minimum 2 people' }], rating: null, reviews: null },
  { id: 13, badge: 'PRIVATE', badgeColor: 'bg-indigo-700', duration: '', image: '/SingleTour/salamcave1.jpeg', price: 75, priceUnit: 'person', title: 'Salam Cave', description: 'Cool off with a swim at Salam Cave, a natural stop with a relaxed feel. The private outing is arranged for at least two guests.', tags: [{ icon: <Waves size={14} />, text: 'Private' }, { icon: <Users size={14} />, text: 'Minimum 2 people' }], rating: null, reviews: null },
  { id: 14, badge: 'PRIVATE', badgeColor: 'bg-cyan-700', duration: '', image: '/SingleTour/blue-lagoon1.jpeg', price: 60, priceUnit: 'package', title: 'Blue Lagoon', description: 'Spend time by Zanzibar’s Blue Lagoon and enjoy the clear coastal setting at an unhurried pace. This private package is for at least two guests.', tags: [{ icon: <Waves size={14} />, text: 'Private' }, { icon: <Users size={14} />, text: 'Minimum 2 people' }], rating: null, reviews: null },
  { id: 15, badge: 'PRIVATE', badgeColor: 'bg-amber-700', duration: '', image: '/SingleTour/fukuchani-cave.1.jpeg', price: 45, priceUnit: 'package', title: 'Fukuchani Cave', description: 'Explore Fukuchani Cave on a private outing and take in a quieter side of Zanzibar’s coast. A nature stop for at least two guests.', tags: [{ icon: <MapPin size={14} />, text: 'Private' }, { icon: <Users size={14} />, text: 'Minimum 2 people' }], rating: null, reviews: null },
  { id: 16, badge: 'PRIVATE', badgeColor: 'bg-amber-800', duration: '', image: '/SingleTour/the-rock-restaurant1.jpeg', price: 60, priceUnit: 'person', title: 'The Rock Restaurant', description: 'Visit The Rock Restaurant, set above the water off Michamvi. Take in its remarkable ocean setting and plan a memorable meal; the listed price is per person and the outing is for at least two guests.', tags: [{ icon: <Utensils size={14} />, text: 'Private' }, { icon: <Users size={14} />, text: 'Minimum 2 people' }], rating: null, reviews: null },
  { id: 17, badge: 'PRIVATE', badgeColor: 'bg-orange-700', duration: '', image: '/SingleTour/kae-funk.1.jpeg', price: 60, priceUnit: 'package', title: 'Kae Funk', description: 'Enjoy a private visit to Kae Funk and make the most of its laid-back Zanzibar atmosphere. Confirm the final experience details and inclusions with the owner before booking.', tags: [{ icon: <Users size={14} />, text: 'Private' }], rating: null, reviews: null },
  { id: 18, badge: 'NATURE', badgeColor: 'bg-emerald-700', duration: '', image: '/SingleTour/jozani1.jpeg', price: 80, priceUnit: 'package', title: 'Jozani Forest', description: 'Walk through Jozani Forest and look out for its red colobus monkeys. This private visit is for at least two guests and offers a rewarding look at Zanzibar’s forest wildlife and greenery.', tags: [{ icon: <TreePalm size={14} />, text: 'Forest experience' }, { icon: <Users size={14} />, text: 'Minimum 2 people' }], rating: null, reviews: null },
  { id: 19, badge: 'ISLAND', badgeColor: 'bg-blue-600', duration: '', image: '/SingleTour/prison1.jpeg', price: 90, priceUnit: 'package', title: 'Prison Island', description: 'Take a boat to historic Prison Island and encounter its famous giant Aldabra tortoises. Enjoy the island setting and discover one of Zanzibar’s best-known day-trip destinations.', tags: [{ icon: <Landmark size={14} />, text: 'Historic island' }, { icon: <TreePalm size={14} />, text: 'Giant tortoises' }], rating: null, reviews: null },
  { id: 20, badge: 'CULTURAL', badgeColor: 'bg-yellow-600', duration: '', image: '/SingleTour/town1.jpeg', price: 60, priceUnit: 'package', title: 'Stone Town', description: 'Wander Stone Town’s narrow lanes, lively markets and carved doorways while discovering the island’s layered Swahili heritage. This walking experience brings Zanzibar’s history to life street by street.', tags: [{ icon: <Landmark size={14} />, text: 'UNESCO heritage' }, { icon: <MapPin size={14} />, text: 'Stone Town' }], rating: null, reviews: null },
  { id: 21, badge: 'SANDBANK', badgeColor: 'bg-cyan-600', duration: '', image: '/SingleTour/nakupenda1.jpg', price: 90, priceUnit: 'package', title: 'Nakupenda Sandbank', description: 'Escape to Nakupenda’s bright sandbank and spend time beside the clear Indian Ocean. This package is for at least two guests; confirm the final schedule and inclusions when booking.', tags: [{ icon: <Waves size={14} />, text: 'Sandbank' }, { icon: <Users size={14} />, text: 'Minimum 2 people' }], rating: null, reviews: null },
  { id: 22, badge: 'ADVENTURE', badgeColor: 'bg-orange-600', duration: '', image: '/SingleTour/quad-biking.1.jpeg', price: 120, priceUnit: 'quad', title: 'Quad Biking', description: 'Explore Zanzibar on four wheels and enjoy an adventurous way to see the island beyond the shoreline. The listed price is per quad; confirm the route and riding requirements before setting off.', tags: [{ icon: <MapPin size={14} />, text: 'Per quad' }], rating: null, reviews: null },
  { id: 23, badge: 'DAY TRIP', badgeColor: 'bg-emerald-800', duration: '', image: '/SingleTour/day-trips-safari1.jpeg', price: 400, priceUnit: 'person', title: 'Day Trips Safari', description: 'Turn your Zanzibar stay into a mainland wildlife adventure. The safari park, travel plan and inclusions are confirmed with the owner before booking so the trip matches your dates.', tags: [{ icon: <TreePalm size={14} />, text: 'Safari' }], rating: null, reviews: null },
  { id: 24, badge: 'TRANSFER', badgeColor: 'bg-slate-700', duration: '', image: '/SingleTour/airport-transfer.1.jpeg', price: 50, priceUnit: 'transfer', title: 'Airport/Ferry to Hotel Transfer', description: 'Start your stay with a direct ride from Zanzibar Airport or the ferry terminal to your hotel. Share your arrival details and accommodation when booking so pickup can be arranged.', tags: [{ icon: <MapPin size={14} />, text: 'Airport / ferry' }, { icon: <Users size={14} />, text: 'Hotel transfer' }], rating: null, reviews: null },
  { id: 25, badge: 'AWAITING CONFIRMATION', badgeColor: 'bg-gray-600', duration: '', image: '/SingleTour/spice1.jpeg', price: 55, priceUnit: 'person', title: 'Spice Farm Tour & Swahili Cooking Class', description: 'Explore Zanzibar’s spice-growing heritage and Swahili food traditions through a farm visit and cooking class. Confirm the available date, itinerary and inclusions with the owner before booking.', tags: [{ icon: <TreePalm size={14} />, text: 'Awaiting confirmation' }], rating: null, reviews: null }
];

const CardTour = ({ showHero = true, showAll = true }) => {
  const heroSlide = { image: heroImages.zanzibarTour, title: 'Zanzibar Island Adventures', subtitle: 'Snorkeling, beaches, culture and unforgettable ocean experiences' };

  useEffect(() => {
    const elements = document.querySelectorAll('[data-tour-reveal]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('tour-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style>{`
        [data-tour-reveal] { opacity: 0; transform: translateY(36px); }
        [data-tour-reveal].tour-visible { opacity: 1; transform: none; transition: opacity .8s ease, transform .8s cubic-bezier(.22,.68,.22,1); }
        .tour-visible[data-delay='1'] { transition-delay: .08s; }
        .tour-visible[data-delay='2'] { transition-delay: .16s; }
        .tour-visible[data-delay='3'] { transition-delay: .24s; }
        .tour-visible[data-delay='4'] { transition-delay: .32s; }
        @keyframes tourHeroText { from { opacity: 0; transform: translateY(28px); } to { opacity: 1; transform: none; } }
        .tour-hero-text { animation: tourHeroText 1.1s ease-out both; }
        @media (prefers-reduced-motion: reduce) { [data-tour-reveal], [data-tour-reveal].tour-visible { opacity: 1 !important; transform: none !important; transition: none !important; } }
      `}</style>

      {showHero && (
        <section className="mobile-hero mobile-hero-slider relative h-[520px] md:h-[620px] w-full overflow-hidden bg-[#10243A]">
          <img src={heroSlide.image} alt="" aria-hidden="true" className="mobile-hero-image absolute inset-0 h-full w-full object-cover" />
          <div className="mobile-hero-overlay absolute inset-0 bg-gradient-to-r from-[#10243A]/85 via-[#10243A]/35 to-transparent" />
          <div className="mobile-hero-content tour-hero-text absolute inset-0 z-10 flex items-center px-6 md:px-12">
            <div className="mx-auto w-full max-w-[1440px]">
              <div className="max-w-2xl text-white">
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/40 bg-black/20 px-4 py-2 text-xs font-bold tracking-[3px] text-[#F5B91B] backdrop-blur-md"><TreePalm size={16} /> ZANZIBAR TOURS</div>
                <h1 className="mobile-hero-title mb-5 text-4xl font-bold leading-tight md:text-6xl lg:text-7xl" style={{ fontFamily: "'Playfair Display', serif" }}>{heroSlide.title}</h1>
                <p className="mobile-hero-copy mb-8 max-w-xl text-base leading-7 text-white/90 md:text-xl">{heroSlide.subtitle}</p>
                <Link to="/contact" className="mobile-hero-cta inline-flex items-center gap-2 rounded-full bg-[#F5B91B] px-8 py-4 font-bold text-[#10243A] shadow-xl transition hover:-translate-y-1 hover:bg-white">Book Your Tour <ArrowRight size={18} /></Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Mapambo ya Majani (Palm Leaves) */}
      <div className="absolute top-0 left-0 w-40 h-40 bg-[url('https://www.transparentpng.com/thumb/palm-tree/palm-tree-transparent-image-2.png')] bg-no-repeat bg-contain opacity-20 -rotate-12 -translate-x-10 -translate-y-10 pointer-events-none"></div>
      <div className="tour-palm-right absolute top-0 right-0 w-40 h-40 bg-[url('https://www.transparentpng.com/thumb/palm-tree/palm-tree-transparent-image-2.png')] bg-no-repeat bg-contain opacity-20 rotate-12 translate-x-10 -translate-y-10 pointer-events-none"></div>

      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        
        {/* Kichwa cha Sehemu */}
        <div className="text-center mb-16 relative z-10" data-tour-reveal>
          
          {/* Badge ya Juu */}
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-yellow-200 bg-yellow-50 text-[#1b5e36] font-bold tracking-widest text-sm mb-6">
            <TreePalm size={18} className="text-[#1b5e36]" />
            EXPLORE ZANZIBAR
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-[#0f172a] mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Unforgettable Zanzibar Experiences
          </h2>
          
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover the magic of the Spice Island with our handpicked tours
          </p>

          {/* Mstari wa Mapambo (Wavy lines) */}
          <div className="flex justify-center mt-6">
            <svg width="120" height="20" viewBox="0 0 120 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 10C20 10 20 20 40 20C60 20 60 0 80 0C100 0 100 10 120 10" stroke="#f5b014" strokeWidth="3" strokeLinecap="round"/>
            </svg>
          </div>
        </div>

        {/* Group inayoshikilia kadi na kitufe ili hover ifanye kazi kwa wote */}
        <div className="group">
          
          {/* Grid ya Kadi (Cards) - 6 kwa jumla */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tours.slice(0, showAll ? tours.length : 6).map((tour, index) => (
              <div data-tour-reveal data-delay={(index % 3) + 1} 
                key={tour.id} 
                className="home-pop-shell home-pop-card group/card bg-white rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.15)] transition-all duration-300 border border-gray-100 flex flex-col hover:-translate-y-2"
              >
                
                {/* Sehemu ya Picha */}
                <div className="relative h-60 overflow-hidden">
                  <img 
                    src={tour.image} 
                    alt={tour.title} 
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-110"
                  />
                  
                  {/* Badge ya Kushoto Juu */}
                  <div className={`absolute top-4 left-4 ${tour.badgeColor} text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-md`}>
                    <Star size={12} fill="currentColor" />
                    {tour.badge}
                  </div>

                  {/* Muda wa Kulia Juu */}
                  {tour.duration && <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm text-white text-xs font-medium px-3 py-1.5 rounded-full flex items-center gap-1.5">
                    <Clock size={12} />
                    {tour.duration}
                  </div>}

                  {/* Bei (Price) */}
                  <div className="absolute bottom-4 right-4 bg-white rounded-lg shadow-lg p-2 px-3 text-center">
                    <span className="text-[10px] text-gray-500 uppercase block leading-none mb-0.5">From</span>
                    <span className="text-xl font-bold text-[#1b5e36] leading-none">${tour.price}</span>
                    <span className="text-[10px] text-gray-500 block leading-none mt-0.5">/ {tour.priceUnit}</span>
                  </div>
                </div>

                {/* Sehemu ya Maudhui (Content) */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-[#0f172a] mb-2 group-hover/card:text-[#1b5e36] transition-colors line-clamp-1" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {tour.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {tour.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {tour.tags.map((tag, index) => (
                      <span key={index} className="flex items-center gap-1 bg-green-50 text-[#1b5e36] text-[11px] font-semibold px-2.5 py-1 rounded-md border border-green-100">
                        {tag.icon}
                        {tag.text}
                      </span>
                    ))}
                  </div>

                  {/* Sehemu ya Chini: Rating na Kitufe */}
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
                    {tour.rating ? (
                      <div className="flex items-center gap-1 text-sm font-semibold text-gray-700">
                        <Star size={16} className="text-yellow-500" fill="currentColor" />
                        <span>{tour.rating}</span>
                        <span className="text-gray-400 font-normal text-xs">({tour.reviews} reviews)</span>
                      </div>
                    ) : (
                      <div className="flex flex-col gap-1" aria-label="Tour highlights">
                        <span className="flex items-center gap-0.5 text-amber-400" aria-hidden="true">
                          {Array.from({ length: 5 }, (_, starIndex) => <Star key={starIndex} size={13} fill="currentColor" />)}
                        </span>
                        <span className="text-[10px] font-medium text-gray-500">Tour highlights</span>
                      </div>
                    )}

                    <Link 
                      to={`/tour/${tour.id}`} 
                      className="flex items-center gap-1 bg-[#1b5e36] text-white text-sm font-semibold px-4 py-2 rounded-full hover:bg-green-800 transition-colors group/btn"
                    >
                      View Tour
                      <ArrowRight size={16} className="transform group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>

              </div>
            ))}
          </div>

          {!showAll && <div className="flex justify-center mt-12">
            <Link 
              to="/card-tour"
              className="inline-flex items-center gap-2 bg-transparent border-2 border-[#1b5e36] text-[#1b5e36] font-bold px-8 py-3 rounded-full hover:bg-[#1b5e36] hover:text-white transition-all duration-300"
            >
              View All Zanzibar Tours
              <ArrowRight size={18} />
            </Link>
          </div>}
          
        </div>

      </div>

      {/* ================= ZANZIBAR DESTINATIONS ================= */}
      {showAll && <section className="mt-20 w-full border-y border-[#087443]/10 bg-[#f5f8f4] py-20">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12">
          <div className="mb-12 text-center" data-tour-reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#087443]/10 px-4 py-2 text-xs font-bold tracking-[3px] text-[#087443]">
              <MapPin size={15} /> DESTINATIONS
            </span>
            <h2 className="mt-5 text-3xl font-bold text-[#10243A] md:text-5xl" style={{ fontFamily: "'Playfair Display', serif" }}>
              Where We Take You in Zanzibar
            </h2>
            <p className="mt-4 text-gray-600 md:text-lg">
              Explore the island&apos;s most beautiful and iconic locations
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { name: 'Nungwi Beach', desc: 'Pristine white sand & crystal waters', image: '/Trip/kendwa.jpeg', icon: '🏖️' },
              { name: 'Stone Town', desc: 'UNESCO World Heritage Site', image: '/Trip/stonetown.jpeg', icon: '🏛️' },
              { name: 'Mnemba Island', desc: 'Dolphin watching & snorkeling', image: '/Trip/mnemba.jpeg', icon: '🐬' },
              { name: 'Jozani Forest', desc: 'Home to red colobus monkeys', image: '/Trip/jozani.webp', icon: '🐒' },
              { name: 'Prison Island', desc: 'Giant tortoise sanctuary', image: '/Trip/prisonIland.jpg', icon: '🐢' },
              { name: 'Kendwa Beach', desc: 'Famous full moon parties', image: '/Trip/kendwa.jpeg', icon: '🌅' },
              { name: 'Spice Farms', desc: 'Aromatic spice tours', image: '/Trip/stonetown.jpeg', icon: '🌿' },
              { name: 'Nakupenda', desc: 'Stunning sandbank paradise', image: '/Trip/paje.jpeg', icon: '🏝️' }
            ].map((destination, index) => (
              <Link
                key={destination.name}
                to="/destination"
                className="home-pop-card group relative h-[270px] overflow-hidden rounded-2xl shadow-md transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
                data-tour-reveal
                data-delay={(index % 4) + 1}
              >
                <img src={destination.image} alt={destination.name} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#10243A]/95 via-[#10243A]/25 to-transparent" />
                <div className="absolute left-4 top-4 text-2xl drop-shadow-lg" aria-hidden="true">{destination.icon}</div>
                <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                  <h3 className="text-xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>{destination.name}</h3>
                  <p className="mt-1 text-sm text-white/80">{destination.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>}
    </>
  );
};

export default CardTour;
