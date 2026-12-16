// src/pages/SafariPackages.jsx
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import BookingReceipt from './BookingReceipt';
import { createBookingReference, formatBookingReceiptMessage } from './bookingReceiptUtils';
import TravelDateInput from './TravelDateInput';
import { useLanguage, translatePhrase } from '../i18n/LanguageContext';
import heroImages from '../config/heroImages';
import { 
  Search, MapPin, Star, Users, CheckCircle2,
  PawPrint, ShieldCheck, Headset, Gem,
  Mail, ArrowRight, CalendarDays, Calendar, User, Phone, Hotel,
  ChevronRight, ChevronLeft, Camera, UserCheck, Compass, X
} from 'lucide-react';

// ==========================================
// 1. DATA YA SAFARI PACKAGES
// ==========================================
const safariCategories = [
  { id: '1', name: 'Tarangire National Park Day Trip', img: '/Tanzania/Tarangire National Park 1.jpeg' },
  { id: '2', name: 'Ngorongoro Crater Day Trip', img: '/Tanzania/Ngorongoro Crater 1.jpeg' },
  { id: '3', name: 'Serval Wildlife & Materuni Waterfalls', img: '/Tanzania/Serval Wildlife & Materuni Waterfalls 1.jpeg' },
  { id: '4', name: 'Tarangire & Ngorongoro Crater Safari', img: '/Tanzania/Tarangire National Park 2.jpeg' },
  { id: '5', name: 'Ngorongoro Crater & Serengeti Safari', img: '/Tanzania/Ngorongoro Crater 2.webp' },
  { id: '6', name: 'Tarangire, Ngorongoro & Serengeti Safari', img: '/Tanzania/Tanzania Northern Circuit Grand Safari 1.webp' },
  { id: '7', name: 'Tanzania Northern Circuit Grand Safari', img: '/Tanzania/Tanzania Northern Circuit Grand Safari 2.jpeg' },
];

const safariData = {
  '1': {
    id: '1', title: 'Tarangire National Park Day Trip', departure: 'Zanzibar', location: 'Zanzibar', price: 960, duration: 'Day Trip', type: 'Safari from Zanzibar', park: 'Tarangire National Park',
    description: 'Discover Tarangire National Park on a wildlife safari from Zanzibar. Experience its famous elephant herds, ancient baobab trees, and diverse African wildlife.',
    highlights: ['Tarangire National Park', 'Elephant herds and baobab trees', 'Flight from Zanzibar'],
    pricingNote: 'Prices depend on the travel period.',
    images: ['/Tanzania/Tarangire National Park 1.jpeg', '/Tanzania/Tarangire National Park 2.jpeg', '/Tanzania/Tarangire National Park 3.jpeg']
  },
  '2': {
    id: '2', title: 'Ngorongoro Crater Day Trip', departure: 'Arusha', location: 'Arusha', price: 1000, duration: 'Day Trip', type: 'Day Trip', park: 'Ngorongoro Crater',
    description: 'Explore the spectacular Ngorongoro Crater, one of Africa’s most remarkable wildlife destinations, with opportunities to encounter diverse wildlife.',
    highlights: ['Ngorongoro Crater', 'Big Five wildlife viewing', 'Crater landscapes'],
    images: ['/Tanzania/Ngorongoro Crater 1.jpeg', '/Tanzania/Ngorongoro Crater 2.webp', '/Tanzania/Ngorongoro Crater 3.jpg']
  },
  '3': {
    id: '3', title: 'Serval Wildlife & Materuni Waterfalls', departure: 'Zanzibar', location: 'Zanzibar', price: 850, duration: '2 Days / 1 Night', type: 'Safari from Zanzibar', park: 'Serval Wildlife & Materuni Waterfalls',
    description: 'Experience Tanzania’s wildlife and natural beauty with a visit to Serval Wildlife and the beautiful Materuni Waterfalls.',
    highlights: ['Serval Wildlife experience', 'Materuni Waterfalls', 'Two-day adventure'],
    images: ['/Tanzania/Serval Wildlife & Materuni Waterfalls 1.jpeg', '/Tanzania/Serval Wildlife & Materuni Waterfalls 2.jpeg', '/Tanzania/Serval Wildlife & Materuni Waterfalls 3.jpeg']
  },
  '4': {
    id: '4', title: 'Tarangire & Ngorongoro Crater Safari', departure: 'Zanzibar', location: 'Zanzibar', price: 1300, duration: '2 Days / 1 Night', type: 'Safari from Zanzibar', park: 'Tarangire National Park & Ngorongoro Crater',
    description: 'Discover two iconic Tanzanian wildlife destinations, Tarangire National Park and the spectacular Ngorongoro Crater.',
    highlights: ['Tarangire National Park', 'Ngorongoro Crater', 'Wildlife game drives'],
    images: ['/Tanzania/Tarangire National Park 1.jpeg', '/Tanzania/Tarangire National Park 2.jpeg', '/Tanzania/Ngorongoro Crater 1.jpeg']
  },
  '5': {
    id: '5', title: 'Ngorongoro Crater & Serengeti Safari', departure: 'Zanzibar', location: 'Zanzibar', price: 1600, duration: '3 Days / 1 Night', type: 'Sharing and Camping Safari', park: 'Ngorongoro Crater & Serengeti National Park',
    description: 'Experience an exciting combination of Ngorongoro Crater and Serengeti National Park on a shared camping safari from Zanzibar.',
    highlights: ['Ngorongoro Crater', 'Serengeti National Park', 'Sharing camping experience'],
    images: ['/Tanzania/Ngorongoro Crater 1.jpeg', '/Tanzania/Ngorongoro Crater 2.webp', '/Tanzania/Serengeti National Park 1.jpeg']
  },
  '6': {
    id: '6', title: 'Tarangire, Ngorongoro & Serengeti Safari', departure: 'Zanzibar', location: 'Zanzibar', price: 2500, duration: '4 Days / 3 Nights', type: 'Private and Lodge Safari', park: 'Tarangire, Ngorongoro & Serengeti',
    description: 'Enjoy a private four-day safari exploring Tarangire National Park, Ngorongoro Crater, and Serengeti National Park with lodge accommodation.',
    highlights: ['Tarangire National Park', 'Ngorongoro Crater', 'Serengeti National Park', 'Private lodge safari'],
    images: ['/Tanzania/Tarangire National Park 1.jpeg', '/Tanzania/Ngorongoro Crater 1.jpeg', '/Tanzania/Serengeti National Park 1.jpeg']
  },
  '7': {
    id: '7', title: 'Tanzania Northern Circuit Grand Safari', departure: 'Zanzibar', location: 'Zanzibar', price: 2800, duration: '5 Days / 4 Nights', type: 'Private and Lodge Safari', park: 'Tarangire, Lake Manyara, Ngorongoro & Serengeti',
    description: 'Explore four of Tanzania’s famous destinations: Tarangire, Lake Manyara, Ngorongoro Crater, and Serengeti National Park.',
    highlights: ['Tarangire National Park', 'Lake Manyara', 'Ngorongoro Crater', 'Serengeti National Park', 'Private lodge safari'],
    images: ['/Tanzania/Tanzania Northern Circuit Grand Safari 1.webp', '/Tanzania/Tanzania Northern Circuit Grand Safari 2.jpeg', '/Tanzania/Tanzania Northern Circuit Grand Safari 3.jpeg']
  },
};

const SAFARI_BOOKING_WHATSAPP = '255653924851';

// ==========================================
// 2. COMPONENT KUU
// ==========================================
const SafariPackages = () => {
  const { language } = useLanguage();
  const { id } = useParams();
  const tour = safariData[id] || safariData['1'];

  const [searchTerm, setSearchTerm] = useState('');
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(null);
  const [bookingReference] = useState(() => createBookingReference());
  const [receiptOpen, setReceiptOpen] = useState(false);
  const [bookingData, setBookingData] = useState({
    date: '',
    travelers: '1 Person',
    fullName: '',
    email: '',
    phone: '',
    pickup: '',
    specialRequests: ''
  });

  useEffect(() => {
    if (activeGalleryIndex === null) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleGalleryKeys = (event) => {
      if (event.key === 'Escape') setActiveGalleryIndex(null);
      if (event.key === 'ArrowRight') setActiveGalleryIndex((current) => (current + 1) % tour.images.length);
      if (event.key === 'ArrowLeft') setActiveGalleryIndex((current) => (current - 1 + tour.images.length) % tour.images.length);
    };
    window.addEventListener('keydown', handleGalleryKeys);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleGalleryKeys);
    };
  }, [activeGalleryIndex, tour.images.length]);

  const handleBookingChange = (event) => {
    setBookingData((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const travelerCount = bookingData.travelers === '5+ People' ? null : Number.parseInt(bookingData.travelers, 10);
  const receiptData = {
    reference: bookingReference,
    bookingDate: new Intl.DateTimeFormat(language === 'ru' ? 'ru-RU' : language === 'fr' ? 'fr-FR' : language === 'de' ? 'de-DE' : language === 'it' ? 'it-IT' : 'en-GB', { dateStyle: 'medium' }).format(new Date()),
    category: 'Tanzania Safari',
    productName: tour.title,
    duration: tour.duration,
    destination: tour.park,
    travelDate: bookingData.date || 'Flexible / To be confirmed',
    travelers: bookingData.travelers,
    pricePerPerson: tour.price,
    pricePerPersonLabel: 'Starting price per person',
    totalEstimated: travelerCount ? tour.price * travelerCount : null,
    totalLabel: travelerCount ? 'Estimated starting total' : 'Total for 5+ travelers',
    customer: {
      fullName: bookingData.fullName,
      email: bookingData.email,
      phone: bookingData.phone,
      pickup: bookingData.pickup || 'Not provided',
      requests: bookingData.specialRequests || 'None'
    }
  };

  const handleReviewBooking = (event) => {
    event.preventDefault();
    setReceiptOpen(true);
  };

  const handleWhatsAppBooking = () => {
    const message = encodeURIComponent(formatBookingReceiptMessage(receiptData, language));
    window.open(`https://wa.me/${SAFARI_BOOKING_WHATSAPP}?text=${message}`, '_blank', 'noopener,noreferrer');
  };

  const handleEmailQuote = () => {
    const subjectLabel = language === 'ru' ? 'Запрос на бронирование' : language === 'fr' ? 'Demande de réservation' : language === 'de' ? 'Buchungsanfrage' : language === 'it' ? 'Richiesta di prenotazione' : 'Booking Request';
    const subject = encodeURIComponent(`${subjectLabel} ${bookingReference} – ${language === 'en' ? tour.title : translatePhrase(tour.title, language)}`);
    const body = encodeURIComponent(formatBookingReceiptMessage(receiptData, language));
    window.location.href = `mailto:cruisinginzanzibar@gmail.com?subject=${subject}&body=${body}`;
  };

  // Pata related tours (zote isipokuwa hii ya sasa)
  const relatedTours = Object.values(safariData).filter(t => t.id !== id).slice(0, 3);

  return (
    <div className="min-h-screen bg-[#fcfdfa] font-sans pb-24">
      
      {/* ================= CSS KEYFRAMES ZA ANIMATION ================= */}
      <style>
        {`
          @keyframes fadeSlideDown {
            0% { opacity: 0; transform: translateY(-40px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          @keyframes fadeSlideUp {
            0% { opacity: 0; transform: translateY(40px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          @keyframes fadeSlideInLeft {
            0% { opacity: 0; transform: translateX(-40px); }
            100% { opacity: 1; transform: translateX(0); }
          }
          @keyframes fadeSlideInRight {
            0% { opacity: 0; transform: translateX(40px); }
            100% { opacity: 1; transform: translateX(0); }
          }
          @keyframes fadeIn {
            0% { opacity: 0; }
            100% { opacity: 1; }
          }
          .animate-hero-text {
            animation: fadeSlideUp 1s ease-out forwards;
          }
          .animate-slide-down {
            animation: fadeSlideDown 1s ease-out forwards;
          }
          .animate-slide-left {
            animation: fadeSlideInLeft 1.2s ease-out forwards;
          }
          .animate-slide-right {
            animation: fadeSlideInRight 1.2s ease-out forwards;
          }
          @media (max-width: 767px) {
            .animate-slide-left, .animate-slide-right { animation-name: fadeSlideUp; }
          }
          .animate-slow-fade {
            animation: fadeIn 2s ease-out forwards;
          }
        `}
      </style>

      {/* ================= 1. HERO SECTION ================= */}
      <div className="mobile-hero mobile-hero-detail relative w-full h-[400px] md:h-[500px] bg-[#10243A] overflow-hidden flex items-center">
        {/* Background Image */}
        <img 
          src={heroImages.safari}
          alt="Tanzania Safari" 
          className="mobile-hero-image absolute inset-0 w-full h-full object-cover"
        />
        {/* Gradient Overlay */}
        <div className="mobile-hero-overlay absolute inset-0 bg-gradient-to-r from-[#10243A]/95 via-[#10243A]/70 to-transparent"></div>
        
        <div className="mobile-hero-content relative z-10 max-w-[1200px] mx-auto px-6 md:px-12 w-full">
          <div className="max-w-2xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#F5B91B]/50 bg-[#10243A]/80 text-[#F5B91B] font-bold tracking-widest text-xs md:text-sm mb-6 backdrop-blur-sm animate-slide-down">
              <PawPrint size={14} />
              EXPLORE TANZANIA
            </div>
            
            {/* Title */}
            <h1 className="mobile-hero-title text-4xl md:text-6xl font-bold text-white mb-4 leading-tight animate-hero-text" style={{ fontFamily: "'Playfair Display', serif", animationDelay: '200ms' }}>
              Our <span className="text-[#F5B91B]">Safari</span> Packages
            </h1>
            
            {/* Subtitle */}
            <p className="mobile-hero-copy text-gray-200 text-base md:text-lg mb-8 max-w-lg animate-hero-text" style={{ animationDelay: '400ms' }}>
              Discover the wild beauty of Tanzania with our carefully crafted safari packages.
            </p>

            {/* Search Bar */}
            <div className="relative max-w-md animate-hero-text" style={{ animationDelay: '600ms' }}>
              <input 
                type="text" 
                placeholder="Search safari packages..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-28 py-3 rounded-full bg-white text-gray-800 text-sm focus:outline-none shadow-lg"
              />
              <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <button className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-[#F5B91B] text-[#10243A] font-bold px-6 py-2 rounded-full text-sm hover:bg-yellow-500 transition-colors">
                Search
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ================= 2. TRUST BADGES BAR ================= */}
      <div className="relative z-20 max-w-[1200px] mx-auto px-4 md:px-8 -mt-8">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-4 flex flex-wrap justify-between items-center gap-4 animate-slide-down" style={{ animationDelay: '800ms' }}>
          {[
            { icon: <PawPrint size={24} />, text: 'Big Five Safaris' },
            { icon: <ShieldCheck size={24} />, text: 'Safe & Reliable' },
            { icon: <Headset size={24} />, text: '24/7 Support' },
            { icon: <Gem size={24} />, text: 'Best Price Guarantee' },
            { icon: <UserCheck size={24} />, text: 'Expert Guides' }
          ].map((item, idx) => (
            <div key={idx} className="flex items-center gap-2 text-sm font-semibold text-[#10243A]">
              <span className="text-[#087443]">{item.icon}</span>
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ================= 3. MAIN CONTENT (Sidebar, Details, Booking) ================= */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT: Sidebar Categories (Cols 3) */}
        <div className="lg:col-span-3 space-y-6 opacity-0 animate-slide-left" style={{ animationDelay: '300ms' }}>
          
          {/* Categories Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="bg-[#10243A] text-white py-3 px-5 flex items-center gap-2">
              <Compass size={18} className="text-[#F5B91B]" />
              <h3 className="font-bold text-sm">Safari Categories</h3>
            </div>
            <div className="p-3 space-y-1">
              {safariCategories.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/safari/${cat.id}`}
                  className={`w-full flex items-center gap-3 p-2 rounded-xl transition-all duration-300 ${
                    id === cat.id
                      ? 'bg-[#087443]/10 border border-[#087443]/20' 
                      : 'hover:bg-gray-50 border border-transparent'
                  }`}
                >
                  <img src={cat.img} alt={cat.name} loading="lazy" decoding="async" className="w-10 h-10 rounded-lg object-cover" />
                  <span className={`text-sm font-semibold ${id === cat.id ? 'text-[#087443]' : 'text-gray-700'}`}>
                    {cat.name}
                  </span>
                  {id === cat.id && <ChevronRight size={16} className="ml-auto text-[#087443]" />}
                </Link>
              ))}
            </div>
          </div>

          {/* CTA Card */}
          <div className="relative rounded-2xl overflow-hidden shadow-lg h-48 group cursor-pointer">
            <img src="https://images.unsplash.com/photo-1519066629447-267fffa62d4b?q=80&w=600&auto=format&fit=crop" alt="Custom Safari" loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <h4 className="font-bold text-lg leading-tight mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>Plan Your Dream Safari</h4>
              <p className="text-xs text-gray-300 mb-3">Let us create a tailor-made safari experience for you.</p>
              <Link to="/contact" className="inline-flex items-center gap-1 bg-[#F5B91B] text-[#10243A] font-bold px-4 py-1.5 rounded-full text-xs hover:bg-yellow-500 transition-colors">
                Contact Us <ArrowRight size={12} />
              </Link>
            </div>
          </div>
        </div>

        {/* MIDDLE: Tour Details (Cols 5) */}
        <div className="lg:col-span-5 flex flex-col space-y-6 opacity-0 animate-slide-right" style={{ animationDelay: '400ms' }}>
          
          <div className="flex h-full w-full flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            {/* Header */}
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
              <MapPin size={16} className="text-[#F5B91B]" /> Departure: {tour.departure}
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-[#10243A] mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
              {tour.title}
            </h2>
            
            {/* Rating & Meta */}
            <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600 mb-4">
              <span className="flex items-center gap-1"><Compass size={16} className="text-[#F5B91B]" /> {tour.type}</span>
              <span className="flex items-center gap-1"><CalendarDays size={16} className="text-[#087443]" /> {tour.duration}</span>
              <span className="flex items-center gap-1"><MapPin size={16} className="text-[#087443]" /> {tour.park}</span>
            </div>

            {/* Description */}
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              {tour.description}
            </p>

            {tour.pricingNote && (
              <p className="-mt-3 mb-6 text-xs font-medium text-gray-500">{tour.pricingNote}</p>
            )}

            {/* Highlights */}
            <div className="mb-6">
              <h4 className="text-lg font-bold text-[#10243A] mb-3 flex items-center gap-2">
                <Star size={18} className="text-[#F5B91B]" /> Tour Highlights
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {tour.highlights.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                    <CheckCircle2 size={16} className="text-[#087443] shrink-0" /> {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Gallery Grid */}
            <div className="grid grid-cols-4 gap-2">
              {tour.images.map((img, idx) => (
                <button key={idx} type="button" onClick={() => setActiveGalleryIndex(idx)} aria-label={`Open ${tour.title} gallery photo ${idx + 1}`} className={`relative block overflow-hidden rounded-lg text-left h-20 ${idx === 0 ? 'col-span-2 row-span-2 h-auto' : ''}`}>
                  <img src={img} alt={`${tour.title} gallery photo ${idx + 1}`} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-500 hover:scale-110" />
                  {idx === 0 && (
                    <span className="absolute inset-0 flex items-center justify-center bg-black/30 transition-colors hover:bg-black/50">
                      <span className="text-white text-xs font-bold flex items-center gap-1"><Camera size={14} /> View Gallery</span>
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT: Booking Card (Cols 4) */}
        <div className="lg:col-span-4 opacity-0 animate-slide-right" style={{ animationDelay: '600ms' }}>
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden sticky top-24">
            
            {/* Booking Card Heading */}
            <div className="bg-[#087443] px-5 py-4 text-center text-white">
              <h3 className="text-lg font-bold">Book This Tour</h3>
              <p className="mt-0.5 text-xs text-green-100">Secure your safari booking</p>
            </div>

            <div className="p-6">
              {/* Price */}
              <div className="text-center mb-4">
                <span className="text-4xl font-bold text-[#10243A]">${tour.price.toLocaleString()}.00</span>
                <span className="text-sm text-gray-500 font-medium"> / person</span>
                <div className="flex items-center justify-center gap-1 text-xs text-gray-500 mt-1">
                  <Compass size={12} className="text-[#087443]" /> {tour.type}
                </div>
              </div>

              {/* Meta Info */}
              <div className="mb-5 grid grid-cols-2 gap-2">
                <div className="flex items-center gap-2 rounded-xl border border-gray-100 bg-gray-50 p-3">
                  <CalendarDays size={17} className="shrink-0 text-[#087443]" />
                  <div><p className="text-[10px] font-semibold uppercase tracking-wide text-gray-400">Duration</p><p className="text-xs font-bold text-gray-700">{tour.duration}</p></div>
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-gray-100 bg-gray-50 p-3">
                  <MapPin size={17} className="shrink-0 text-[#087443]" />
                  <div><p className="text-[10px] font-semibold uppercase tracking-wide text-gray-400">Departure</p><p className="text-xs font-bold text-gray-700">{tour.departure}</p></div>
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-gray-100 bg-gray-50 p-3">
                  <Users size={17} className="shrink-0 text-[#087443]" />
                  <div><p className="text-[10px] font-semibold uppercase tracking-wide text-gray-400">Safari type</p><p className="text-xs font-bold text-gray-700">{tour.type}</p></div>
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-gray-100 bg-gray-50 p-3">
                  <Hotel size={17} className="shrink-0 text-[#087443]" />
                  <div><p className="text-[10px] font-semibold uppercase tracking-wide text-gray-400">Accommodation</p><p className="text-xs font-bold text-gray-700">As per itinerary</p></div>
                </div>
              </div>

              {/* Booking Form */}
              <form onSubmit={handleReviewBooking} className="space-y-3">
                <div>
                  <label htmlFor="safari-travelers" className="mb-1 ml-1 block text-xs font-bold text-[#10243A]">Travelers</label>
                  <div className="relative">
                    <select id="safari-travelers" name="travelers" value={bookingData.travelers} onChange={handleBookingChange} className="w-full appearance-none rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm focus:border-[#087443] focus:outline-none focus:ring-4 focus:ring-green-100">
                      <option value="1 Person">1 Person</option>
                      <option value="2 People">2 People</option>
                      <option value="3 People">3 People</option>
                      <option value="4 People">4 People</option>
                      <option value="5+ People">5+ People</option>
                    </select>
                    <Users size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  </div>
                </div>

                <div className="relative">
                  <input required autoComplete="name" type="text" name="fullName" value={bookingData.fullName} onChange={handleBookingChange} placeholder="Full Name *" aria-label="Full Name" className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm focus:border-[#087443] focus:outline-none focus:ring-4 focus:ring-green-100" />
                  <User size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                </div>
                <div className="relative">
                  <input required autoComplete="email" type="email" name="email" value={bookingData.email} onChange={handleBookingChange} placeholder="Email Address *" aria-label="Email Address" className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm focus:border-[#087443] focus:outline-none focus:ring-4 focus:ring-green-100" />
                  <Mail size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                </div>
                <div className="relative">
                  <input required autoComplete="tel" type="tel" name="phone" value={bookingData.phone} onChange={handleBookingChange} placeholder="Phone / WhatsApp *" aria-label="Phone / WhatsApp" className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm focus:border-[#087443] focus:outline-none focus:ring-4 focus:ring-green-100" />
                  <Phone size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                </div>
                <div className="relative">
                  <input type="text" name="pickup" value={bookingData.pickup} onChange={handleBookingChange} placeholder="Hotel / Pickup Location (optional)" aria-label="Hotel / Pickup Location (optional)" className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm focus:border-[#087443] focus:outline-none focus:ring-4 focus:ring-green-100" />
                  <MapPin size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                </div>
                <div className="relative">
                  <TravelDateInput id="safari-travel-date" value={bookingData.date} onDateChange={(date) => setBookingData((current) => ({ ...current, date }))} />
                  <Calendar size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                </div>
                <textarea name="specialRequests" value={bookingData.specialRequests} onChange={handleBookingChange} rows="2" placeholder="Special requests (optional)" aria-label="Special requests (optional)" className="w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm focus:border-[#087443] focus:outline-none focus:ring-4 focus:ring-green-100" />

                <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#087443] py-3.5 font-bold text-white shadow-lg transition hover:bg-green-800">
                  <CheckCircle2 size={20} /> Review Booking Receipt
                </button>
              </form>

              {/* Bottom Help */}
              <div className="mt-6 bg-[#f0f7f3] p-3 rounded-xl border border-[#087443]/10 flex items-center gap-3">
                <Headset size={24} className="text-[#087443] shrink-0" />
                <div>
                  <h5 className="text-xs font-bold text-[#10243A]">Have Questions?</h5>
                  <a href="https://wa.me/255653924851" className="text-[11px] text-[#087443] font-semibold flex items-center gap-1 hover:underline">
                    Chat with us on WhatsApp <ChevronRight size={12} />
                  </a>
      </div>
              </div>

            </div>
          </div>
        </div>

      </div>
      
      {/* ================= 4. WHY CHOOSE US ================= */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 mt-16 text-center">
         <h2 className="text-2xl font-bold text-[#10243A] mb-8" style={{ fontFamily: "'Playfair Display', serif" }}>
            Why Choose Our Safari Packages?
         </h2>
         <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: <ShieldCheck size={32} />, title: 'Safe Travel', desc: 'Your safety is our priority' },
              { icon: <UserCheck size={32} />, title: 'Expert Guides', desc: 'Local knowledge & experience' },
              { icon: <Gem size={32} />, title: 'Best Value', desc: 'Luxury at affordable prices' },
              { icon: <PawPrint size={32} />, title: 'Wildlife Focus', desc: 'Authentic animal encounters' }
            ].map((item, idx) => (
              <div key={idx} className="flex flex-col items-center p-4">
                <div className="w-14 h-14 rounded-full bg-[#087443]/10 text-[#087443] flex items-center justify-center mb-3">
                  {item.icon}
                </div>
                <h4 className="font-bold text-sm text-[#10243A] mb-1">{item.title}</h4>
                <p className="text-xs text-gray-500">{item.desc}</p>
              </div>
            ))}
         </div>
      </div>

      {/* ================= 5. RELATED TOURS (MPYA) ================= */}
      <div className="related-safari-section max-w-[1200px] mx-auto px-4 md:px-8 mt-20">
        <style>{`
          @media (hover: hover) {
            .related-safari-section .related-all-packages { opacity: 0; visibility: hidden; transition: opacity .2s ease; }
            .related-safari-section:hover .related-all-packages,
            .related-safari-section .related-all-packages:focus-visible { opacity: 1; visibility: visible; }
          }
        `}</style>
        <div className="mb-8 border-b border-gray-200 pb-4 text-center">
          <div>
            <span className="text-[#087443] text-xs font-bold tracking-widest uppercase">MORE SAFARI OPTIONS</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#10243A] mt-2" style={{ fontFamily: "'Playfair Display', serif" }}>
              Related Safaris
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {relatedTours.map((item, idx) => (
            <Link 
              key={item.id} 
              to={`/safari/${item.id}`}
              className={`group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 opacity-0 animate-slide-right`}
              style={{ animationDelay: `${idx * 200}ms` }}
            >
              <div className="relative h-48 overflow-hidden">
                <img src={item.images[0]} alt={item.title} loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute top-4 left-4 bg-[#F5B91B] text-[#10243A] text-xs font-bold px-3 py-1 rounded-md">
                  {item.duration}
                </div>
                <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-md">
                  ${item.price.toLocaleString()}
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-1 text-xs text-gray-500 mb-2">
                  <MapPin size={12} className="text-[#087443]" /> {item.park}
                </div>
                <h3 className="text-lg font-bold text-[#10243A] mb-2 group-hover:text-[#087443] transition-colors line-clamp-1" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {item.title}
                </h3>
                <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
                  <span className="text-xs text-gray-500">{item.type}</span>
                  <span className="text-[#087443] text-sm font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    View Details <ArrowRight size={14} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link to="/packages" className="related-all-packages inline-flex items-center gap-2 rounded-full bg-[#087443] px-6 py-3 font-bold text-white shadow-lg transition-colors hover:bg-green-800">
            View All Packages <ArrowRight size={18} />
          </Link>
        </div>
      </div>

      {activeGalleryIndex !== null && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/90 p-4 sm:p-8" role="dialog" aria-modal="true" aria-label={`${tour.title} photo gallery`} onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveGalleryIndex(null); }}>
          <button type="button" onClick={() => setActiveGalleryIndex(null)} aria-label="Close gallery" className="absolute right-4 top-4 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20">
            <X size={24} />
          </button>
          <button type="button" onClick={() => setActiveGalleryIndex((activeGalleryIndex - 1 + tour.images.length) % tour.images.length)} aria-label="Previous photo" className="absolute left-3 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20 sm:left-8">
            <ChevronLeft size={28} />
          </button>
          <div className="flex max-h-full max-w-5xl flex-col items-center gap-4">
            <img src={tour.images[activeGalleryIndex]} alt={`${tour.title} gallery photo ${activeGalleryIndex + 1}`} className="max-h-[78vh] max-w-full rounded-xl object-contain" />
            <p className="text-sm font-semibold text-white">{activeGalleryIndex + 1} / {tour.images.length}</p>
          </div>
          <button type="button" onClick={() => setActiveGalleryIndex((activeGalleryIndex + 1) % tour.images.length)} aria-label="Next photo" className="absolute right-3 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20 sm:right-8">
            <ChevronRight size={28} />
          </button>
        </div>
      )}

      <BookingReceipt open={receiptOpen} receipt={receiptData} onClose={() => setReceiptOpen(false)} onWhatsApp={handleWhatsAppBooking} onEmail={handleEmailQuote} />
    </div>
  );
};

export default SafariPackages;
