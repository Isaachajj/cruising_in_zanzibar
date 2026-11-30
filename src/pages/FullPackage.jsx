// src/components/FullDayTrips.jsx
import { Link } from 'react-router-dom';
import { 
  Star, ArrowRight, Clock, MapPin, 
  Waves, Ship, Camera, TreePalm, 
  Landmark, Sun, Store
} from 'lucide-react';

// ==========================================
// 1. DATA YA FULL-DAY TRIPS
// ==========================================
const fullDayTripsData = [
  { id:'dolphins-snorkeling-starfish', badge:'Sharing', badgeColor:'bg-[#087443]', badgeTextColor:'text-white', duration:'', image:'/SingleTour/dolphins1.jpeg', price:45, priceLabel:'per person', title:'Dolphins Tour + Snorkeling + Starfish Watching', description:'A sharing full-day ocean experience combining dolphins, snorkeling and starfish watching.', location:'Zanzibar Ocean', features:[{icon:<Waves size={18}/>,label:'Dolphins'},{icon:<Waves size={18}/>,label:'Snorkeling'},{icon:<Camera size={18}/>,label:'Starfish'}], bookingType:'Sharing' },
  { id:'stone-town-prison-nakupenda', badge:'Private & Sharing', badgeColor:'bg-[#087443]', badgeTextColor:'text-white', duration:'', image:'/SingleTour/town1.jpeg', price:85, priceLabel:'sharing / person', privatePrice:120, privateLabel:'private', title:'Stone Town + Prison Island + Nakupenda Sandbank', description:'Discover Zanzibar heritage, giant tortoises and a beautiful sandbank in one full-day package.', location:'Stone Town • Prison Island • Nakupenda', features:[{icon:<Landmark size={18}/>,label:'Stone Town'},{icon:<TreePalm size={18}/>,label:'Prison Island'},{icon:<Waves size={18}/>,label:'Nakupenda'}], bookingType:'Sharing $85/person • Private $120 • Minimum 2 people' },
  { id:'jozani-stone-town-prison', badge:'Private', badgeColor:'bg-[#087443]', badgeTextColor:'text-white', duration:'', image:'/SingleTour/jozani1.jpeg', price:145, priceLabel:'per person', title:'Jozani Forest + Stone Town + Prison Island', description:'A private full-day journey through forest wildlife, historic Stone Town and Prison Island.', location:'Jozani • Stone Town • Prison Island', features:[{icon:<TreePalm size={18}/>,label:'Jozani'},{icon:<Landmark size={18}/>,label:'Stone Town'},{icon:<Camera size={18}/>,label:'Prison Island'}], bookingType:'Private • Minimum 2 people' },
  { id:'spice-jozani-salam-cave', badge:'Private', badgeColor:'bg-[#087443]', badgeTextColor:'text-white', duration:'', image:'/SingleTour/spice1.jpeg', price:120, priceLabel:'per person', title:'Spice Farm + Jozani Forest + Salam Cave', description:'Experience Zanzibar spices, forest nature and a natural cave swimming experience in one day.', location:'Spice Farm • Jozani • Salam Cave', features:[{icon:<Store size={18}/>,label:'Spice Farm'},{icon:<TreePalm size={18}/>,label:'Jozani'},{icon:<Waves size={18}/>,label:'Salam Cave'}], bookingType:'Private • Minimum 2 people' },
  { id:'stone-town-prison-spice', badge:'Private', badgeColor:'bg-[#087443]', badgeTextColor:'text-white', duration:'', image:'/SingleTour/prison1.jpeg', price:120, priceLabel:'price confirmation', title:'Stone Town + Prison Island + Spice Farm', description:'A private combination of cultural heritage, historic Prison Island and Zanzibar spice traditions.', location:'Stone Town • Prison Island • Spice Farm', features:[{icon:<Landmark size={18}/>,label:'Stone Town'},{icon:<Camera size={18}/>,label:'Prison Island'},{icon:<Store size={18}/>,label:'Spice Farm'}], bookingType:'Private • Minimum 2 people • Price unit confirmation needed' },
  { id:'jozani-rock-salam-cave', badge:'Private', badgeColor:'bg-[#087443]', badgeTextColor:'text-white', duration:'', image:'/SingleTour/jozani1.jpeg', price:120, priceLabel:'price confirmation', title:'Jozani Forest + The Rock Restaurant + Salam Cave', description:'A private full-day combination of Zanzibar forest, an iconic restaurant and cave swimming.', location:'Jozani • Rock Restaurant • Salam Cave', features:[{icon:<TreePalm size={18}/>,label:'Jozani'},{icon:<Sun size={18}/>,label:'Rock'},{icon:<Waves size={18}/>,label:'Salam Cave'}], bookingType:'Private • Minimum 2 people • Price unit confirmation needed' },
  { id:'salam-maalum-cuza-caves', badge:'Package', badgeColor:'bg-[#087443]', badgeTextColor:'text-white', duration:'', image:'/SingleTour/salamcave1.jpeg', price:120, priceLabel:'per person', title:'Salam Cave + Maalum Cave + Cuza Cave', description:'Explore three distinctive Zanzibar caves and natural swimming settings on a single full-day trip.', location:'Salam Cave • Maalum Cave • Cuza Cave', features:[{icon:<Waves size={18}/>,label:'Salam'},{icon:<Waves size={18}/>,label:'Maalum'},{icon:<Waves size={18}/>,label:'Cuza'}], bookingType:'Minimum 2 people • Type confirmation needed' },
  { id:'fukuchani-spice-stone-town', badge:'Private', badgeColor:'bg-[#087443]', badgeTextColor:'text-white', duration:'', image:'/SingleTour/fukuchani-cave.1.jpeg', price:100, priceLabel:'price confirmation', title:'Fukuchani Cave + Spice Farm + Stone Town', description:'A private combination of Fukuchani Cave, Zanzibar spice culture and historic Stone Town.', location:'Fukuchani • Spice Farm • Stone Town', features:[{icon:<Waves size={18}/>,label:'Fukuchani'},{icon:<Store size={18}/>,label:'Spice Farm'},{icon:<Landmark size={18}/>,label:'Stone Town'}], bookingType:'Private • Minimum 2 people • Price unit confirmation needed' },
  { id:'stone-town-prison-island', badge:'Private', badgeColor:'bg-[#087443]', badgeTextColor:'text-white', duration:'', image:'/SingleTour/town1.jpeg', price:110, priceLabel:'per person', title:'Stone Town + Prison Island', description:'A private heritage and island excursion covering Stone Town and Prison Island.', location:'Stone Town • Prison Island', features:[{icon:<Landmark size={18}/>,label:'Stone Town'},{icon:<Camera size={18}/>,label:'Prison Island'}], bookingType:'Private • Minimum 2 people' },
  { id:'nakupenda-stone-town', badge:'Full-Day Package', badgeColor:'bg-[#087443]', badgeTextColor:'text-white', duration:'', image:'/SingleTour/nakupenda1.jpg', price:110, priceLabel:'price confirmation', title:'Nakupenda Sandbank + Stone Town', description:'Enjoy a sandbank escape together with a cultural visit to Stone Town.', location:'Nakupenda • Stone Town', features:[{icon:<Waves size={18}/>,label:'Nakupenda'},{icon:<Landmark size={18}/>,label:'Stone Town'}], bookingType:'Booking condition confirmation needed' },
  { id:'prison-island-nakupenda', badge:'Full-Day Package', badgeColor:'bg-[#087443]', badgeTextColor:'text-white', duration:'', image:'/SingleTour/prison1.jpeg', price:115, priceLabel:'price confirmation', title:'Prison Island + Nakupenda Sandbank', description:'Combine Prison Island and the peaceful Nakupenda Sandbank in one island adventure.', location:'Prison Island • Nakupenda', features:[{icon:<Camera size={18}/>,label:'Prison Island'},{icon:<Waves size={18}/>,label:'Nakupenda'}], bookingType:'Booking condition confirmation needed' },
  { id:'spice-stone-town', badge:'Full-Day Package', badgeColor:'bg-[#087443]', badgeTextColor:'text-white', duration:'', image:'/SingleTour/spice1.jpeg', price:100, priceLabel:'price confirmation', title:'Spice Tour + Stone Town', description:'Experience Zanzibar spices and heritage in a full-day cultural journey.', location:'Spice Farm • Stone Town', features:[{icon:<Store size={18}/>,label:'Spice Tour'},{icon:<Landmark size={18}/>,label:'Stone Town'}], bookingType:'Booking condition confirmation needed' },
  { id:'spice-nakupenda', badge:'Full-Day Package', badgeColor:'bg-[#087443]', badgeTextColor:'text-white', duration:'', image:'/SingleTour/nakupenda1.jpg', price:100, priceLabel:'price confirmation', title:'Spice Tour + Nakupenda Sandbank', description:'Combine Zanzibar spice culture with a relaxing Nakupenda Sandbank visit.', location:'Spice Farm • Nakupenda', features:[{icon:<Store size={18}/>,label:'Spice Tour'},{icon:<Waves size={18}/>,label:'Nakupenda'}], bookingType:'Booking condition confirmation needed' },
  { id:'jozani-spice-farm', badge:'Full-Day Package', badgeColor:'bg-[#087443]', badgeTextColor:'text-white', duration:'', image:'/SingleTour/jozani1.jpeg', price:100, priceLabel:'price confirmation', title:'Jozani Forest + Spice Tour', description:'Discover forest wildlife and Zanzibar spice traditions in one day.', location:'Jozani • Spice Farm', features:[{icon:<TreePalm size={18}/>,label:'Jozani'},{icon:<Store size={18}/>,label:'Spice Tour'}], bookingType:'Booking condition confirmation needed' },
  { id:'jozani-stone-town', badge:'Full-Day Package', badgeColor:'bg-[#087443]', badgeTextColor:'text-white', duration:'', image:'/SingleTour/jozani1.jpeg', price:100, priceLabel:'price confirmation', title:'Jozani Forest + Stone Town', description:'A nature and cultural full-day trip pairing Jozani Forest with Stone Town.', location:'Jozani • Stone Town', features:[{icon:<TreePalm size={18}/>,label:'Jozani'},{icon:<Landmark size={18}/>,label:'Stone Town'}], bookingType:'Booking condition confirmation needed' },
  { id:'deep-sea-fishing-dolphins', badge:'Full-Day Package', badgeColor:'bg-[#087443]', badgeTextColor:'text-white', duration:'', image:'/SingleTour/deep-sea-fishing1.jpg', price:300, priceLabel:'price confirmation', title:'Deep Sea Fishing + Dolphins + Snorkeling', description:'A full-day ocean package combining deep sea fishing, dolphins and snorkeling.', location:'Zanzibar Ocean', features:[{icon:<Ship size={18}/>,label:'Fishing'},{icon:<Waves size={18}/>,label:'Dolphins'},{icon:<Waves size={18}/>,label:'Snorkeling'}], bookingType:'Price unit and booking condition confirmation needed' },
  { id:'quad-jetski-kayak-drone', badge:'Adventure', badgeColor:'bg-[#087443]', badgeTextColor:'text-white', duration:'', image:'/SingleTour/quad-biking.1.jpeg', price:200, priceLabel:'for 2 people', title:'Quad Biking + Jet Ski Riding + Glass Kayak with Drone', description:'An adventurous full-day package for two people with quad biking, Jet Ski and Glass Kayak with drone.', location:'Zanzibar Adventure', features:[{icon:<Camera size={18}/>,label:'Quad Biking'},{icon:<Ship size={18}/>,label:'Jet Ski'},{icon:<Waves size={18}/>,label:'Glass Kayak'}], bookingType:'For 2 people' },
  { id:'mnemba-full-day-snorkeling', badge:'Full-Day Package', badgeColor:'bg-[#087443]', badgeTextColor:'text-white', duration:'', image:'/SingleTour/mnemba1.jpeg', price:60, priceLabel:'price confirmation', title:'Full-Day Snorkeling Trip to Mnemba Island + Lunch', description:'Spend the day snorkeling at Mnemba Island with lunch included in the combined package.', location:'Mnemba Island', features:[{icon:<Waves size={18}/>,label:'Mnemba'},{icon:<Store size={18}/>,label:'Lunch'}], bookingType:'Price unit and booking condition confirmation needed' }
];

// ==========================================
// 2. COMPONENT KUU
// ==========================================
const FullDayTrips = () => {
  return (
    <section className="relative w-full bg-[#fdfbf7] py-20 font-sans overflow-hidden">
      
      {/* Mapambo ya Majani (Palm Shadows) - Nyuma */}
      <div className="absolute top-0 left-0 w-64 h-64 opacity-20 pointer-events-none -translate-x-1/4 -translate-y-1/4" style={{ backgroundImage: `url('https://www.transparentpng.com/thumb/palm-tree/palm-tree-transparent-image-2.png')`, backgroundSize: 'contain', backgroundRepeat: 'no-repeat' }}></div>
      <div className="absolute top-0 right-0 w-64 h-64 opacity-20 pointer-events-none translate-x-1/4 -translate-y-1/4 rotate-45" style={{ backgroundImage: `url('https://www.transparentpng.com/thumb/palm-tree/palm-tree-transparent-image-2.png')`, backgroundSize: 'contain', backgroundRepeat: 'no-repeat' }}></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 opacity-20 pointer-events-none -translate-x-1/4 translate-y-1/4" style={{ backgroundImage: `url('https://www.transparentpng.com/thumb/palm-tree/palm-tree-transparent-image-2.png')`, backgroundSize: 'contain', backgroundRepeat: 'no-repeat' }}></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 opacity-20 pointer-events-none translate-x-1/4 translate-y-1/4 rotate-45" style={{ backgroundImage: `url('https://www.transparentpng.com/thumb/palm-tree/palm-tree-transparent-image-2.png')`, backgroundSize: 'contain', backgroundRepeat: 'no-repeat' }}></div>

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
        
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
          {fullDayTripsData.map((trip) => (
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
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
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
        <div className="text-center">
          <Link 
            to="/full-package"
            className="inline-flex items-center gap-2 bg-[#087443] text-white font-bold px-8 py-4 rounded-full hover:bg-green-800 transition-all duration-300 shadow-lg shadow-green-900/20"
          >
            View All Full-Day Trips
            <ArrowRight size={18} />
          </Link>
        </div>

      </div>
    </section>
  );
};

export default FullDayTrips;
