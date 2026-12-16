// src/pages/FullPackageDetails.jsx
import { useCallback, useState, useEffect, useRef } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import BookingReceipt from '../Components/BookingReceipt';
import { createBookingReference, formatBookingReceiptMessage } from '../Components/bookingReceiptUtils';
import TravelDateInput from '../Components/TravelDateInput';
import { useLanguage, translatePhrase } from '../i18n/LanguageContext';
import heroAssets from '../config/heroImages';
import { 
  ChevronLeft, ChevronRight, Play, Pause, MapPin, Clock, Star, 
  ArrowLeft, CheckCircle2, XCircle, CalendarDays,
  Users, Camera, Ship, Waves, Sun, Landmark, Utensils, Info, Store, User, Mail, Phone
} from 'lucide-react';

// ==========================================
// 1. DATA YA FULL-DAY TRIPS ZOTE
// ==========================================
const allTripsData = {
  'dolphins-snorkeling-starfish': { id:'dolphins-snorkeling-starfish', title:'Dolphins Tour + Snorkeling + Starfish Watching', duration:'', price:45, groupType:'Sharing', startingLocation:'Zanzibar Ocean', description:'Spend a day on Zanzibar’s waters with three ocean experiences in one outing: look for dolphins, explore underwater by snorkel and watch for starfish in shallow coastal areas. This is a shared trip; confirm the day’s route and conditions when booking.', heroImage:'/SingleTour/dolphins-snorkeling-starfish.jpg', destinations:[{id:1,name:'Dolphins Tour',location:'Zanzibar Ocean',description:'Join the dolphin experience in Zanzibar waters.',highlights:['Dolphin experience','Ocean views'],image:'/SingleTour/dolphins1.jpeg'},{id:2,name:'Snorkeling',location:'Zanzibar Ocean',description:'Enjoy snorkeling at an appropriate local snorkeling area.',highlights:['Snorkeling','Marine scenery'],image:'/SingleTour/mnemba1.jpeg'},{id:3,name:'Starfish Watching',location:'Zanzibar Sandbank',description:'See starfish in shallow coastal waters.',highlights:['Starfish viewing','Shallow water'],image:'/SingleTour/kizimkazi1.jpeg'}], itinerary:[], included:[], notIncluded:[], gallery:['/SingleTour/dolphins2.jpeg','/SingleTour/dolphin3.jpeg','/SingleTour/mnnemba2.jpg','/SingleTour/mnemba3.jpg'] },
  'stone-town-prison-nakupenda': { id:'stone-town-prison-nakupenda', title:'Stone Town + Prison Island + Nakupenda Sandbank', duration:'', price:85, privatePrice:120, groupType:'Sharing / Private • Minimum 2 people', startingLocation:'Zanzibar', description:'Pair Zanzibar’s history with an easy island escape: explore Stone Town, visit Prison Island and finish at Nakupenda Sandbank. Choose a shared trip at $85 per person or a private option at $120 for a minimum of two guests.', heroImage:'/SingleTour/stone-town-prison-nakupenda.jpg', destinations:[{id:1,name:'Stone Town',location:'Stone Town',description:'Explore Zanzibar heritage, streets and historic architecture.',highlights:['Historic streets','Culture'],image:'/SingleTour/town1.jpeg'},{id:2,name:'Prison Island',location:'Prison Island',description:'Visit the island known for giant Aldabra tortoises and history.',highlights:['Historic island','Tortoises'],image:'/SingleTour/prison1.jpeg'},{id:3,name:'Nakupenda Sandbank',location:'Nakupenda',description:'Relax on a beautiful sandbank in clear Zanzibar waters.',highlights:['White sand','Ocean views'],image:'/SingleTour/nakupenda1.jpg'}], itinerary:[], included:[], notIncluded:[], gallery:['/SingleTour/town2.jpg','/SingleTour/town3.jpeg','/SingleTour/prison2.jpeg','/SingleTour/prison3.jpeg','/SingleTour/nakupenda2.jpeg','/SingleTour/nakupenda3.jpeg'] },
  'jozani-stone-town-prison': { id:'jozani-stone-town-prison', title:'Jozani Forest + Stone Town + Prison Island', duration:'', price:145, groupType:'Private • Minimum 2 people', startingLocation:'Zanzibar', description:'A private day combining three sides of Zanzibar: forest wildlife at Jozani, heritage streets in Stone Town and a visit to Prison Island. Designed for at least two guests; confirm the route and timing before booking.', heroImage:'/SingleTour/jozani-stone-town-prison.jpg', destinations:[{id:1,name:'Jozani Forest',location:'Jozani',description:'Explore Zanzibar forest and its natural wildlife.',highlights:['Red colobus monkeys','Mangrove nature'],image:'/SingleTour/jozani1.jpeg'},{id:2,name:'Stone Town',location:'Stone Town',description:'Discover Zanzibar history and UNESCO heritage streets.',highlights:['Heritage','Architecture'],image:'/SingleTour/town1.jpeg'},{id:3,name:'Prison Island',location:'Prison Island',description:'Visit historic Prison Island and its giant tortoises.',highlights:['Tortoises','Historic island'],image:'/SingleTour/prison1.jpeg'}], itinerary:[], included:[], notIncluded:[], gallery:['/SingleTour/jozani2.jpeg','/SingleTour/jozani3.jpeg','/SingleTour/town2.jpg','/SingleTour/town3.jpeg','/SingleTour/prison2.jpeg','/SingleTour/prison3.jpeg'] },
  'spice-jozani-salam-cave': { id:'spice-jozani-salam-cave', title:'Spice Farm + Jozani Forest + Salam Cave', duration:'', price:120, groupType:'Private • Minimum 2 people', startingLocation:'Zanzibar', description:'Explore Zanzibar’s spice heritage, the greenery of Jozani Forest and the natural swimming setting at Salam Cave in one private day. This package is for at least two guests.', heroImage:'/SingleTour/spice-jozani-salam-cave.jpg', destinations:[{id:1,name:'Spice Farm',location:'Zanzibar Spice Farms',description:'Discover aromatic Zanzibar spices.',highlights:['Spices','Farm walk'],image:'/SingleTour/spice1.jpeg'},{id:2,name:'Jozani Forest',location:'Jozani',description:'Explore the forest and natural wildlife.',highlights:['Forest','Wildlife'],image:'/SingleTour/jozani1.jpeg'},{id:3,name:'Salam Cave',location:'Zanzibar',description:'Visit the natural cave swimming experience.',highlights:['Cave','Swimming'],image:'/SingleTour/salamcave1.jpeg'}], itinerary:[], included:[], notIncluded:[], gallery:['/SingleTour/spice 2.jpeg','/SingleTour/spice2.jpeg','/SingleTour/jozani2.jpeg','/SingleTour/jozani3.jpeg','/SingleTour/salamcave2.jpeg','/SingleTour/salamcave3.webp'] },
  'stone-town-prison-spice': { id:'stone-town-prison-spice', title:'Stone Town + Prison Island + Spice Farm', duration:'', price:120, groupType:'Private • Minimum 2 people • Price unit confirmation needed', startingLocation:'Zanzibar', description:'Discover Zanzibar’s heritage through Stone Town, a visit to Prison Island and a stop at a spice farm. This private combination is for at least two guests; confirm the price unit and inclusions before booking.', heroImage:'/SingleTour/stone-town-prison-spice.jpg', destinations:[{id:1,name:'Stone Town',location:'Stone Town',description:'Explore historic Stone Town.',highlights:['Heritage','Markets'],image:'/SingleTour/town1.jpeg'},{id:2,name:'Prison Island',location:'Prison Island',description:'Visit Prison Island and giant tortoises.',highlights:['Island','Tortoises'],image:'/SingleTour/prison1.jpeg'},{id:3,name:'Spice Farm',location:'Zanzibar Spice Farms',description:'Discover Zanzibar spices and traditions.',highlights:['Spices','Farm'],image:'/SingleTour/spice1.jpeg'}], itinerary:[], included:[], notIncluded:[], gallery:['/SingleTour/town2.jpg','/SingleTour/town3.jpeg','/SingleTour/prison2.jpeg','/SingleTour/prison3.jpeg','/SingleTour/spice 2.jpeg','/SingleTour/spice2.jpeg'] },
  'jozani-rock-salam-cave': { id:'jozani-rock-salam-cave', title:'Jozani Forest + The Rock Restaurant + Salam Cave', duration:'', price:120, groupType:'Private • Minimum 2 people • Price unit confirmation needed', startingLocation:'Zanzibar', description:'A private day that moves from Jozani’s forest setting to the ocean views around The Rock Restaurant and a swim stop at Salam Cave. For at least two guests; confirm restaurant arrangements and package inclusions before booking.', heroImage:'/SingleTour/jozani-rock-salam-cave.jpg', destinations:[{id:1,name:'Jozani Forest',location:'Jozani',description:'Explore Jozani Forest.',highlights:['Forest','Wildlife'],image:'/SingleTour/jozani1.jpeg'},{id:2,name:'The Rock Restaurant',location:'Michamvi',description:'Visit the iconic Rock Restaurant setting.',highlights:['Ocean restaurant','Views'],image:'/SingleTour/the-rock-restaurant1.jpeg'},{id:3,name:'Salam Cave',location:'Zanzibar',description:'Enjoy the natural cave swimming experience.',highlights:['Cave','Swimming'],image:'/SingleTour/salamcave1.jpeg'}], itinerary:[], included:[], notIncluded:[], gallery:['/SingleTour/jozani2.jpeg','/SingleTour/jozani3.jpeg','/SingleTour/the-rock-restaurant2.jpeg','/SingleTour/the-rock-restaurant3.jpeg','/SingleTour/salamcave2.jpeg','/SingleTour/salamcave3.webp'] },
  'salam-maalum-cuza-caves': { id:'salam-maalum-cuza-caves', title:'Salam Cave + Maalum Cave + Cuza Cave', duration:'', price:120, groupType:'Minimum 2 people • Type confirmation needed', startingLocation:'Zanzibar', description:'Visit three distinct cave settings—Salam, Maalum and Cuza—in one outing. A nature-focused package for at least two guests; confirm the booking type and swimming conditions in advance.', heroImage:'/SingleTour/salam-maalum-cuza-caves.jpg', destinations:[{id:1,name:'Salam Cave',location:'Zanzibar',description:'Visit Salam Cave.',highlights:['Cave','Swimming'],image:'/SingleTour/salamcave1.jpeg'},{id:2,name:'Maalum Cave',location:'Zanzibar',description:'Visit Maalum Cave.',highlights:['Natural cave','Swimming'],image:'/SingleTour/maalum-cave1.jpeg'},{id:3,name:'Cuza Cave',location:'Zanzibar',description:'Visit Cuza Cave.',highlights:['Cave','Nature'],image:'/SingleTour/cuza-cave1.jpeg'}], itinerary:[], included:[], notIncluded:[], gallery:['/SingleTour/salamcave2.jpeg','/SingleTour/salamcave3.webp','/SingleTour/maalum-cave2.jpg','/SingleTour/maalum-cave3.jpeg','/SingleTour/cuza-cave2.jpeg','/SingleTour/cuza-cave3.jpeg'] },
  'fukuchani-spice-stone-town': { id:'fukuchani-spice-stone-town', title:'Fukuchani Cave + Spice Farm + Stone Town', duration:'', price:100, groupType:'Private • Minimum 2 people • Price unit confirmation needed', startingLocation:'Zanzibar', description:'Combine a visit to Fukuchani Cave with Zanzibar’s spice-growing heritage and the historic streets of Stone Town. This private trip is for at least two guests; confirm the price unit and inclusions before booking.', heroImage:'/SingleTour/fukuchani-spice-stone-town.jpg', destinations:[{id:1,name:'Fukuchani Cave',location:'Fukuchani',description:'Visit Fukuchani Cave.',highlights:['Cave','Nature'],image:'/SingleTour/fukuchani-cave.1.jpeg'},{id:2,name:'Spice Farm',location:'Zanzibar Spice Farms',description:'Discover Zanzibar spices.',highlights:['Spices','Farm walk'],image:'/SingleTour/spice1.jpeg'},{id:3,name:'Stone Town',location:'Stone Town',description:'Explore historic Stone Town.',highlights:['Heritage','Architecture'],image:'/SingleTour/town1.jpeg'}], itinerary:[], included:[], notIncluded:[], gallery:['/SingleTour/fukuchani-cave.2.jpg','/SingleTour/fukuchani-cave.3.jpeg','/SingleTour/spice 2.jpeg','/SingleTour/spice2.jpeg','/SingleTour/town2.jpg','/SingleTour/town3.jpeg'] },
  'stone-town-prison-island': { id:'stone-town-prison-island', title:'Stone Town + Prison Island', duration:'', price:110, groupType:'Private • Minimum 2 people', startingLocation:'Zanzibar', description:'Explore Stone Town’s heritage and continue by boat to Prison Island, known for its giant tortoises. A private combination for at least two guests.', heroImage:'/SingleTour/stone-town-prison-island.jpg', destinations:[{id:1,name:'Stone Town',location:'Stone Town',description:'Explore historic Stone Town.',highlights:['Heritage','Culture'],image:'/SingleTour/town1.jpeg'},{id:2,name:'Prison Island',location:'Prison Island',description:'Visit Prison Island and its giant tortoises.',highlights:['Island','Tortoises'],image:'/SingleTour/prison1.jpeg'}], itinerary:[], included:[], notIncluded:[], gallery:['/SingleTour/town2.jpg','/SingleTour/town3.jpeg','/SingleTour/prison2.jpeg','/SingleTour/prison3.jpeg'] },
  'nakupenda-stone-town': { id:'nakupenda-stone-town', title:'Nakupenda Sandbank + Stone Town', duration:'', price:110, groupType:'Booking condition confirmation needed', startingLocation:'Zanzibar', description:'Balance time by the sea at Nakupenda Sandbank with a cultural walk through Stone Town. Confirm the booking arrangement and what is included before choosing your date.', heroImage:'/SingleTour/nakupenda-stone-town.jpg', destinations:[{id:1,name:'Nakupenda Sandbank',location:'Nakupenda',description:'Relax on Nakupenda Sandbank.',highlights:['Sandbank','Ocean'],image:'/SingleTour/nakupenda1.jpg'},{id:2,name:'Stone Town',location:'Stone Town',description:'Explore Stone Town.',highlights:['Heritage','Culture'],image:'/SingleTour/town1.jpeg'}], itinerary:[], included:[], notIncluded:[], gallery:['/SingleTour/nakupenda2.jpeg','/SingleTour/nakupenda3.jpeg','/SingleTour/town2.jpg','/SingleTour/town3.jpeg'] },
  'prison-island-nakupenda': { id:'prison-island-nakupenda', title:'Prison Island + Nakupenda Sandbank', duration:'', price:115, groupType:'Booking condition confirmation needed', startingLocation:'Zanzibar', description:'Pair a visit to Prison Island and its giant tortoises with time at Nakupenda Sandbank. Confirm the schedule, boat arrangements and inclusions before booking.', heroImage:'/SingleTour/prison-island-nakupenda.jpg', destinations:[{id:1,name:'Prison Island',location:'Prison Island',description:'Visit the historic island.',highlights:['Tortoises','History'],image:'/SingleTour/prison1.jpeg'},{id:2,name:'Nakupenda Sandbank',location:'Nakupenda',description:'Relax on the sandbank.',highlights:['Sandbank','Swimming'],image:'/SingleTour/nakupenda1.jpg'}], itinerary:[], included:[], notIncluded:[], gallery:['/SingleTour/prison2.jpeg','/SingleTour/prison3.jpeg','/SingleTour/nakupenda2.jpeg','/SingleTour/nakupenda3.jpeg'] },
  'spice-stone-town': { id:'spice-stone-town', title:'Spice Tour + Stone Town', duration:'', price:100, groupType:'Booking condition confirmation needed', startingLocation:'Zanzibar', description:'Discover Zanzibar’s spice traditions, then explore the historic lanes and landmarks of Stone Town. Confirm the final schedule and inclusions when arranging this day trip.', heroImage:'/SingleTour/spice-stone-town.jpg', destinations:[{id:1,name:'Spice Tour',location:'Zanzibar Spice Farms',description:'Discover aromatic spices.',highlights:['Spices','Farm'],image:'/SingleTour/spice1.jpeg'},{id:2,name:'Stone Town',location:'Stone Town',description:'Explore historic Stone Town.',highlights:['Heritage','Culture'],image:'/SingleTour/town1.jpeg'}], itinerary:[], included:[], notIncluded:[], gallery:['/SingleTour/spice 2.jpeg','/SingleTour/spice2.jpeg','/SingleTour/town2.jpg','/SingleTour/town3.jpeg'] },
  'spice-nakupenda': { id:'spice-nakupenda', title:'Spice Tour + Nakupenda Sandbank', duration:'', price:100, groupType:'Booking condition confirmation needed', startingLocation:'Zanzibar', description:'Bring together two very different island experiences: a look at Zanzibar’s spice heritage and time at Nakupenda Sandbank. Confirm the day’s arrangements and inclusions before booking.', heroImage:'/SingleTour/spice-nakupenda.jpg', destinations:[{id:1,name:'Spice Tour',location:'Zanzibar Spice Farms',description:'Discover Zanzibar spices.',highlights:['Spices','Farm'],image:'/SingleTour/spice1.jpeg'},{id:2,name:'Nakupenda Sandbank',location:'Nakupenda',description:'Relax on Nakupenda Sandbank.',highlights:['Sandbank','Swimming'],image:'/SingleTour/nakupenda1.jpg'}], itinerary:[], included:[], notIncluded:[], gallery:['/SingleTour/spice 2.jpeg','/SingleTour/spice2.jpeg','/SingleTour/nakupenda2.jpeg','/SingleTour/nakupenda3.jpeg'] },
  'jozani-spice-farm': { id:'jozani-spice-farm', title:'Jozani Forest + Spice Tour', duration:'', price:100, groupType:'Booking condition confirmation needed', startingLocation:'Zanzibar', description:'Explore Jozani Forest and its wildlife, then discover the spices that have shaped Zanzibar’s history. Confirm the itinerary and inclusions for your chosen date.', heroImage:'/SingleTour/jozani-spice-farm.jpg', destinations:[{id:1,name:'Jozani Forest',location:'Jozani',description:'Explore Jozani Forest.',highlights:['Forest','Wildlife'],image:'/SingleTour/jozani1.jpeg'},{id:2,name:'Spice Tour',location:'Zanzibar Spice Farms',description:'Discover Zanzibar spices.',highlights:['Spices','Farm'],image:'/SingleTour/spice1.jpeg'}], itinerary:[], included:[], notIncluded:[], gallery:['/SingleTour/jozani2.jpeg','/SingleTour/jozani3.jpeg','/SingleTour/spice 2.jpeg','/SingleTour/spice2.jpeg'] },
  'jozani-stone-town': { id:'jozani-stone-town', title:'Jozani Forest + Stone Town', duration:'', price:100, groupType:'Booking condition confirmation needed', startingLocation:'Zanzibar', description:'Pair a nature visit to Jozani Forest with time among Stone Town’s historic streets. A balanced day of wildlife and culture; confirm the schedule and inclusions before booking.', heroImage:'/SingleTour/jozani-stone-town.jpg', destinations:[{id:1,name:'Jozani Forest',location:'Jozani',description:'Explore Jozani Forest.',highlights:['Forest','Wildlife'],image:'/SingleTour/jozani1.jpeg'},{id:2,name:'Stone Town',location:'Stone Town',description:'Explore historic Stone Town.',highlights:['Heritage','Culture'],image:'/SingleTour/town1.jpeg'}], itinerary:[], included:[], notIncluded:[], gallery:['/SingleTour/jozani2.jpeg','/SingleTour/jozani3.jpeg','/SingleTour/town2.jpg','/SingleTour/town3.jpeg'] },
  'deep-sea-fishing-dolphins': { id:'deep-sea-fishing-dolphins', title:'Deep Sea Fishing + Dolphins + Snorkeling', duration:'', price:300, groupType:'Price unit and booking condition confirmation needed', startingLocation:'Zanzibar Ocean', description:'Spend a day on the water combining deep-sea fishing, dolphin watching and snorkeling. Confirm boat capacity, price unit, route and sea conditions with the owner before booking.', heroImage:'/SingleTour/deep-sea-fishing-dolphins.jpg', destinations:[{id:1,name:'Deep Sea Fishing',location:'Indian Ocean',description:'Enjoy deep sea fishing in Zanzibar waters.',highlights:['Fishing','Ocean'],image:'/SingleTour/deep-sea-fishing1.jpg'},{id:2,name:'Dolphins',location:'Zanzibar Ocean',description:'Experience dolphin viewing.',highlights:['Dolphins','Ocean'],image:'/SingleTour/dolphins1.jpeg'},{id:3,name:'Snorkeling',location:'Zanzibar Ocean',description:'Enjoy snorkeling.',highlights:['Snorkeling','Marine life'],image:'/SingleTour/mnemba1.jpeg'}], itinerary:[], included:[], notIncluded:[], gallery:['/SingleTour/deep-sea-fishing2.jpeg','/SingleTour/deep-sea-fishing3.jpeg','/SingleTour/dolphin2.jpeg','/SingleTour/dolphin3.jpeg','/SingleTour/mnnemba2.jpg','/SingleTour/mnemba3.jpg'] },
  'quad-jetski-kayak-drone': { id:'quad-jetski-kayak-drone', title:'Quad Biking + Jet Ski Riding + Glass Kayak with Drone', duration:'', price:200, groupType:'For 2 people', startingLocation:'Zanzibar', description:'A high-energy combination of quad biking, Jet Ski riding and a glass kayak experience with drone coverage, listed for two people. Confirm activity locations, timings and what the drone package includes before booking.', heroImage:'/SingleTour/quad-jetski-kayak-drone.jpg', destinations:[{id:1,name:'Quad Biking',location:'Zanzibar',description:'Experience quad biking.',highlights:['Quad','Adventure'],image:'/SingleTour/quad-biking.1.jpeg'},{id:2,name:'Jet Ski Riding',location:'Zanzibar',description:'Enjoy Jet Ski riding.',highlights:['Jet Ski','Ocean'],image:'/SingleTour/jet-ski1.jpeg'},{id:3,name:'Glass Kayak with Drone',location:'Zanzibar',description:'Explore in a glass kayak and enjoy the drone experience.',highlights:['Glass kayak','Drone'],image:'/SingleTour/glass-kayak1.jpeg'}], itinerary:[], included:[], notIncluded:[], gallery:['/SingleTour/quad-biking.2.jpeg','/SingleTour/quad-biking.3.jpeg','/SingleTour/jet-ski2.jpg','/SingleTour/jet-ski3.jpeg','/SingleTour/glass-kayak2.jpeg','/SingleTour/glass-kayak3.avif'] },
  'mnemba-full-day-snorkeling': { id:'mnemba-full-day-snorkeling', title:'Full-Day Snorkeling Trip to Mnemba Island + Lunch', duration:'', price:60, groupType:'Price unit and booking condition confirmation needed', startingLocation:'Mnemba Island', description:'Spend a day exploring the waters around Mnemba Island by snorkel, with lunch listed in the package. Confirm the final route, price unit and inclusions before booking.', heroImage:'/SingleTour/mnemba-full-day-snorkeling.jpg', destinations:[{id:1,name:'Mnemba Island Snorkeling',location:'Mnemba Island',description:'Enjoy a full-day snorkeling experience.',highlights:['Snorkeling','Mnemba'],image:'/SingleTour/mnemba1.jpeg'},{id:2,name:'Lunch',location:'Mnemba Island',description:'Lunch is included in this full-day combination.',highlights:['Lunch','Island'],image:'/SingleTour/paje.jpeg'}], itinerary:[], included:[], notIncluded:[], gallery:['/SingleTour/mnnemba2.jpg','/SingleTour/mnemba3.jpg','/SingleTour/paje.jpeg'] }
};

const destinationDescriptions = {
  'Dolphins Tour': 'Head out into Zanzibar’s coastal waters and look for dolphins from the boat. Sightings are wildlife encounters, so they cannot be guaranteed.',
  Dolphins: 'Look for dolphins in Zanzibar’s coastal waters and enjoy the ocean scenery along the way. Sightings are not guaranteed.',
  Snorkeling: 'Get into the water for a closer look at the reef and marine scenery. The exact snorkeling spot depends on the day’s route and sea conditions.',
  'Starfish Watching': 'Look for starfish in shallow coastal water and enjoy the clear-water scenery. Follow local guidance and avoid handling marine life.',
  'Stone Town': 'Walk through historic lanes, markets and landmarks while discovering the Swahili, Arab and African influences that shape Zanzibar’s old town.',
  'Prison Island': 'Visit the historic island and see its giant Aldabra tortoises, with time to take in the island setting just off Stone Town.',
  'Nakupenda Sandbank': 'Spend time on the bright sandbank surrounded by the Indian Ocean. Conditions and the amount of exposed sand vary with the tide.',
  'Jozani Forest': 'Explore Zanzibar’s forest habitat and look out for the endemic red colobus monkey among the trees and mangroves.',
  'Spice Farm': 'Discover the spices and tropical plants that have shaped Zanzibar’s food and trade, with a guided walk around a local farm.',
  'Spice Tour': 'Learn about Zanzibar’s spice-growing traditions and the plants used in local cooking during a farm visit.',
  'Salam Cave': 'Visit Salam Cave for a natural swimming stop. Bring swimwear and check local conditions before entering the water.',
  'Maalum Cave': 'Enjoy the natural pool setting at Maalum Cave, a calm stop away from the open coast.',
  'Cuza Cave': 'Visit Cuza Cave and enjoy its natural setting. Swimming conditions and access can vary, so follow local guidance.',
  'Fukuchani Cave': 'Explore the quieter coastal setting around Fukuchani Cave and learn about this lesser-known stop in northern Zanzibar.',
  'The Rock Restaurant': 'Take in the distinctive ocean setting of The Rock Restaurant at Michamvi. Restaurant reservations and meal costs should be confirmed separately.',
  'Deep Sea Fishing': 'Head offshore for a fishing outing in the Indian Ocean. The route and conditions depend on the weather and sea.',
  Dolphins: 'Look for dolphins in Zanzibar’s coastal waters and enjoy the ocean scenery along the way. Sightings are not guaranteed.',
  'Jet Ski Riding': 'Ride a Jet Ski along Zanzibar’s coast. The activity location, safety briefing and conditions are confirmed locally.',
  'Glass Kayak with Drone': 'Paddle in a transparent kayak and enjoy a different view of the water. Confirm what drone coverage is included before booking.',
  'Quad Biking': 'Try a quad-bike outing across Zanzibar. Confirm the route, safety briefing and riding requirements with the provider before departure.',
  'Mnemba Island Snorkeling': 'Explore the waters around Mnemba by snorkel and enjoy the reef scenery. The final route depends on local conditions.',
  Lunch: 'Lunch is listed as part of this package. Confirm the menu and any dietary requirements when arranging your trip.'
};

const getDestinationDescription = (destination) => destinationDescriptions[destination.name] || destination.description;

// ==========================================
// 2. COMPONENT KUU (FullPackageDetails)
// ==========================================
const FullPackageDetails = () => {
  const { language } = useLanguage();
  const { id } = useParams();
  const location = useLocation();
  const trip = allTripsData[id] || allTripsData['dolphins-snorkeling-starfish'];

  // Slideshow State
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const timerRef = useRef(null);

  // Hero Slider State

  // Booking Form State
  const [formData, setFormData] = useState({
    date: '',
    adults: 1,
    children: 0,
    pickup: '',
    requests: '',
    fullName: '',
    email: '',
    phone: ''
  });
  const [bookingReference] = useState(() => createBookingReference());
  const [receiptOpen, setReceiptOpen] = useState(false);
  const bookingFormRef = useRef(null);

  const totalSlides = trip.destinations.length;
  const currentDestination = trip.destinations[currentIndex];
  const heroImage = trip.destinations[0]?.image || trip.heroImage || heroAssets.zanzibarTour;

  // Slideshow logic
  const nextSlide = useCallback(() => setCurrentIndex((prev) => (prev + 1) % totalSlides), [totalSlides]);
  const prevSlide = useCallback(() => setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides), [totalSlides]);


  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(nextSlide, 5000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, nextSlide]);


  const goToSlide = (index) => {
    setCurrentIndex(index);
    setIsPlaying(false);
  };

  const whatsappNumber = '255653924851';
  const adultCount = Number(formData.adults) || 0;
  const childCount = Number(formData.children) || 0;
  const receiptData = {
    reference: bookingReference,
    bookingDate: new Intl.DateTimeFormat(language === 'ru' ? 'ru-RU' : language === 'fr' ? 'fr-FR' : language === 'de' ? 'de-DE' : language === 'it' ? 'it-IT' : 'en-GB', { dateStyle: 'medium' }).format(new Date()),
    category: 'Full-Day Trip',
    productName: trip.title,
    duration: trip.duration,
    destination: [...new Set(trip.destinations.map((destination) => destination.location))].join(' · '),
    travelDate: formData.date || 'Flexible / To be confirmed',
    travelers: `${adultCount} adult(s), ${childCount} child(ren)`,
    adults: adultCount,
    children: childCount,
    pricePerPerson: trip.price,
    pricePerPersonLabel: 'Starting price per person',
    totalEstimated: childCount === 0 ? trip.price * adultCount : null,
    totalLabel: childCount === 0 ? 'Estimated starting total' : 'Total with child pricing',
    customer: {
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      pickup: formData.pickup || 'Not provided',
      requests: formData.requests || 'None'
    }
  };

  const handleReviewBooking = (event) => {
    event.preventDefault();
    if (!bookingFormRef.current?.reportValidity()) return;
    setReceiptOpen(true);
  };

  const handleWhatsAppBooking = () => {
    const message = encodeURIComponent(formatBookingReceiptMessage(receiptData, language));
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank', 'noopener,noreferrer');
  };

  const handleEmailQuote = () => {
    const subjectLabel = language === 'ru' ? 'Запрос на бронирование' : language === 'fr' ? 'Demande de réservation' : language === 'de' ? 'Buchungsanfrage' : language === 'it' ? 'Richiesta di prenotazione' : 'Booking Request';
    const subject = encodeURIComponent(`${subjectLabel} ${bookingReference} – ${language === 'en' ? trip.title : translatePhrase(trip.title, language)}`);
    const body = encodeURIComponent(formatBookingReceiptMessage(receiptData, language));
    window.location.href = `mailto:cruisinginzanzibar@gmail.com?subject=${subject}&body=${body}`;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="min-h-screen bg-[#fcfdfa] font-sans pb-24">
      
      {/* ================= HERO SLIDER ================= */}
      <div className="mobile-hero mobile-hero-slider relative w-full h-[400px] md:h-[500px] bg-[#10243A] overflow-hidden">
        {/* Slides */}
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt={`${trip.title} scenery`}
            onError={(event) => {
              event.currentTarget.onerror = null;
              event.currentTarget.src = heroAssets.zanzibarTour;
            }}
            className="mobile-hero-image w-full h-full object-cover"
          />
          <div className="mobile-hero-overlay absolute inset-0 bg-gradient-to-t from-[#10243A]/90 via-[#10243A]/40 to-black/15"></div>
        </div>

        {/* Hero Content */}
        <div className="mobile-hero-content absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#F5B91B]/50 bg-black/30 backdrop-blur-sm text-[#F5B91B] font-bold tracking-widest text-xs md:text-sm mb-4 animate-[fadeSlideUp_0.8s_ease-out_forwards]">
            <MapPin size={14} />
            {trip.startingLocation}
          </div>
          <h1 className="mobile-hero-title text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight max-w-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>
            {trip.title}
          </h1>
          <p className="mobile-hero-copy text-gray-200 text-sm md:text-base max-w-2xl mb-6">
            {trip.description}
          </p>
          <div className="flex items-center gap-4 text-sm font-semibold text-white">
            {trip.duration && <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-full backdrop-blur-sm"><Clock size={16} className="text-[#F5B91B]" /> {trip.duration}</span>}
            {trip.privatePrice ? (
              <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-full backdrop-blur-sm"><Star size={16} className="text-[#F5B91B]" fill="currentColor" /> Sharing ${trip.price} • Private ${trip.privatePrice}</span>
            ) : (
              <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-full backdrop-blur-sm"><Star size={16} className="text-[#F5B91B]" fill="currentColor" /> ${trip.price}</span>
            )}
          </div>
        </div>

      </div>

      {/* ================= BACK NAVIGATION ================= */}
      <div className="max-w-[1440px] mx-auto px-6 pt-6 relative z-20">
        <Link to={location.state?.from || '/full-package'} className="inline-flex items-center gap-2 text-gray-500 hover:text-[#087443] font-medium transition">
          <ArrowLeft size={18} /> Back to Full-Day Trips
        </Link>
      </div>

      {/* ================= 1. TRIP INTRODUCTION ================= */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 mt-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          
          {/* Left: Overview */}
          <div className="h-full bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-4">
              <Info size={20} className="text-[#087443]" />
              <h2 className="text-xl font-bold text-[#10243A]" style={{ fontFamily: "'Playfair Display', serif" }}>Package Overview</h2>
            </div>
            <div className="mb-4 flex items-center gap-1" aria-label="Package highlights">
              {Array.from({ length: 5 }, (_, starIndex) => (
                <Star key={starIndex} size={16} className="text-amber-400" fill="currentColor" aria-hidden="true" />
              ))}
              <span className="ml-2 text-xs font-semibold text-gray-500">Package highlights</span>
            </div>
            <p className="text-gray-600 mb-6 leading-relaxed">{trip.description}</p>
            
            <ul className="space-y-3 text-sm">
              {trip.duration && <li className="flex items-center gap-2 text-gray-700"><Clock size={16} className="text-[#087443]" /> <span className="font-semibold">Duration:</span> {trip.duration}</li>}
              <li className="flex items-center gap-2 text-gray-700"><MapPin size={16} className="text-[#087443]" /> <span className="font-semibold">Destinations:</span> {trip.destinations.map(d => d.name).join(', ')}</li>
              <li className="flex items-center gap-2 text-gray-700"><Users size={16} className="text-[#087443]" /> <span className="font-semibold">Booking:</span> {trip.groupType}</li>
              {trip.privatePrice ? (
                <li className="flex items-center gap-2 text-gray-700"><Star size={16} className="text-[#087443]" /> <span className="font-semibold">Price:</span> Sharing ${trip.price} per person • Private ${trip.privatePrice}</li>
              ) : (
                <li className="flex items-center gap-2 text-gray-700"><Star size={16} className="text-[#087443]" /> <span className="font-semibold">Price:</span> ${trip.price}</li>
              )}
            </ul>

            <div className="mt-7 border-t border-gray-100 pt-6">
              <h3 className="mb-4 flex items-center gap-2 text-base font-bold text-[#10243A]">
                <MapPin size={18} className="text-[#087443]" /> Stops on this trip
              </h3>
              <div className="space-y-4">
                {trip.destinations.map((destination, index) => (
                  <div key={destination.id} className="flex gap-3">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#087443]/10 text-xs font-bold text-[#087443]">
                      {index + 1}
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-semibold text-[#10243A]">{destination.name}</h4>
                      <p className="mt-1 text-sm leading-relaxed text-gray-600">{getDestinationDescription(destination)}</p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {destination.highlights.map((highlight) => (
                          <span key={highlight} className="rounded-full bg-[#f0f7f3] px-2.5 py-1 text-[11px] font-medium text-[#087443]">
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Booking Card */}
          <div className="bg-[#f8fbf9] text-[#10243A] rounded-2xl p-6 md:p-8 shadow-lg border border-gray-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#087443] rounded-full mix-blend-overlay opacity-10 -translate-y-1/2 translate-x-1/2"></div>

            <div className="flex items-center gap-2 mb-6">
              <CalendarDays size={20} className="text-[#087443]" />
              <h2 className="text-xl font-bold text-[#10243A]" style={{ fontFamily: "'Playfair Display', serif" }}>Book Your Adventure</h2>
            </div>

            <form ref={bookingFormRef} onSubmit={handleReviewBooking} className="space-y-4">
              <div>
                <label htmlFor="package-date" className="block text-xs font-semibold mb-1 text-[#10243A]">Travel Date</label>
                <TravelDateInput id="package-date" value={formData.date} onDateChange={(date) => setFormData((current) => ({ ...current, date }))} />
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="package-adults" className="block text-xs font-semibold mb-1 text-[#10243A]">Adults</label>
                  <input id="package-adults" required type="number" min="1" name="adults" value={formData.adults} onChange={handleInputChange} className="w-full rounded-lg border border-gray-200 bg-white p-2.5 text-sm text-[#10243A] focus:border-[#087443] focus:outline-none" />
                </div>
                <div>
                  <label htmlFor="package-children" className="block text-xs font-semibold mb-1 text-[#10243A]">Children</label>
                  <input id="package-children" required type="number" min="0" name="children" value={formData.children} onChange={handleInputChange} className="w-full rounded-lg border border-gray-200 bg-white p-2.5 text-sm text-[#10243A] focus:border-[#087443] focus:outline-none" />
                </div>
              </div>

              <div>
                <label htmlFor="package-pickup" className="block text-xs font-semibold mb-1 text-[#10243A]">Pickup Location</label>
                <input id="package-pickup" type="text" name="pickup" placeholder="Your hotel name..." value={formData.pickup} onChange={handleInputChange} className="w-full rounded-lg border border-gray-200 bg-white p-2.5 text-sm text-[#10243A] placeholder-gray-400 focus:border-[#087443] focus:outline-none" />
              </div>

              <div>
                <label htmlFor="package-name" className="block text-xs font-semibold mb-1 text-[#10243A]">Full Name *</label>
                <div className="relative"><User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#087443]" /><input id="package-name" required autoComplete="name" type="text" name="fullName" placeholder="Your full name" value={formData.fullName} onChange={handleInputChange} className="w-full rounded-lg border border-gray-200 bg-white p-2.5 pl-9 text-sm text-[#10243A] placeholder-gray-400 focus:border-[#087443] focus:outline-none" /></div>
              </div>
              <div>
                <label htmlFor="package-email" className="block text-xs font-semibold mb-1 text-[#10243A]">Email Address *</label>
                <div className="relative"><Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#087443]" /><input id="package-email" required autoComplete="email" type="email" name="email" placeholder="you@example.com" value={formData.email} onChange={handleInputChange} className="w-full rounded-lg border border-gray-200 bg-white p-2.5 pl-9 text-sm text-[#10243A] placeholder-gray-400 focus:border-[#087443] focus:outline-none" /></div>
              </div>
              <div>
                <label htmlFor="package-phone" className="block text-xs font-semibold mb-1 text-[#10243A]">WhatsApp / Phone *</label>
                <div className="relative"><Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#087443]" /><input id="package-phone" required autoComplete="tel" type="tel" name="phone" placeholder="+255..." value={formData.phone} onChange={handleInputChange} className="w-full rounded-lg border border-gray-200 bg-white p-2.5 pl-9 text-sm text-[#10243A] placeholder-gray-400 focus:border-[#087443] focus:outline-none" /></div>
              </div>

              <div>
                <label htmlFor="package-requests" className="block text-xs font-semibold mb-1 text-[#10243A]">Special Requests</label>
                <textarea id="package-requests" name="requests" placeholder="Any special requests..." value={formData.requests} onChange={handleInputChange} rows="2" className="w-full rounded-lg border border-gray-200 bg-white p-2.5 text-sm text-[#10243A] placeholder-gray-400 focus:border-[#087443] focus:outline-none"></textarea>
              </div>

              <div className="rounded-xl border border-[#087443]/10 bg-white p-3 text-center">
                <span className="block text-xs text-gray-500">Package Price</span>
                {trip.privatePrice ? (
                  <span className="text-xl font-bold text-[#087443]">Sharing ${trip.price} / person • Private ${trip.privatePrice}</span>
                ) : (
                  <span className="text-2xl font-bold text-[#087443]">${trip.price}</span>
                )}
              </div>

              <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-full bg-[#087443] py-3 font-bold text-white shadow-md transition hover:bg-green-800">
                <CheckCircle2 size={18} /> Review Booking Receipt
              </button>

              <div className="mt-2 flex items-center justify-center gap-1 text-center text-[10px] text-gray-500">
                <CheckCircle2 size={12} /> Secure &amp; Easy Booking
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* ================= 2. DESTINATIONS SLIDESHOW ================= */}
      <div className="mx-auto mt-12 max-w-[1440px] px-6 md:px-12">
        <div className="mb-6 flex items-center gap-2">
          <MapPin size={20} className="text-[#087443]" />
          <h2 className="text-2xl font-bold text-[#10243A]" style={{ fontFamily: "'Playfair Display', serif" }}>Destinations You Will Explore</h2>
        </div>

        <div className="flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm md:flex-row">
          <div className="relative h-[300px] w-full md:h-[400px] md:w-1/2">
            {trip.destinations.map((dest, index) => (
              <div key={dest.id} className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${index === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}>
                <img src={dest.image} alt={dest.name} loading="lazy" decoding="async" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#10243A]/60 to-transparent"></div>
              </div>
            ))}

            <div className="absolute right-4 top-4 z-20 rounded-full border border-white/20 bg-black/50 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
              {String(currentIndex + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
            </div>

            <button onClick={() => setIsPlaying(!isPlaying)} className="absolute left-4 top-4 z-20 rounded-full border border-white/20 bg-black/50 p-2 text-white backdrop-blur-md transition hover:bg-black/70">
              {isPlaying ? <Pause size={14} /> : <Play size={14} />}
            </button>

            <button onClick={() => { prevSlide(); setIsPlaying(false); }} className="absolute left-2 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/20 p-2 text-white backdrop-blur-sm transition hover:bg-white/40">
              <ChevronLeft size={20} />
            </button>
            <button onClick={() => { nextSlide(); setIsPlaying(false); }} className="absolute right-2 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/20 p-2 text-white backdrop-blur-sm transition hover:bg-white/40">
              <ChevronRight size={20} />
            </button>

            <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 gap-2">
              {trip.destinations.map((_, idx) => (
                <button key={idx} onClick={() => goToSlide(idx)} className={`h-2.5 rounded-full transition-all ${idx === currentIndex ? 'w-6 bg-[#F5B91B]' : 'w-2.5 bg-white/50 hover:bg-white'}`} />
              ))}
            </div>
          </div>

          <div className="relative flex w-full flex-col justify-center p-6 md:w-1/2 md:p-10">
            <div className="mb-4">
              <span className="mb-3 inline-block rounded-full bg-[#087443]/10 px-3 py-1 text-xs font-bold text-[#087443]">{currentDestination.location}</span>
              <h3 className="mb-3 text-3xl font-bold text-[#10243A]" style={{ fontFamily: "'Playfair Display', serif" }}>{currentDestination.name}</h3>
              <p className="mb-6 leading-relaxed text-gray-600">{getDestinationDescription(currentDestination)}</p>
            </div>

            <div className="mb-6">
              <h4 className="mb-3 flex items-center gap-2 text-sm font-bold text-[#10243A]"><Star size={16} className="text-[#F5B91B]" /> Experience Highlights</h4>
              <div className="flex flex-wrap gap-2">
                {currentDestination.highlights.map((highlight, index) => (
                  <span key={index} className="rounded-md border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs font-medium text-gray-700">{highlight}</span>
                ))}
              </div>
            </div>

            {currentDestination.timeSpent && (
              <div className="flex w-fit items-center gap-2 rounded-lg bg-gray-50 p-3 text-sm font-semibold text-gray-500">
                <Clock size={16} className="text-[#087443]" /> Approx. Time Spent: {currentDestination.timeSpent}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ================= 3. ITINERARY & 4. INCLUSIONS ================= */}
      <div className="mx-auto mt-12 grid max-w-[1440px] grid-cols-1 gap-8 px-6 md:px-12 lg:grid-cols-3">
        {trip.itinerary?.length > 0 && (
          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm md:p-8 lg:col-span-2">
            <div className="mb-6 flex items-center gap-2">
              <Clock size={20} className="text-[#087443]" />
              <h2 className="text-xl font-bold text-[#10243A]" style={{ fontFamily: "'Playfair Display', serif" }}>Full Day Itinerary</h2>
            </div>
            <div className="ml-3 space-y-8 border-l-2 border-[#F5B91B]/30 pb-4">
              {trip.itinerary.map((item, index) => (
                <div key={index} className="relative pl-8">
                  <div className="absolute -left-[17px] top-0 z-10 flex h-8 w-8 items-center justify-center rounded-full border-4 border-white bg-[#087443] text-white shadow-sm">{item.icon}</div>
                  <div className="mb-1 flex flex-col gap-2 sm:flex-row sm:items-center">
                    <span className="rounded bg-[#F5B91B]/10 px-2 py-0.5 text-sm font-bold text-[#087443]">{item.time}</span>
                    <h4 className="font-bold text-[#10243A]">{item.title}</h4>
                  </div>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {(trip.included?.length > 0 || trip.notIncluded?.length > 0) && (
          <div className="space-y-6">
            {trip.included?.length > 0 && (
              <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-[#087443]"><CheckCircle2 size={20} /> What&apos;s Included</h3>
                <ul className="space-y-3">
                  {trip.included.map((item, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-gray-700"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#087443]" /> {item}</li>
                  ))}
                </ul>
              </div>
            )}

            {trip.notIncluded?.length > 0 && (
              <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-rose-600"><XCircle size={20} /> What&apos;s Not Included</h3>
                <ul className="space-y-3">
                  {trip.notIncluded.map((item, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-gray-700"><XCircle size={16} className="mt-0.5 shrink-0 text-rose-500" /> {item}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>

      {trip.gallery?.length > 0 && (
        <div className="mx-auto mt-12 max-w-[1440px] px-6 md:px-12">
          <h2 className="mb-6 text-2xl font-bold text-[#10243A]" style={{ fontFamily: "'Playfair Display', serif" }}>Photo Gallery</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {trip.gallery.map((image, index) => (
              <img key={index} src={image} alt={`${trip.title} gallery ${index + 1}`} loading="lazy" decoding="async" className="h-48 w-full rounded-xl object-cover md:h-64" />
            ))}
          </div>
        </div>
      )}

      <BookingReceipt open={receiptOpen} receipt={receiptData} onClose={() => setReceiptOpen(false)} onWhatsApp={handleWhatsAppBooking} onEmail={handleEmailQuote} />
    </div>
  );
};

export default FullPackageDetails;
