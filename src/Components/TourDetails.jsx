// src/pages/TourDetails.jsx
import { useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import BookingReceipt from './BookingReceipt';
import { createBookingReference, formatBookingReceiptMessage } from './bookingReceiptUtils';
import TravelDateInput from './TravelDateInput';
import { useLanguage, translatePhrase } from '../i18n/LanguageContext';
import NotFound from '../pages/NotFound';
import heroImages from '../config/heroImages';
import { 
  MapPin, Clock, Star, Users, Calendar, 
  CheckCircle2, ChevronLeft, ChevronRight, 
  Mail, Heart, ArrowRight,
  ShieldCheck, Headset, Gem, TreePalm, Handshake, Hotel,
  User, Phone
} from 'lucide-react';

// ==========================================
// 1. DATA YA TOURS ZOTE
// ==========================================
const toursData = {
  '1': { id:'1', title:'Dolphins Tour', location:'Zanzibar', price:50, priceUnit:'person', duration:'', group:'Private', age:'Minimum 2 people', description:'Official dolphin tour package. Final itinerary and inclusions are awaiting owner confirmation.', features:['Private tour','Minimum 2 people'], images:['/SingleTour/dolphin2.jpeg','/SingleTour/dolphin3.jpeg'] },
  '2': { id:'2', title:'Snorkeling Mnemba Island', location:'Mnemba Island, Zanzibar', price:75, priceUnit:'person', duration:'', group:'Private', age:'Minimum 2 people', description:'Snorkeling experience at Mnemba Island. Final itinerary and inclusions are awaiting owner confirmation.', features:['Private tour','Minimum 2 people'], images:['/SingleTour/mnnemba2.jpg','/SingleTour/mnemba3.jpg'] },
  '3': { id:'3', title:'Snorkeling Tumbatu Island', location:'Tumbatu Island, Zanzibar', price:50, priceUnit:'person', duration:'', group:'Private', age:'Minimum 2 people', description:'Official Tumbatu Island snorkeling package. Final details are awaiting owner confirmation.', features:['Private tour','Minimum 2 people'], images:['/SingleTour/tumbatu-snorkeling2.jpeg','/SingleTour/tumbatu-snorkeling3.jpeg'] },
  '4': { id:'4', title:'Sunset Cruise', location:'Zanzibar', price:25, priceUnit:'person', duration:'', group:'Sharing', age:'All Ages', description:'Official sharing sunset cruise. Final itinerary and inclusions are awaiting owner confirmation.', features:['Sharing tour'], images:['/SingleTour/sunset-cruise2.jpeg','/SingleTour/sunset-cruise3.jpeg'] },
  '5': { id:'5', title:'Deep Sea Fishing', location:'Indian Ocean, Zanzibar', price:250, priceUnit:'boat', duration:'', group:'Private boat', age:'Maximum 3 people', description:'Official deep sea fishing package by boat. Maximum 3 people.', features:['Per boat','$250 per boat','Maximum 3 people'], images:['/SingleTour/deep-sea-fishing2.jpeg','/SingleTour/deep-sea-fishing3.jpeg'] },
  '6': { id:'6', title:'Local Fishing', location:'Zanzibar', price:150, priceUnit:'boat', duration:'', group:'Private boat', age:'Maximum 4 people', description:'Official local fishing experience by boat. Maximum 4 people.', features:['Per boat','$150 per boat','Maximum 4 people'], images:['/SingleTour/local-fishing2.jpeg','/SingleTour/local-fishing3.jpeg'] },
  '7': { id:'7', title:'Jet Ski', location:'Zanzibar', price:40, priceUnit:'jet ski', duration:'15 Minutes', group:'Private', age:'All Ages', description:'Official Jet Ski experience for 15 minutes.', features:['15-minute ride','Per jet ski'], images:['/SingleTour/jet-ski2.jpg','/SingleTour/jet-ski3.jpeg'] },
  '8': { id:'8', title:'Glass Kayak', location:'Zanzibar', price:70, priceUnit:'package', duration:'', group:'Private', age:'All Ages', description:'Official Glass Kayak experience. Final duration and inclusions are awaiting owner confirmation.', features:['Glass kayak','Final details awaiting confirmation'], images:['/SingleTour/glass-kayak2.jpeg','/SingleTour/glass-kayak3.avif'] },
  '9': { id:'9', title:'Safari Blue', location:'Menai Bay, Zanzibar', price:70, priceUnit:'person', duration:'', group:'Sharing', age:'All Ages', description:'Official sharing Safari Blue ocean adventure. Final itinerary is awaiting owner confirmation.', features:['Sharing tour','Ocean experience'], images:['/SingleTour/safari-blue2.avif','/SingleTour/safari-blue3.avif'] },
  '10': { id:'10', title:'Sea Turtles Aquarium', location:'Zanzibar', price:30, priceUnit:'person', duration:'', group:'Private', age:'Minimum 2 people', description:'Official Sea Turtles Aquarium visit.', features:['Minimum 2 people'], images:['/SingleTour/sea-turtles-aquarium2.jpeg','/SingleTour/sea-turtles-aquarium3.jpeg'] },
  '11': { id:'11', title:'Cuza Cave', location:'Zanzibar', price:75, priceUnit:'package', duration:'', group:'Private', age:'Minimum 2 people', description:'Official private Cuza Cave experience.', features:['Private tour','Minimum 2 people'], images:['/SingleTour/cuza-cave2.jpeg','/SingleTour/cuza-cave3.jpeg'] },
  '12': { id:'12', title:'Maalum Cave', location:'Zanzibar', price:80, priceUnit:'package', duration:'', group:'Private', age:'Minimum 2 people', description:'Official Maalum Cave visit.', features:['Minimum 2 people'], images:['/SingleTour/maalum-cave2.jpg','/SingleTour/maalum-cave3.jpeg'] },
  '13': { id:'13', title:'Salam Cave', location:'Zanzibar', price:75, priceUnit:'person', duration:'', group:'Private', age:'Minimum 2 people', description:'Official private Salam Cave swimming experience.', features:['Private tour','Minimum 2 people'], images:['/SingleTour/salamcave2.jpeg','/SingleTour/salamcave3.webp'] },
  '14': { id:'14', title:'Blue Lagoon', location:'Zanzibar', price:60, priceUnit:'package', duration:'', group:'Private', age:'Minimum 2 people', description:'Official private Blue Lagoon experience.', features:['Private tour','Minimum 2 people'], images:['/SingleTour/blue-lagoon2.jpeg','/SingleTour/blue-lagoon3.webp'] },
  '15': { id:'15', title:'Fukuchani Cave', location:'Zanzibar', price:45, priceUnit:'package', duration:'', group:'Private', age:'Minimum 2 people', description:'Official private Fukuchani Cave experience.', features:['Private tour','Minimum 2 people'], images:['/SingleTour/fukuchani-cave.2.jpg','/SingleTour/fukuchani-cave.3.jpeg'] },
  '16': { id:'16', title:'The Rock Restaurant', location:'Michamvi, Zanzibar', price:60, priceUnit:'person', duration:'', group:'Private', age:'Minimum 2 people', description:'Dining experience at the iconic Rock Restaurant. Minimum 2 people.', features:['Private tour','Minimum 2 people','Official $60 per person price'], images:['/SingleTour/the-rock-restaurant2.jpeg','/SingleTour/the-rock-restaurant3.jpeg'] },
  '17': { id:'17', title:'Kae Funk', location:'Zanzibar', price:60, priceUnit:'package', duration:'', group:'Private', age:'All Ages', description:'Official private Kae Funk experience. Final details are awaiting owner confirmation.', features:['Private tour','Awaiting final details'], images:['/SingleTour/kae-funk.2.jpeg','/SingleTour/kae-funk.3.jpeg'] },
  '18': { id:'18', title:'Jozani Forest', location:'Jozani Forest, Zanzibar', price:80, priceUnit:'package', duration:'', group:'Private', age:'Minimum 2 people', description:'Explore Jozani Forest and the Red Colobus monkey habitat. Minimum 2 people.', features:['Forest experience','Minimum 2 people'], images:['/SingleTour/jozani2.jpeg','/SingleTour/jozani3.jpeg'] },
  '19': { id:'19', title:'Prison Island', location:'Prison Island, Zanzibar', price:90, priceUnit:'package', duration:'', group:'Private / Group', age:'All Ages', description:'Official Prison Island tour to visit the historic island and giant Aldabra tortoises.', features:['Historic island','Giant tortoises'], images:['/SingleTour/prison2.jpeg','/SingleTour/prison3.jpeg'] },
  '20': { id:'20', title:'Stone Town', location:'Stone Town, Zanzibar', price:60, priceUnit:'package', duration:'', group:'Private / Group', age:'All Ages', description:'UNESCO World Heritage walking experience through historic Stone Town alleys, markets and landmarks.', features:['UNESCO heritage','Stone Town walking tour'], images:['/SingleTour/town2.jpg','/SingleTour/town3.jpeg'] },
  '21': { id:'21', title:'Nakupenda Sandbank', location:'Nakupenda, Zanzibar', price:90, priceUnit:'package', duration:'', group:'Private', age:'Minimum 2 people', description:'Official Nakupenda Sandbank experience.', features:['Sandbank','Minimum 2 people'], images:['/SingleTour/nakupenda2.jpeg','/SingleTour/nakupenda3.jpeg'] },
  '22': { id:'22', title:'Quad Biking', location:'Zanzibar', price:120, priceUnit:'quad', duration:'', group:'Private', age:'All Ages', description:'Official Quad Biking experience. Final itinerary is awaiting owner confirmation.', features:['Per quad','Awaiting final details'], images:['/SingleTour/quad-biking.2.jpeg','/SingleTour/quad-biking.3.jpeg'] },
  '23': { id:'23', title:'Day Trips Safari', location:'Zanzibar / Tanzania', price:400, priceUnit:'person', duration:'', group:'Private', age:'All Ages', description:'Official day safari package. Final park, itinerary and inclusions are awaiting owner confirmation.', features:['Per person','Awaiting final details'], images:['/SingleTour/day-trips-safari.2.jpeg','/SingleTour/day-trips-safari3.jpeg'] },
  '24': { id:'24', title:'Airport/Ferry to Hotel Transfer', location:'Zanzibar', price:50, priceUnit:'transfer', duration:'', group:'Private', age:'All Ages', description:'Official transfer service from Zanzibar Airport or ferry terminal to your hotel.', features:['Airport / ferry pickup','Hotel transfer'], images:['/SingleTour/airport-transfer2.avif','/SingleTour/airport-transfer.3.jpeg'] },
  '25': { id:'25', title:'Spice Farm Tour & Swahili Cooking Class', location:'Zanzibar Spice Farms', price:55, priceUnit:'person', duration:'', group:'Existing listing', age:'Awaiting confirmation', description:'Existing tour retained separately for owner confirmation. It is not included in the newly confirmed official tour list.', features:['Not in official list','Awaiting owner confirmation'], images:['/SingleTour/spice 2.jpeg','/SingleTour/spice2.jpeg'] }
};

// ==========================================
// 2. COMPONENT KUU
// ==========================================
const TourDetails = () => {
  const { language } = useLanguage();
  const { id } = useParams();
  const tour = toursData[id];
  const [currentImage, setCurrentImage] = useState(0);
  
  const [formData, setFormData] = useState({
    date: '',
    guests: '1 Person',
    fullName: '',
    email: '',
    phone: '',
    pickup: '',
    specialRequests: ''
  });

  const whatsappNumber = '255653924851';
  const [bookingReference] = useState(() => createBookingReference());
  const [receiptOpen, setReceiptOpen] = useState(false);
  const bookingFormRef = useRef(null);

  if (!tour) {
    return <NotFound />;
  }

  const nextImage = () => setCurrentImage((prev) => (prev + 1) % tour.images.length);
  const prevImage = () => setCurrentImage((prev) => (prev - 1 + tour.images.length) % tour.images.length);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const guestCount = formData.guests === '5+ People' ? null : Number.parseInt(formData.guests, 10);
  const receiptData = {
    reference: bookingReference,
    bookingDate: new Intl.DateTimeFormat(language === 'ru' ? 'ru-RU' : language === 'fr' ? 'fr-FR' : language === 'de' ? 'de-DE' : language === 'it' ? 'it-IT' : 'en-GB', { dateStyle: 'medium' }).format(new Date()),
    category: 'Zanzibar Tour',
    productName: tour.title,
    duration: tour.duration,
    destination: tour.location,
    travelDate: formData.date || 'Flexible / To be confirmed',
    travelers: formData.guests,
    pricePerPerson: tour.price,
    totalEstimated: guestCount ? tour.price * guestCount : null,
    totalLabel: guestCount ? 'Estimated total' : 'Total for 5+ travelers',
    customer: {
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      pickup: formData.pickup || 'Not provided',
      requests: formData.specialRequests || 'None'
    }
  };

  const handleReviewBooking = (event) => {
    event?.preventDefault();
    if (!bookingFormRef.current?.reportValidity()) return;
    setReceiptOpen(true);
  };

  const handleBookWhatsApp = () => {
    const message = encodeURIComponent(formatBookingReceiptMessage(receiptData, language));
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank', 'noopener,noreferrer');
  };

  const handleEmailQuote = () => {
    const subjectLabel = language === 'ru' ? 'Запрос на бронирование' : language === 'fr' ? 'Demande de réservation' : language === 'de' ? 'Buchungsanfrage' : language === 'it' ? 'Richiesta di prenotazione' : 'Booking Request';
    const subject = encodeURIComponent(`${subjectLabel} ${bookingReference} – ${language === 'en' ? tour.title : translatePhrase(tour.title, language)}`);
    const body = encodeURIComponent(formatBookingReceiptMessage(receiptData, language));
    window.location.href = `mailto:cruisinginzanzibar@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen bg-[#fcfdfa] font-sans pb-24">
      
      {/* ================= CSS KEYFRAMES ZA ANIMATION ================= */}
      <style>
        {`
          @keyframes fadeSlideUp {
            0% { opacity: 0; transform: translateY(60px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          @keyframes fadeSlideInRight {
            0% { opacity: 0; transform: translateX(60px); }
            100% { opacity: 1; transform: translateX(0); }
          }
          @keyframes fadeSlideInLeft {
            0% { opacity: 0; transform: translateX(-60px); }
            100% { opacity: 1; transform: translateX(0); }
          }
          @keyframes fadeIn {
            0% { opacity: 0; }
            100% { opacity: 1; }
          }
          .animate-slow-up {
            animation: fadeSlideUp 1.5s ease-out forwards;
          }
          .animate-slow-right {
            animation: fadeSlideInRight 1.5s ease-out forwards;
          }
          .animate-slow-left {
            animation: fadeSlideInLeft 1.5s ease-out forwards;
          }
          .animate-slow-fade {
            animation: fadeIn 2s ease-out forwards;
          }
          @media (max-width: 767px) {
            .animate-slow-left,
            .animate-slow-right {
              animation-name: fadeSlideUp;
            }
          }
        `}
      </style>

      {/* ================= HERO HEADER ================= */}
      <div className="mobile-hero mobile-hero-detail relative w-full h-[300px] md:h-[400px] bg-[#10243A] overflow-hidden flex items-center justify-center">
        <img 
          src={/stone|town|spice/i.test(tour.title) ? heroImages.stoneTown : /jozani|forest/i.test(tour.title) ? heroImages.beachCulture : heroImages.beach}
          alt="Zanzibar" 
          className="mobile-hero-image absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="mobile-hero-overlay absolute inset-0 bg-gradient-to-t from-[#10243A] via-[#10243A]/45 to-[#10243A]/10"></div>
        
        <div className="mobile-hero-content relative z-10 text-center px-4 mt-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#F5B91B]/50 bg-black/30 text-[#F5B91B] font-bold tracking-widest text-xs md:text-sm mb-4 backdrop-blur-sm">
            <MapPin size={14} />
            EXPLORE ZANZIBAR
          </div>
          <h1 className="mobile-hero-title text-4xl md:text-6xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Our <span className="text-[#F5B91B]">Tours</span>
          </h1>
          <p className="mobile-hero-copy text-gray-200 text-sm md:text-base">
            Discover the best tours and experiences in Zanzibar & Tanzania
          </p>
        </div>
      </div>

      {/* ================= TOUR MAIN CARD ================= */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 -mt-10 relative z-20">
        <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden opacity-0 animate-slow-up">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
            
            {/* LEFT: Picha & Gallery (Cols 7) */}
            <div className="lg:col-span-7 p-6 md:p-8">
              
              <div className="inline-flex items-center gap-1.5 bg-[#F5B91B] text-[#10243A] text-xs font-bold px-3 py-1.5 rounded-md mb-4">
                <Star size={12} fill="currentColor" /> Popular Tour
              </div>

              <div className="relative w-full h-[250px] md:h-[350px] rounded-xl overflow-hidden mb-4 group">
                <img 
                  src={tour.images[currentImage]} 
                  alt={tour.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <button onClick={prevImage} className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition">
                  <ChevronLeft size={20} />
                </button>
                <button onClick={nextImage} className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition">
                  <ChevronRight size={20} />
                </button>
              </div>

              <div className="grid grid-cols-4 gap-2">
                {tour.images.map((img, idx) => (
                  <div 
                    key={idx} 
                    onClick={() => setCurrentImage(idx)}
                    className={`relative h-16 md:h-20 rounded-lg overflow-hidden cursor-pointer border-2 transition-all ${currentImage === idx ? 'border-[#087443] scale-105' : 'border-transparent opacity-70 hover:opacity-100'}`}
                  >
                    <img src={img} alt={`${tour.title} photo ${idx + 1}`} loading="lazy" decoding="async" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <h2 className="text-2xl md:text-3xl font-bold text-[#10243A] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {tour.title}
                </h2>
                
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-4">
                  <span className="flex items-center gap-1"><MapPin size={16} className="text-[#087443]" /> {tour.location}</span>
                  <span className="flex items-center gap-1 text-[#087443] font-semibold">Official service</span>
                </div>

                <p className="text-gray-600 leading-relaxed mb-6 text-sm md:text-base">
                  {tour.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                  {tour.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm font-medium text-gray-700">
                      <CheckCircle2 size={18} className="text-[#087443] shrink-0" />
                      {feature}
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-4 text-sm font-semibold text-gray-700 bg-gray-50 p-3 rounded-xl border border-gray-100">
                  {tour.duration && <span className="flex items-center gap-1.5"><Clock size={16} className="text-[#087443]" /> {tour.duration}</span>}
                  <span className="flex items-center gap-1.5"><Users size={16} className="text-[#087443]" /> {tour.group}</span>
                  <span className="flex items-center gap-1.5"><Heart size={16} className="text-[#087443]" /> {tour.age}</span>
                </div>
              </div>
            </div>

            {/* RIGHT: Booking Card */}
            <div className="lg:col-span-5 bg-[#f8fbf9] p-6 md:p-8 border-l border-gray-100 flex flex-col opacity-0 animate-slow-right" style={{ animationDelay: '300ms' }}>
              
              {/* Kichwa cha Booking */}
              <div className="bg-[#087443] rounded-xl p-5 text-center mb-5">
                <h3 className="text-xl font-bold text-white mb-1">Book This Tour</h3>
                <p className="text-xs text-green-100">Secure your spot today!</p>
              </div>

              {/* Muda na Bei */}
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-1.5 text-sm font-semibold text-gray-700">
                  {tour.duration && <><Clock size={16} className="text-[#087443]" /> {tour.duration}</>}
                  {!tour.duration && <span className="text-xs text-gray-500">Duration to be confirmed</span>}
                </div>
                <div className="text-right">
                  <span className="text-3xl font-bold text-[#087443]">${tour.price}.00</span>
                  <span className="text-xs text-gray-500 font-medium"> / {tour.priceUnit}</span>
                </div>
              </div>

              {/* Vitufe vya Meta */}
              <div className="grid grid-cols-3 gap-2 mb-5">
                <div className="flex flex-col items-center justify-center bg-white border border-gray-100 rounded-lg p-2 text-center shadow-sm">
                  <ShieldCheck size={18} className="text-[#087443] mb-1" />
                  <span className="text-[10px] font-bold text-gray-700">Secure</span>
                </div>
                <div className="flex flex-col items-center justify-center bg-white border border-gray-100 rounded-lg p-2 text-center shadow-sm">
                  <Headset size={18} className="text-[#087443] mb-1" />
                  <span className="text-[10px] font-bold text-gray-700">24/7 Support</span>
                </div>
                <div className="flex flex-col items-center justify-center bg-white border border-gray-100 rounded-lg p-2 text-center shadow-sm">
                  <Gem size={18} className="text-[#087443] mb-1" />
                  <span className="text-[10px] font-bold text-gray-700">Licensed</span>
                </div>
              </div>

              {/* Accommodation Info */}
              <div className="flex items-center gap-2 bg-[#F5B91B]/10 border border-[#F5B91B]/30 p-3 rounded-lg mb-5">
                <Hotel size={20} className="text-[#F5B91B]" />
                <span className="text-xs font-semibold text-[#10243A]">Accommodation can be arranged upon request.</span>
              </div>

              {/* FOMU YA BOOKING */}
              <form ref={bookingFormRef} onSubmit={handleReviewBooking} className="space-y-3 mb-5">
                
                {/* Tarehe na Idadi ya Wageni */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="relative">
                    <label htmlFor="tour-date" className="block text-[10px] font-bold text-[#10243A] mb-1 ml-1">Select Date</label>
                    <TravelDateInput id="tour-date" value={formData.date} onDateChange={(date) => setFormData((current) => ({ ...current, date }))} />
                  </div>
                  <div className="relative">
                    <label htmlFor="tour-guests" className="block text-[10px] font-bold text-[#10243A] mb-1 ml-1">Guests</label>
                    <div className="relative">
                      <select 
                        id="tour-guests"
                        name="guests"
                        value={formData.guests}
                        onChange={handleChange}
                        className="w-full pl-10 pr-3 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-[#087443] appearance-none"
                      >
                        <option value="1 Person">1 Person</option>
                        <option value="2 People">2 People</option>
                        <option value="3 People">3 People</option>
                        <option value="4 People">4 People</option>
                        <option value="5+ People">5+ People</option>
                      </select>
                      <Users size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    </div>
                  </div>
                </div>

                {/* Jina, Email, Simu */}
                <div className="relative">
                  <input 
                    id="tour-name" required type="text" name="fullName" value={formData.fullName} onChange={handleChange}
                    aria-label="Full Name"
                    placeholder="Full Name *" 
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-[#087443]"
                  />
                  <User size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                </div>

                <div className="relative">
                  <input 
                    id="tour-email" required type="email" name="email" value={formData.email} onChange={handleChange}
                    aria-label="Email Address"
                    placeholder="Email Address *" 
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-[#087443]"
                  />
                  <Mail size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                </div>

                <div className="relative">
                  <input 
                    id="tour-phone" required type="tel" name="phone" value={formData.phone} onChange={handleChange}
                    aria-label="Phone / WhatsApp"
                    placeholder="Phone / WhatsApp *" 
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-[#087443]"
                  />
                  <Phone size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                </div>

                <div className="relative">
                  <input id="tour-pickup" type="text" name="pickup" value={formData.pickup} onChange={handleChange} placeholder="Hotel / Pickup Location (optional)" aria-label="Hotel / Pickup Location (optional)" className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm focus:border-[#087443] focus:outline-none" />
                  <MapPin size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                </div>

                {/* Special Requests */}
                <div className="relative">
                  <textarea 
                    aria-label="Special Requests (optional)"
                    name="specialRequests" value={formData.specialRequests} onChange={handleChange}
                    rows="2" placeholder="Special Requests (optional)" 
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-[#087443] resize-none"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold py-3.5 rounded-full hover:bg-[#1eb954] transition shadow-lg"
                >
                  <CheckCircle2 size={20} /> Review Booking Receipt
                </button>
              </form>

              <div className="flex items-center gap-4 my-2">
                <div className="flex-grow h-px bg-gray-200"></div>
                <span className="text-xs text-gray-400 font-medium">— or —</span>
                <div className="flex-grow h-px bg-gray-200"></div>
              </div>

              <button type="button" onClick={handleReviewBooking} className="w-full flex items-center justify-center gap-2 bg-white border-2 border-[#087443] text-[#087443] font-bold py-3.5 rounded-full hover:bg-[#087443] hover:text-white transition">
                <Mail size={18} /> Review Email Quote
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ================= TRUST BADGES ================= */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 mt-12 opacity-0 animate-slow-fade" style={{ animationDelay: '600ms' }}>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-wrap justify-between items-center gap-6">
          {[
            { icon: <ShieldCheck size={28} />, title: 'Secure Booking', sub: 'Protected' },
            { icon: <Headset size={28} />, title: '24/7 Support', sub: 'Always Available' },
            { icon: <Gem size={28} />, title: 'Licensed Operator', sub: 'Trusted Local' },
            { icon: <TreePalm size={28} />, title: 'Authentic Zanzibar', sub: 'Experiences' },
            { icon: <Handshake size={28} />, title: 'Best Price', sub: 'Guarantee' }
          ].map((item, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <div className="text-[#087443]">{item.icon}</div>
              <div>
                <h5 className="text-sm font-bold text-[#10243A]">{item.title}</h5>
                <p className="text-xs text-gray-500">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ================= RELATED TOURS ================= */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 mt-16">
        <div className="text-center mb-8">
          <span className="text-[#087443] text-xs font-bold tracking-widest uppercase">MORE AMAZING TOURS</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#10243A] mt-2" style={{ fontFamily: "'Playfair Display', serif" }}>
            Related Tours
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { id: '2', title: 'Snorkeling Mnemba Island', desc: 'Crystal-clear waters, coral reefs & tropical fish', img: '/SingleTour/mnemba1.jpeg' },
            { id: '9', title: 'Safari Blue', desc: 'Dhow sailing, snorkeling & island relaxation', img: '/SingleTour/safari-blue1.jpg' },
            { id: '18', title: 'Jozani Forest', desc: 'Meet red colobus monkeys in lush Zanzibar forest', img: '/SingleTour/jozani1.jpeg' },
            { id: '20', title: 'Stone Town', desc: 'Discover Zanzibar’s history, culture & heritage', img: '/SingleTour/town1.jpeg' },
          ].map((item, idx) => (
            <Link 
              to={`/tour/${item.id}`} 
              key={idx} 
              className={`group relative h-48 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 opacity-0 ${idx % 2 === 0 ? 'animate-slow-left' : 'animate-slow-right'}`}
              style={{ animationDelay: `${idx * 200}ms` }}
            >
              <img src={item.img} alt={item.title} loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 w-full p-4 flex justify-between items-end">
                <div>
                  <h3 className="text-white font-bold text-lg leading-tight mb-1">{item.title}</h3>
                  <p className="text-gray-300 text-xs">{item.desc}</p>
                </div>
                <div className="w-8 h-8 rounded-full bg-[#087443] text-white flex items-center justify-center shrink-0 group-hover:bg-[#F5B91B] group-hover:text-[#10243A] transition-colors">
                  <ArrowRight size={16} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <BookingReceipt open={receiptOpen} receipt={receiptData} onClose={() => setReceiptOpen(false)} onWhatsApp={handleBookWhatsApp} onEmail={handleEmailQuote} />
    </div>
  );
};

export default TourDetails;
