import React, { useState, useEffect, FormEvent } from "react";
import { 
  Phone, 
  Mail, 
  Menu, 
  X, 
  Star, 
  MapPin, 
  Calendar, 
  Plane, 
  Building, 
  Check, 
  ArrowRight, 
  Clock, 
  ChevronRight, 
  ShieldCheck, 
  Users, 
  Compass, 
  Award,
  Globe,
  FileText,
  Bookmark,
  ChevronDown,
  Sparkles,
  UserCheck
} from "lucide-react";
import { TOUR_PACKAGES, VISA_SERVICES, HOTEL_PROPERTIES, BLOG_ARTICLES } from "./data";
import { TourPackage, VisaService, HotelProperty, BlogArticle } from "./types";

interface Inquiry {
  id: string;
  type: string;
  name: string;
  email: string;
  phone: string;
  targetName: string;
  date?: string;
  guests?: string;
  notes: string;
  status: "Pending Review" | "Agent Assigned" | "Completed";
  submittedAt: string;
}

export default function App() {
  // Mobile menu state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Active states for detail modals/drawers
  const [selectedPackage, setSelectedPackage] = useState<TourPackage | null>(null);
  const [selectedVisa, setSelectedVisa] = useState<VisaService | null>(null);
  const [selectedHotel, setSelectedHotel] = useState<HotelProperty | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(null);
  
  // Inquiries State (Persisted in LocalStorage)
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [showInquiryManager, setShowInquiryManager] = useState(false);
  
  // Search and filter states
  const [activeVisaTab, setActiveVisaTab] = useState<string>("All");
  
  // Core Form states
  const [inquiryType, setInquiryType] = useState<string>("Tour Package");
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formPhone, setFormPhone] = useState("");
  const [formTarget, setFormTarget] = useState("");
  const [formDate, setFormDate] = useState("");
  const [formGuests, setFormGuests] = useState("1");
  const [formNotes, setFormNotes] = useState("");
  const [formSuccess, setFormSuccess] = useState(false);

  // Load inquiries on mount
  useEffect(() => {
    const saved = localStorage.getItem("tourigo_inquiries");
    if (saved) {
      try {
        setInquiries(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load inquiries", e);
      }
    }
  }, []);

  // Sync inquiries to localStorage
  const saveInquiries = (updated: Inquiry[]) => {
    setInquiries(updated);
    localStorage.setItem("tourigo_inquiries", JSON.stringify(updated));
  };

  // Pre-fill form and scroll helper
  const handleInquireNow = (type: string, targetName: string) => {
    setInquiryType(type);
    setFormTarget(targetName);
    
    // Close any open modals first
    setSelectedPackage(null);
    setSelectedVisa(null);
    setSelectedHotel(null);
    
    // Scroll to contact section
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Submit Inquiry
  const handleSubmitInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formEmail || !formPhone) return;

    const newInquiry: Inquiry = {
      id: "inq-" + Math.random().toString(36).substr(2, 9),
      type: inquiryType,
      name: formName,
      email: formEmail,
      phone: formPhone,
      targetName: formTarget || "General Inquiry",
      date: formDate,
      guests: formGuests,
      notes: formNotes,
      status: "Pending Review",
      submittedAt: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      })
    };

    const updated = [newInquiry, ...inquiries];
    saveInquiries(updated);
    
    // Reset form fields (except user info for convenience)
    setFormNotes("");
    setFormTarget("");
    setFormDate("");
    setFormGuests("1");
    
    setFormSuccess(true);
    setTimeout(() => {
      setFormSuccess(false);
    }, 5000);
  };

  // Delete an inquiry
  const handleDeleteInquiry = (id: string) => {
    const filtered = inquiries.filter(i => i.id !== id);
    saveInquiries(filtered);
  };

  // Helper to scroll to section
  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div id="app-root" className="min-h-screen bg-[#080808] text-white font-sans antialiased overflow-x-hidden selection:bg-[#D4AF37]/30 selection:text-[#D4AF37]">
      
      {/* BACKGROUND DECORATIVE ACCENTS */}
      <div className="absolute top-0 left-0 w-full h-[100vh] bg-[radial-gradient(circle_at_50%_20%,#D4AF37_0%,transparent_50%)] opacity-15 pointer-events-none z-0"></div>
      <div className="absolute top-[200vh] right-0 w-[500px] h-[500px] bg-[radial-gradient(circle_at_50%_50%,#D4AF37_0%,transparent_50%)] opacity-10 pointer-events-none z-0"></div>
      <div className="absolute top-[400vh] left-0 w-[600px] h-[600px] bg-[radial-gradient(circle_at_50%_50%,#D4AF37_0%,transparent_50%)] opacity-5 pointer-events-none z-0"></div>

      {/* HEADER SECTION (DESKTOP & MOBILE STICKY) */}
      <header id="site-header" className="sticky top-0 z-50 w-full bg-[#080808]/90 backdrop-blur-md border-b border-white/10 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 md:h-24">
            
            {/* Logo */}
            <div id="header-logo" className="flex-shrink-0 cursor-pointer" onClick={() => handleNavClick("home")}>
              <span className="text-2xl font-serif tracking-[0.2em] font-light italic text-[#D4AF37]">TOURIGO</span>
            </div>

            {/* Desktop Navigation */}
            <nav id="desktop-nav" className="hidden lg:flex items-center space-x-6 xl:space-x-8">
              {[
                { name: "Home", id: "home" },
                { name: "About", id: "about" },
                { name: "Visa Services", id: "visa-services" },
                { name: "Flights", id: "flights" },
                { name: "Hotels", id: "hotels" },
                { name: "Tour Packages", id: "tour-packages" },
                { name: "Umrah", id: "umrah" },
                { name: "Blog", id: "blog" },
                { name: "Contact", id: "contact" }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className="text-[11px] uppercase tracking-[0.15em] text-white/70 hover:text-[#D4AF37] transition-all duration-300 cursor-pointer font-medium relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-[#D4AF37] hover:after:w-full after:transition-all after:duration-300"
                >
                  {item.name}
                </button>
              ))}
            </nav>

            {/* Header Right Phone Call */}
            {/* Desktop Phone Call Link */}
            <div id="header-phone-desktop" className="hidden lg:flex items-center">
              <a 
                href="tel:+923154903519" 
                className="flex items-center space-x-3 text-white/90 hover:text-[#D4AF37] group transition-all duration-300 bg-white/5 px-4 py-2.5 rounded-full border border-white/5 hover:border-[#D4AF37]/30"
              >
                <div className="p-1.5 bg-[#D4AF37]/10 rounded-full group-hover:bg-[#D4AF37]/20 transition-all duration-300">
                  <Phone size={14} className="text-[#D4AF37]" />
                </div>
                <span className="text-xs font-semibold tracking-wider font-mono">+92 315 4903519</span>
              </a>
            </div>

            {/* Mobile Phone Call Link - Centered */}
            <div id="header-phone-mobile" className="flex lg:hidden items-center justify-center flex-1 max-w-[200px] mx-auto">
              <a 
                href="tel:+923154903519" 
                className="flex items-center space-x-2 text-[#D4AF37] bg-[#D4AF37]/10 px-3 py-1.5 rounded-full border border-[#D4AF37]/20 hover:bg-[#D4AF37]/20 active:scale-95 transition-all duration-200"
              >
                <Phone size={13} className="text-[#D4AF37]" />
                <span className="text-[11px] font-bold font-mono tracking-wide">+92 315 4903519</span>
              </a>
            </div>

            {/* Mobile Hamburger Button */}
            <div id="header-hamburger" className="flex lg:hidden items-center">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/5 transition-all"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Navigation Drawer / Overlay */}
        {mobileMenuOpen && (
          <div id="mobile-menu-drawer" className="lg:hidden absolute top-20 left-0 w-full bg-[#0a0a0a] border-b border-white/10 px-6 py-8 shadow-2xl z-40 transition-all duration-300 animate-fadeIn">
            <div className="flex flex-col space-y-4">
              {[
                { name: "Home", id: "home" },
                { name: "About", id: "about" },
                { name: "Visa Services", id: "visa-services" },
                { name: "Flights", id: "flights" },
                { name: "Hotels", id: "hotels" },
                { name: "Tour Packages", id: "tour-packages" },
                { name: "Umrah", id: "umrah" },
                { name: "Blog", id: "blog" },
                { name: "Contact", id: "contact" }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className="text-left text-sm uppercase tracking-[0.2em] py-2.5 text-white/70 hover:text-[#D4AF37] border-b border-white/5 hover:border-[#D4AF37]/20 transition-all duration-200"
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section id="home" className="relative min-h-[calc(100vh-80px)] flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8 py-16 text-center overflow-hidden">
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#D4AF37]/10 rounded-full border border-[#D4AF37]/20 mb-8 animate-pulse">
            <Sparkles size={14} className="text-[#D4AF37]" />
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-[#D4AF37] font-semibold">Experience the Extraordinary</span>
          </div>

          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-serif font-light mb-8 leading-tight italic">
            Unforgettable <br className="hidden sm:inline" /> 
            <span className="not-italic font-normal text-white bg-gradient-to-r from-white via-white/90 to-[#D4AF37] bg-clip-text text-transparent">Global Journeys.</span>
          </h1>

          <p className="max-w-2xl mx-auto text-white/60 font-light text-sm sm:text-base lg:text-lg leading-relaxed mb-10">
            Curating bespoke luxury travel experiences from the sacred sands of Makkah to the breathtaking alpine wonderland of Switzerland. Expertly guided visa, flight, and tour packaging tailored to perfection.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={() => handleNavClick("tour-packages")}
              className="w-full sm:w-auto px-8 py-4 bg-[#D4AF37] text-black text-[11px] uppercase tracking-[0.2em] font-bold hover:bg-white hover:text-black hover:shadow-[0_0_30px_rgba(212,175,55,0.3)] transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Explore Packages
            </button>
            <button 
              onClick={() => handleNavClick("visa-services")}
              className="w-full sm:w-auto px-8 py-4 bg-white/5 border border-white/10 hover:border-[#D4AF37] text-white text-[11px] uppercase tracking-[0.2em] font-bold hover:bg-[#D4AF37]/10 transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Visa Advisory
            </button>
          </div>
        </div>

        {/* Quick Search Widget */}
        <div className="w-full max-w-5xl mx-auto mt-16 sm:mt-24 bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-10 relative">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
            <div>
              <label className="block text-[10px] uppercase tracking-widest text-white/40 mb-2 font-medium">Where to go</label>
              <div className="relative">
                <Compass className="absolute left-3 top-3.5 text-[#D4AF37]" size={16} />
                <select 
                  className="w-full bg-[#0c0c0c] border border-white/10 rounded-lg py-3 pl-10 pr-4 text-xs font-light text-white/90 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] outline-none transition-colors appearance-none cursor-pointer"
                  onChange={(e) => setFormTarget(e.target.value)}
                  value={formTarget}
                >
                  <option value="">Choose Destination</option>
                  <option value="Bali Private Villa">Bali, Indonesia</option>
                  <option value="Swiss Alps Scenic">Switzerland</option>
                  <option value="Cappadocia Cave Suite">Cappadocia, Turkey</option>
                  <option value="Makkah Fairmont Stay">Makkah, Saudi Arabia</option>
                  <option value="Madinah Oberoi Stay">Madinah, Saudi Arabia</option>
                  <option value="Dubai Burj Al Arab">Dubai, UAE</option>
                </select>
                <div className="absolute right-3 top-4 pointer-events-none text-white/40">
                  <ChevronDown size={14} />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-widest text-white/40 mb-2 font-medium">Service Type</label>
              <div className="relative">
                <Plane className="absolute left-3 top-3.5 text-[#D4AF37]" size={16} />
                <select 
                  className="w-full bg-[#0c0c0c] border border-white/10 rounded-lg py-3 pl-10 pr-4 text-xs font-light text-white/90 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] outline-none transition-colors appearance-none cursor-pointer"
                  value={inquiryType}
                  onChange={(e) => setInquiryType(e.target.value)}
                >
                  <option value="Tour Package">Tour Packages</option>
                  <option value="Visa Service">Visa Services</option>
                  <option value="Flight Booking">Flights</option>
                  <option value="Hotel Booking">Hotels</option>
                  <option value="Umrah Package">Umrah Packages</option>
                </select>
                <div className="absolute right-3 top-4 pointer-events-none text-white/40">
                  <ChevronDown size={14} />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-widest text-white/40 mb-2 font-medium">Departure Date</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-3.5 text-[#D4AF37]" size={16} />
                <input 
                  type="date" 
                  className="w-full bg-[#0c0c0c] border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-xs font-light text-white/90 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] outline-none transition-colors cursor-pointer"
                  value={formDate}
                  onChange={(e) => setFormDate(e.target.value)}
                />
              </div>
            </div>

            <div className="flex items-end">
              <button 
                onClick={() => handleInquireNow(inquiryType, formTarget)}
                className="w-full bg-[#D4AF37] text-black font-bold uppercase tracking-widest text-[11px] py-3.5 px-4 rounded-lg hover:bg-white hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Customize Tour</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Luxury Stats Bar */}
        <div className="w-full max-w-4xl mx-auto mt-20 grid grid-cols-3 gap-6 sm:gap-16 border-t border-b border-white/5 py-8">
          <div className="text-center">
            <div className="text-2xl sm:text-4xl font-serif text-[#D4AF37] mb-1">150+</div>
            <div className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-white/40">Destinations</div>
          </div>
          <div className="text-center border-l border-r border-white/5">
            <div className="text-2xl sm:text-4xl font-serif text-[#D4AF37] mb-1">12K+</div>
            <div className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-white/40">Happy Travelers</div>
          </div>
          <div className="text-center">
            <div className="text-2xl sm:text-4xl font-serif text-[#D4AF37] mb-1">24/7</div>
            <div className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-white/40">VIP Concierge</div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-24 border-t border-white/5 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Image Showcase */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden border border-white/10 shadow-[0_15px_40px_rgba(0,0,0,0.6)]">
                <img 
                  src="https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=800&q=80" 
                  alt="Luxury traveler" 
                  className="w-full h-full object-cover grayscale opacity-80 hover:scale-105 hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-semibold mb-1">Our Signature Promise</p>
                  <p className="font-serif italic text-lg text-white">"Travel not just to find yourself, but to lose yourself in luxury."</p>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 bg-[#D4AF37] text-black p-6 rounded-xl hidden sm:flex flex-col items-center justify-center shadow-xl">
                <Award size={32} />
                <span className="font-serif font-bold text-2xl mt-1">Premium</span>
                <span className="text-[9px] uppercase tracking-widest font-bold">Standard</span>
              </div>
            </div>

            {/* About Content */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <span className="text-[#D4AF37] uppercase tracking-[0.3em] text-xs font-semibold mb-3">Who We Are</span>
              <h2 className="text-3xl sm:text-5xl font-serif font-light mb-8 italic">
                Tourigo Travel & Tours
              </h2>
              <p className="text-white/60 font-light text-sm sm:text-base leading-relaxed mb-6">
                For over a decade, Tourigo has redefined premium tourism services for prestigious clients. Based in Pakistan and servicing global pathways, we are specialists in constructing tailored corporate retreats, divine Umrah pilgrimages, complex visa approvals, and seamless flight integrations.
              </p>
              <p className="text-white/60 font-light text-sm sm:text-base leading-relaxed mb-8">
                Our distinct relationship with luxury hoteliers across Europe, East Asia, and Saudi Arabia ensures that our clients enjoy unmatched upgrades, custom meal configurations, and dedicated private tour managers throughout their journey.
              </p>

              {/* Core Values */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                <div className="flex gap-4 items-start">
                  <div className="p-2.5 bg-white/5 rounded-lg border border-white/10 text-[#D4AF37]">
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <h3 className="font-medium text-sm tracking-wider uppercase mb-1">Guaranteed Secure Travel</h3>
                    <p className="text-xs text-white/40 font-light">Accredited agents, full travel coverage, and round-the-clock backup plans.</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="p-2.5 bg-white/5 rounded-lg border border-white/10 text-[#D4AF37]">
                    <Users size={20} />
                  </div>
                  <div>
                    <h3 className="font-medium text-sm tracking-wider uppercase mb-1">Bespoke Concierge</h3>
                    <p className="text-xs text-white/40 font-light">Custom local itineraries, private guides, and dedicated WhatsApp support.</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="p-2.5 bg-white/5 rounded-lg border border-white/10 text-[#D4AF37]">
                    <Award size={20} />
                  </div>
                  <div>
                    <h3 className="font-medium text-sm tracking-wider uppercase mb-1">Expert Visa Advisory</h3>
                    <p className="text-xs text-white/40 font-light">Highest success rates for Schengen, UK, US, and Middle-East visas.</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="p-2.5 bg-white/5 rounded-lg border border-white/10 text-[#D4AF37]">
                    <Globe size={20} />
                  </div>
                  <div>
                    <h3 className="font-medium text-sm tracking-wider uppercase mb-1">Direct API Connections</h3>
                    <p className="text-xs text-white/40 font-light">Direct booking engines with major legacy airlines for cheaper upgrades.</p>
                  </div>
                </div>
              </div>

              <div>
                <button 
                  onClick={() => handleNavClick("contact")}
                  className="px-8 py-3.5 bg-white/5 hover:bg-[#D4AF37] border border-white/10 hover:border-[#D4AF37] text-white hover:text-black text-xs font-bold uppercase tracking-widest transition-all duration-300 rounded-lg flex items-center gap-2 cursor-pointer"
                >
                  <span>Connect With Our Director</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* VISA SERVICES SECTION */}
      <section id="visa-services" className="py-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-[#D4AF37] uppercase tracking-[0.3em] text-xs font-semibold mb-3 block">Expert Consultancy</span>
              <h2 className="text-3xl sm:text-5xl font-serif font-light italic">Visa Services & Advisory</h2>
            </div>
            
            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-2 mt-6 md:mt-0">
              {["All", "Popular", "Short Processing", "Minimal Documents"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveVisaTab(tab)}
                  className={`px-4 py-2 text-[10px] sm:text-xs uppercase tracking-wider font-semibold rounded-full border transition-all duration-300 ${
                    (tab === "All" && activeVisaTab === "All") ||
                    (tab === "Popular" && activeVisaTab === "Popular") ||
                    (tab === "Short Processing" && activeVisaTab === "Short Processing") ||
                    (tab === "Minimal Documents" && activeVisaTab === "Minimal Documents")
                      ? "bg-[#D4AF37] text-black border-[#D4AF37]"
                      : "bg-white/5 text-white/60 border-white/10 hover:border-white/20"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Visa Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {VISA_SERVICES.filter(v => {
              if (activeVisaTab === "Popular") return v.popular;
              if (activeVisaTab === "Short Processing") return v.processingTime.includes("3-5") || v.processingTime.includes("15-20");
              if (activeVisaTab === "Minimal Documents") return v.requirements.length <= 4;
              return true;
            }).map((visa, idx) => (
              <div 
                key={idx}
                className="group relative bg-[#0c0c0c] border border-white/10 rounded-2xl overflow-hidden hover:border-[#D4AF37]/50 transition-all duration-500 flex flex-col justify-between"
              >
                <div>
                  {/* Country Cover Image */}
                  <div className="relative aspect-video w-full overflow-hidden">
                    <img 
                      src={visa.image} 
                      alt={visa.country} 
                      className="w-full h-full object-cover brightness-[0.7] group-hover:scale-105 transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0c] to-transparent"></div>
                    {visa.popular && (
                      <span className="absolute top-4 left-4 bg-[#D4AF37] text-black text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                        Recommended
                      </span>
                    )}
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-serif text-white group-hover:text-[#D4AF37] transition-all mb-2">{visa.country}</h3>
                    <p className="text-xs text-white/50 font-light line-clamp-2 mb-4 leading-relaxed">{visa.description}</p>
                    
                    {/* High-level details */}
                    <div className="flex items-center justify-between border-t border-white/5 pt-4">
                      <div>
                        <span className="block text-[8px] uppercase tracking-widest text-white/40">Consultancy Fee</span>
                        <span className="text-[#D4AF37] font-serif font-medium text-sm">{visa.price}</span>
                      </div>
                      <div className="text-right">
                        <span className="block text-[8px] uppercase tracking-widest text-white/40">Processing</span>
                        <span className="text-white/80 font-mono text-xs">{visa.processingTime}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <div className="flex gap-2">
                    <button 
                      onClick={() => setSelectedVisa(visa)}
                      className="flex-1 py-2.5 bg-white/5 hover:bg-white/10 text-white text-[10px] uppercase tracking-widest font-semibold border border-white/10 rounded-lg transition-all"
                    >
                      Requirements
                    </button>
                    <button 
                      onClick={() => handleInquireNow("Visa Service", visa.country)}
                      className="flex-1 py-2.5 bg-[#D4AF37] hover:bg-white text-black text-[10px] uppercase tracking-widest font-bold rounded-lg transition-all"
                    >
                      Apply Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Special Custom File prep text */}
          <div className="mt-12 bg-[#0c0c0c] border border-white/5 p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex gap-4 items-center">
              <div className="p-3 bg-[#D4AF37]/10 rounded-full text-[#D4AF37] hidden sm:block">
                <UserCheck size={24} />
              </div>
              <div>
                <h4 className="text-lg font-serif">Have a customized visa query?</h4>
                <p className="text-xs text-white/50 font-light mt-1">Our Senior Advisory Board prepares fully customized personal cover letters, financial audits, and mock interview preparations.</p>
              </div>
            </div>
            <button 
              onClick={() => handleInquireNow("Visa Service", "Custom Visa Advisory")}
              className="px-6 py-3 bg-[#D4AF37]/15 hover:bg-[#D4AF37] text-[#D4AF37] hover:text-black text-[10px] uppercase tracking-wider font-bold border border-[#D4AF37]/30 hover:border-transparent rounded-lg transition-all cursor-pointer whitespace-nowrap"
            >
              Consult Senior Advisory
            </button>
          </div>

        </div>
      </section>

      {/* FLIGHTS SECTION */}
      <section id="flights" className="py-24 border-t border-white/5 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-5">
              <span className="text-[#D4AF37] uppercase tracking-[0.3em] text-xs font-semibold mb-3 block">Premium Air Services</span>
              <h2 className="text-3xl sm:text-5xl font-serif font-light mb-6 italic">International Flight Inquiries</h2>
              <p className="text-white/60 font-light text-sm sm:text-base leading-relaxed mb-6">
                Tourigo is a licensed partner with premium global airlines. We guarantee direct access to First Class and Business Class suites on prestigious airlines such as Qatar Airways, Emirates, Etihad, Saudi Arabian Airlines, and Turkish Airlines.
              </p>
              
              {/* Feature items */}
              <div className="space-y-4 mb-8">
                {[
                  "Complementary VIP lounge bookings in major Middle East & European airports",
                  "Fast track luggage priority tags and terminal transfers assistance",
                  "Flexible date alterations with zero additional agency fees",
                  "Direct corporate upgrades via private mileage conversion channels"
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-3 items-center">
                    <div className="p-1 bg-[#D4AF37]/20 rounded-full text-[#D4AF37]">
                      <Check size={12} />
                    </div>
                    <span className="text-xs sm:text-sm font-light text-white/80">{item}</span>
                  </div>
                ))}
              </div>

              {/* Partners banner */}
              <div className="pt-6 border-t border-white/5">
                <span className="text-[10px] uppercase tracking-widest text-white/40 block mb-3">Our Core Airline Partners</span>
                <div className="flex flex-wrap gap-4 opacity-30 grayscale hover:opacity-70 transition-all">
                  <span className="text-xs font-serif font-bold tracking-widest text-white">QATAR</span>
                  <span className="text-xs font-serif font-bold tracking-widest text-white">EMIRATES</span>
                  <span className="text-xs font-serif font-bold tracking-widest text-white">SAUDIA</span>
                  <span className="text-xs font-serif font-bold tracking-widest text-white">ETIHAD</span>
                  <span className="text-xs font-serif font-bold tracking-widest text-white">TURKISH</span>
                </div>
              </div>
            </div>

            {/* Right Flight Form Widget */}
            <div className="lg:col-span-7 bg-[#0c0c0c] border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl relative">
              <h3 className="text-xl font-serif mb-6 text-white flex items-center gap-2">
                <Plane size={20} className="text-[#D4AF37]" />
                <span>Request Air Quote</span>
              </h3>
              
              <form onSubmit={handleSubmitInquiry} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[9px] uppercase tracking-widest text-white/40 mb-1.5">Departure Airport</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Lahore (LHE)" 
                      className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 px-4 text-xs font-light text-white focus:border-[#D4AF37] outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] uppercase tracking-widest text-white/40 mb-1.5">Destination Airport</label>
                    <input 
                      type="text" 
                      placeholder="e.g. London Heathrow (LHR)" 
                      className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 px-4 text-xs font-light text-white focus:border-[#D4AF37] outline-none"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[9px] uppercase tracking-widest text-white/40 mb-1.5">Travel Class</label>
                    <select className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 px-4 text-xs font-light text-white/80 focus:border-[#D4AF37] outline-none appearance-none">
                      <option value="First Class">First Class</option>
                      <option value="Business Class">Business Class</option>
                      <option value="Economy Premium">Economy Premium</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[9px] uppercase tracking-widest text-white/40 mb-1.5">Departure Date</label>
                    <input 
                      type="date" 
                      className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-4 text-xs font-light text-white/80 focus:border-[#D4AF37] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] uppercase tracking-widest text-white/40 mb-1.5">Passengers</label>
                    <input 
                      type="number" 
                      min="1" 
                      placeholder="1"
                      className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 px-4 text-xs font-light text-white focus:border-[#D4AF37] outline-none"
                    />
                  </div>
                </div>

                {/* Direct User Contact Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-white/5 pt-4 mt-2">
                  <div>
                    <label className="block text-[9px] uppercase tracking-widest text-white/40 mb-1.5">Your Name</label>
                    <input 
                      type="text" 
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      placeholder="Enter Full Name" 
                      className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 px-4 text-xs font-light text-white focus:border-[#D4AF37] outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] uppercase tracking-widest text-white/40 mb-1.5">Your Mobile (WhatsApp)</label>
                    <input 
                      type="tel" 
                      value={formPhone}
                      onChange={(e) => setFormPhone(e.target.value)}
                      placeholder="+92 3XX XXXXXXX" 
                      className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 px-4 text-xs font-light text-white focus:border-[#D4AF37] outline-none"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[9px] uppercase tracking-widest text-white/40 mb-1.5">Your Email</label>
                  <input 
                    type="email" 
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                    placeholder="name@domain.com" 
                    className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 px-4 text-xs font-light text-white focus:border-[#D4AF37] outline-none"
                    required
                  />
                </div>

                <div className="pt-2">
                  <button 
                    type="submit"
                    className="w-full bg-[#D4AF37] text-black font-bold uppercase tracking-widest text-[11px] py-3.5 rounded-lg hover:bg-white hover:shadow-[0_0_25px_rgba(212,175,55,0.3)] transition-all duration-300 cursor-pointer"
                  >
                    Send Air Booking Inquiry
                  </button>
                </div>
              </form>

              {formSuccess && (
                <div className="absolute inset-x-6 bottom-4 bg-[#D4AF37] text-black px-4 py-3 rounded-lg text-xs font-semibold text-center flex items-center justify-center gap-2 animate-fadeIn">
                  <Check size={16} />
                  <span>Quote Request Logged! An agent will call you within 15 minutes.</span>
                </div>
              )}
            </div>

          </div>

        </div>
      </section>

      {/* HOTELS SECTION */}
      <section id="hotels" className="py-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#D4AF37] uppercase tracking-[0.3em] text-xs font-semibold mb-3 block">Five-Star Accommodations</span>
            <h2 className="text-3xl sm:text-5xl font-serif font-light mb-4 italic">Luxury Properties Worldwide</h2>
            <p className="text-white/40 font-light text-sm sm:text-base">Enjoy guaranteed lowest room rates, complementary VIP upgrades, and daily gourmet buffet breakfasts at our premium handpicked properties.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {HOTEL_PROPERTIES.map((hotel, idx) => (
              <div 
                key={idx}
                className="group bg-[#0c0c0c] border border-white/10 rounded-2xl overflow-hidden hover:border-[#D4AF37]/40 transition-all duration-500"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <img 
                    src={hotel.image} 
                    alt={hotel.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700 brightness-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0c] to-transparent"></div>
                  
                  {/* Rating Badge */}
                  <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full flex items-center gap-1.5 text-xs text-white">
                    <Star size={12} className="text-[#D4AF37] fill-[#D4AF37]" />
                    <span className="font-bold">{hotel.rating.toFixed(1)}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center gap-1.5 text-white/40 text-[10px] uppercase tracking-wider mb-2 font-light">
                    <MapPin size={12} className="text-[#D4AF37]" />
                    <span>{hotel.location}</span>
                  </div>

                  <h3 className="text-xl font-serif mb-3 text-white group-hover:text-[#D4AF37] transition-all line-clamp-1">{hotel.name}</h3>
                  <p className="text-xs text-white/50 font-light line-clamp-2 leading-relaxed mb-4">{hotel.description}</p>
                  
                  {/* Amenities */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {hotel.amenities.slice(0, 3).map((amenity, aIdx) => (
                      <span key={aIdx} className="text-[9px] bg-white/5 px-2 py-1 rounded border border-white/5 text-white/70">
                        {amenity}
                      </span>
                    ))}
                    {hotel.amenities.length > 3 && (
                      <span className="text-[9px] bg-white/5 px-2 py-1 rounded border border-white/5 text-[#D4AF37]">
                        +{hotel.amenities.length - 3} More
                      </span>
                    )}
                  </div>

                  {/* Pricing and Action */}
                  <div className="flex items-center justify-between border-t border-white/5 pt-4">
                    <div>
                      <span className="block text-[8px] uppercase tracking-widest text-white/40">Premium Rate</span>
                      <span className="text-[#D4AF37] font-serif font-bold text-sm">{hotel.price}</span>
                    </div>
                    <button 
                      onClick={() => setSelectedHotel(hotel)}
                      className="px-4 py-2 bg-white/5 hover:bg-[#D4AF37] hover:text-black text-[10px] uppercase tracking-widest font-bold border border-white/10 hover:border-transparent rounded-lg transition-all"
                    >
                      Explore Hotel
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* TOUR PACKAGES SECTION */}
      <section id="tour-packages" className="py-24 border-t border-white/5 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <span className="text-[#D4AF37] uppercase tracking-[0.3em] text-xs font-semibold mb-3 block">Selected Luxury Journeys</span>
              <h2 className="text-3xl sm:text-5xl font-serif font-light italic">Featured Tour Packages</h2>
            </div>
            <p className="text-white/40 font-light text-xs sm:text-sm max-w-md mt-4 md:mt-0 leading-relaxed">
              Fully private custom itineraries including premium stays, private luxury chauffeured land transfers, VIP dining slots, and personal multilingual tour curators.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {TOUR_PACKAGES.map((pkg, idx) => (
              <div 
                key={idx}
                className="group relative bg-[#0c0c0c] border border-white/10 rounded-2xl overflow-hidden hover:border-[#D4AF37]/50 transition-all duration-500 hover:shadow-[0_15px_40px_rgba(212,175,55,0.05)] flex flex-col justify-between"
              >
                <div>
                  {/* Aspect Ratio Covered Image */}
                  <div className="relative aspect-[16/10] overflow-hidden w-full">
                    <img 
                      src={pkg.image} 
                      alt={pkg.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700 brightness-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0c] via-transparent to-transparent"></div>
                    
                    {/* Floating Info */}
                    <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[10px] uppercase tracking-wider text-white/80 font-mono flex items-center gap-1">
                      <Clock size={10} className="text-[#D4AF37]" />
                      <span>{pkg.duration}</span>
                    </div>
                  </div>

                  {/* Core Info */}
                  <div className="p-6">
                    <div className="flex items-center gap-1.5 text-[#D4AF37] text-[10px] uppercase tracking-wider font-semibold mb-2">
                      <MapPin size={12} />
                      <span>{pkg.location}</span>
                    </div>
                    
                    <h3 className="text-xl font-serif mb-3 text-white group-hover:text-[#D4AF37] transition-all line-clamp-1">{pkg.title}</h3>
                    <p className="text-xs text-white/50 font-light line-clamp-3 leading-relaxed mb-6">{pkg.description}</p>
                    
                    {/* Highlights Preview */}
                    <div className="space-y-2 mb-6">
                      {pkg.highlights.slice(0, 3).map((hl, hlIdx) => (
                        <div key={hlIdx} className="flex gap-2 items-center text-[11px] text-white/70">
                          <Check size={12} className="text-[#D4AF37]" />
                          <span className="font-light truncate">{hl}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Pricing & CTA */}
                <div className="p-6 pt-0 border-t border-white/5 mt-auto">
                  <div className="flex items-center justify-between pt-4">
                    <div>
                      <span className="block text-[8px] uppercase tracking-widest text-white/40">Investment starts at</span>
                      <span className="text-[#D4AF37] font-serif font-bold text-base">{pkg.price}</span>
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => setSelectedPackage(pkg)}
                        className="px-3.5 py-2 bg-white/5 hover:bg-white/10 text-white text-[10px] uppercase tracking-widest font-bold border border-white/10 rounded-lg transition-all"
                      >
                        Details
                      </button>
                      <button 
                        onClick={() => handleInquireNow("Tour Package", pkg.title)}
                        className="px-3.5 py-2 bg-[#D4AF37] hover:bg-white text-black text-[10px] uppercase tracking-widest font-bold rounded-lg transition-all"
                      >
                        Inquire
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* UMRAH SECTION */}
      <section id="umrah" className="py-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Visual Column */}
            <div className="lg:col-span-6 order-last lg:order-first relative">
              <div className="relative aspect-[16/11] rounded-2xl overflow-hidden border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
                <img 
                  src="https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80" 
                  alt="Holy Kaaba Makkah" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6 text-left">
                  <div className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#D4AF37]/20 border border-[#D4AF37]/30 rounded text-[9px] uppercase tracking-widest text-[#D4AF37] mb-2">
                    <span>Premium Star Accommodation</span>
                  </div>
                  <p className="font-serif text-xl font-light text-white">Direct Kaaba View Suites available</p>
                </div>
              </div>
              
              {/* Overlapping minor image */}
              <div className="absolute -bottom-10 -right-6 w-1/2 aspect-video rounded-xl overflow-hidden border border-white/10 shadow-2xl hidden sm:block">
                <img 
                  src="https://images.unsplash.com/photo-1591604021695-0c69b7c05981?auto=format&fit=crop&w=400&q=80" 
                  alt="Madinah Mosque" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Content Column */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <span className="text-[#D4AF37] uppercase tracking-[0.3em] text-xs font-semibold mb-3">Divine Luxury journeys</span>
              <h2 className="text-3xl sm:text-5xl font-serif font-light mb-6 italic leading-tight">
                Exclusive Umrah Packages & Services
              </h2>
              <p className="text-white/60 font-light text-sm sm:text-base leading-relaxed mb-6">
                Understand the spiritual gravity of Umrah with Tourigo's gold-tier pilgrimage services. We coordinate fully customized and flexible Umrah experiences centered around your spiritual tranquility and maximum physical convenience.
              </p>

              {/* Unique services list */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <div className="p-4 bg-white/5 border border-white/5 hover:border-[#D4AF37]/30 rounded-xl transition-colors">
                  <span className="text-xs uppercase tracking-widest font-bold text-[#D4AF37] block mb-1">Haram-Proximity Hotels</span>
                  <p className="text-[11px] text-white/40 font-light">Stays in Fairmont Clock Tower Makkah and Oberoi Madinah, offering direct elevator access to prayer halls.</p>
                </div>
                <div className="p-4 bg-white/5 border border-white/5 hover:border-[#D4AF37]/30 rounded-xl transition-colors">
                  <span className="text-xs uppercase tracking-widest font-bold text-[#D4AF37] block mb-1">VIP Luxury Land Transfer</span>
                  <p className="text-[11px] text-white/40 font-light">Private GMC Yukon or Mercedes luxury coaches with custom refreshment stocks for journeys between airport, hotel, and ziyarats.</p>
                </div>
                <div className="p-4 bg-white/5 border border-white/5 hover:border-[#D4AF37]/30 rounded-xl transition-colors">
                  <span className="text-xs uppercase tracking-widest font-bold text-[#D4AF37] block mb-1">Direct Visa & Nusuk Prep</span>
                  <p className="text-[11px] text-white/40 font-light">Fast-tracked electronic Umrah visas and instant registration on official Saudi Nusuk portal for hassle-free permits.</p>
                </div>
                <div className="p-4 bg-white/5 border border-white/5 hover:border-[#D4AF37]/30 rounded-xl transition-colors">
                  <span className="text-xs uppercase tracking-widest font-bold text-[#D4AF37] block mb-1">Expert Spiritual Guides</span>
                  <p className="text-[11px] text-white/40 font-light">Private bilingual scholars to guide you and your loved ones through every crucial step of your holy pilgrimage.</p>
                </div>
              </div>

              <div>
                <button 
                  onClick={() => handleInquireNow("Umrah Package", "Luxury Umrah Package")}
                  className="px-8 py-3.5 bg-[#D4AF37] hover:bg-white text-black text-xs font-bold uppercase tracking-widest transition-all duration-300 rounded-lg cursor-pointer inline-flex items-center gap-2"
                >
                  <span>Request Custom Umrah Proposal</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* BLOG SECTION */}
      <section id="blog" className="py-24 border-t border-white/5 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[#D4AF37] uppercase tracking-[0.3em] text-xs font-semibold mb-3 block">Travel Curators' Chronicles</span>
            <h2 className="text-3xl sm:text-5xl font-serif font-light mb-4 italic">Insights & Inspiration</h2>
            <p className="text-white/40 font-light text-sm">Discover travel diaries, insider hacks, and luxury checklists compiled by our director and senior curators.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {BLOG_ARTICLES.map((article, idx) => (
              <div 
                key={article.id}
                className="group bg-[#0c0c0c] border border-white/10 rounded-2xl overflow-hidden hover:border-[#D4AF37]/40 transition-all duration-500 cursor-pointer"
                onClick={() => setSelectedArticle(article)}
              >
                <div className="grid grid-cols-1 sm:grid-cols-12 h-full">
                  
                  {/* Photo Column */}
                  <div className="sm:col-span-5 relative aspect-[16/10] sm:aspect-auto w-full min-h-[180px] overflow-hidden">
                    <img 
                      src={article.image} 
                      alt={article.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                    />
                    <span className="absolute top-4 left-4 bg-black/60 backdrop-blur-md text-[9px] uppercase tracking-wider text-[#D4AF37] font-semibold px-2.5 py-1 rounded">
                      {article.category}
                    </span>
                  </div>

                  {/* Details Column */}
                  <div className="sm:col-span-7 p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3 text-white/40 text-[10px] tracking-wider mb-2 font-mono">
                        <span>{article.date}</span>
                        <span>•</span>
                        <span>{article.readTime}</span>
                      </div>
                      <h3 className="text-lg font-serif text-white group-hover:text-[#D4AF37] transition-all mb-2.5 leading-snug line-clamp-2">
                        {article.title}
                      </h3>
                      <p className="text-xs text-white/50 font-light line-clamp-3 leading-relaxed">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 text-[#D4AF37] text-[10px] font-bold uppercase tracking-widest pt-4 group-hover:gap-2.5 transition-all">
                      <span>Read Entire Article</span>
                      <ChevronRight size={12} />
                    </div>
                  </div>

                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* CONTACT & INQUIRY FORM SECTION */}
      <section id="contact" className="py-24 border-t border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* Contact Details Grid */}
            <div className="lg:col-span-5">
              <span className="text-[#D4AF37] uppercase tracking-[0.3em] text-xs font-semibold mb-3 block">Corporate Headquarters</span>
              <h2 className="text-3xl sm:text-5xl font-serif font-light mb-8 italic">Get In Touch With Tourigo</h2>
              <p className="text-white/50 font-light text-sm sm:text-base leading-relaxed mb-8">
                Ready to turn your travel vision into absolute reality? Drop by our corporate office in Lahore for custom tea and full travel counseling, or drop us an instant request below.
              </p>

              {/* Details Cards */}
              <div className="space-y-6">
                
                <div className="flex gap-4 items-start bg-white/5 p-4 rounded-xl border border-white/5">
                  <div className="p-3 bg-[#D4AF37]/10 rounded-lg text-[#D4AF37]">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-white/40 block mb-1">Corporate Address</span>
                    <p className="text-xs sm:text-sm font-light text-white/80 leading-relaxed">
                      Main Boulevard, Gulberg III, Lahore, Punjab, Pakistan
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start bg-white/5 p-4 rounded-xl border border-white/5">
                  <div className="p-3 bg-[#D4AF37]/10 rounded-lg text-[#D4AF37]">
                    <Phone size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-white/40 block mb-1">Direct Calling line</span>
                    <a href="tel:+923154903519" className="text-xs sm:text-sm font-semibold text-white hover:text-[#D4AF37] font-mono tracking-wide transition-colors">
                      +92 315 4903519
                    </a>
                  </div>
                </div>

                <div className="flex gap-4 items-start bg-white/5 p-4 rounded-xl border border-white/5">
                  <div className="p-3 bg-[#D4AF37]/10 rounded-lg text-[#D4AF37]">
                    <Mail size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-white/40 block mb-1">Official Electronic Mail</span>
                    <a href="mailto:alishanofficial06@gmail.com" className="text-xs sm:text-sm font-light text-white hover:text-[#D4AF37] transition-colors">
                      alishanofficial06@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex gap-4 items-start bg-[#D4AF37]/5 p-4 rounded-xl border border-[#D4AF37]/20">
                  <div className="p-3 bg-[#D4AF37]/10 rounded-lg text-[#D4AF37]">
                    <Clock size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] block mb-1">Consulting Hours</span>
                    <p className="text-xs font-light text-white/70">
                      Monday – Saturday: 10:00 AM – 8:00 PM <br />
                      Sunday: By Appointment Only
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Comprehensive Booking / Inquiry Form */}
            <div className="lg:col-span-7 bg-[#0c0c0c] border border-white/10 rounded-2xl p-6 sm:p-10 shadow-2xl relative">
              <span className="text-[#D4AF37] uppercase tracking-[0.2em] text-[10px] block mb-2 font-semibold">Instant Concierge Queue</span>
              <h3 className="text-2xl sm:text-3xl font-serif mb-6">File A Custom Travel Request</h3>
              
              <form onSubmit={handleSubmitInquiry} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-white/40 mb-2 font-medium">Inquiry Type</label>
                    <select 
                      className="w-full bg-white/5 border border-white/10 rounded-lg py-3 px-4 text-xs font-light text-white focus:border-[#D4AF37] outline-none"
                      value={inquiryType}
                      onChange={(e) => setInquiryType(e.target.value)}
                    >
                      <option value="Tour Package">Premium Tour Packages</option>
                      <option value="Visa Service">Visa Advisory / Slots</option>
                      <option value="Flight Booking">Direct Flight Quotes</option>
                      <option value="Hotel Booking">Hotel Reservations</option>
                      <option value="Umrah Package">Luxury Umrah Packages</option>
                      <option value="General Query">General Inquiry</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-white/40 mb-2 font-medium">Specific Package / Destination</label>
                    <input 
                      type="text" 
                      value={formTarget}
                      onChange={(e) => setFormTarget(e.target.value)}
                      placeholder="e.g. Bali Tour, Schengen Visa" 
                      className="w-full bg-white/5 border border-white/10 rounded-lg py-3 px-4 text-xs font-light text-white focus:border-[#D4AF37] outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-white/40 mb-2 font-medium">Tentative Travel Date</label>
                    <input 
                      type="date" 
                      value={formDate}
                      onChange={(e) => setFormDate(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 px-4 text-xs font-light text-white/80 focus:border-[#D4AF37] outline-none cursor-pointer"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-white/40 mb-2 font-medium">Number of Guests</label>
                    <input 
                      type="number" 
                      min="1" 
                      value={formGuests}
                      onChange={(e) => setFormGuests(e.target.value)}
                      placeholder="1" 
                      className="w-full bg-white/5 border border-white/10 rounded-lg py-3 px-4 text-xs font-light text-white focus:border-[#D4AF37] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-white/40 mb-2 font-medium">Direct WhatsApp Mobile</label>
                    <input 
                      type="tel" 
                      value={formPhone}
                      onChange={(e) => setFormPhone(e.target.value)}
                      placeholder="+92 315 4903519" 
                      className="w-full bg-white/5 border border-white/10 rounded-lg py-3 px-4 text-xs font-light text-white focus:border-[#D4AF37] outline-none"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-white/40 mb-2 font-medium">Full Name</label>
                    <input 
                      type="text" 
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      placeholder="e.g. Muhammad Alishan" 
                      className="w-full bg-white/5 border border-white/10 rounded-lg py-3 px-4 text-xs font-light text-white focus:border-[#D4AF37] outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-white/40 mb-2 font-medium">Your Email Address</label>
                    <input 
                      type="email" 
                      value={formEmail}
                      onChange={(e) => setFormEmail(e.target.value)}
                      placeholder="name@domain.com" 
                      className="w-full bg-white/5 border border-white/10 rounded-lg py-3 px-4 text-xs font-light text-white focus:border-[#D4AF37] outline-none"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-white/40 mb-2 font-medium">Custom Travel Requirements</label>
                  <textarea 
                    rows={4}
                    value={formNotes}
                    onChange={(e) => setFormNotes(e.target.value)}
                    placeholder="Describe meal configurations, specific flight times, hotel view preferences..." 
                    className="w-full bg-white/5 border border-white/10 rounded-lg py-3 px-4 text-xs font-light text-white focus:border-[#D4AF37] outline-none resize-none"
                  ></textarea>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-4 items-center justify-between">
                  {inquiries.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setShowInquiryManager(true)}
                      className="text-[#D4AF37] hover:text-white text-xs font-semibold underline underline-offset-4 cursor-pointer"
                    >
                      View Sent Inquiries ({inquiries.length})
                    </button>
                  )}
                  <button 
                    type="submit"
                    className="w-full sm:w-auto px-8 py-4 bg-[#D4AF37] text-black text-xs font-bold uppercase tracking-widest hover:bg-white hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] transition-all duration-300 rounded-lg cursor-pointer ml-auto"
                  >
                    Submit Premium Request
                  </button>
                </div>
              </form>

              {formSuccess && (
                <div className="absolute inset-x-6 sm:inset-x-10 bottom-6 bg-[#D4AF37] text-black px-4 py-3 rounded-xl text-xs font-semibold text-center flex items-center justify-center gap-2 shadow-2xl animate-fadeIn">
                  <Check size={16} />
                  <span>Your premium itinerary request has been submitted. Our Travel Director will contact you within 15 minutes!</span>
                </div>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER SECTION */}
      <footer className="bg-[#050505] border-t border-white/10 py-16 text-center text-white/40 font-light relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-left mb-16">
            
            <div className="md:col-span-2">
              <span className="text-2xl font-serif tracking-[0.2em] font-light italic text-[#D4AF37] block mb-4">TOURIGO</span>
              <p className="text-xs sm:text-sm text-white/50 leading-relaxed max-w-sm mb-6">
                Tourigo is Pakistan's premier custom holiday curator, flight partner, and elite visa consultancy. Delivering bespoke travel experiences that satisfy the finest standards of premium tourism.
              </p>
              <div className="text-xs font-mono text-white/30 space-y-1">
                <p>Licence ID: GL-9210-A</p>
                <p>Lahore, Pakistan</p>
              </div>
            </div>

            <div>
              <h4 className="text-xs uppercase tracking-[0.25em] text-white font-semibold mb-4">Luxury Portfolios</h4>
              <ul className="space-y-2.5 text-xs">
                <li><button onClick={() => handleNavClick("tour-packages")} className="hover:text-[#D4AF37] transition-all">Schengen & Swiss Alps</button></li>
                <li><button onClick={() => handleNavClick("tour-packages")} className="hover:text-[#D4AF37] transition-all">Bali Culture Tours</button></li>
                <li><button onClick={() => handleNavClick("tour-packages")} className="hover:text-[#D4AF37] transition-all">Cappadocia Fairy Chimneys</button></li>
                <li><button onClick={() => handleNavClick("umrah")} className="hover:text-[#D4AF37] transition-all">Direct Kaaba-View Umrah</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs uppercase tracking-[0.25em] text-white font-semibold mb-4">Quick Shortcuts</h4>
              <ul className="space-y-2.5 text-xs">
                <li><button onClick={() => handleNavClick("about")} className="hover:text-[#D4AF37] transition-all">Our Story</button></li>
                <li><button onClick={() => handleNavClick("visa-services")} className="hover:text-[#D4AF37] transition-all">Visa Guidelines</button></li>
                <li><button onClick={() => handleNavClick("blog")} className="hover:text-[#D4AF37] transition-all">Inspirational Blog</button></li>
                <li><button onClick={() => handleNavClick("contact")} className="hover:text-[#D4AF37] transition-all">Direct Inquiry Form</button></li>
              </ul>
            </div>

          </div>

          <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] font-light">
            <p>© {new Date().getFullYear()} Tourigo Travel & Tours. All Rights Reserved.</p>
            <div className="flex gap-4 mt-4 sm:mt-0">
              <button onClick={() => handleNavClick("about")} className="hover:text-white transition-all">Terms of luxury Service</button>
              <span>•</span>
              <button onClick={() => handleNavClick("about")} className="hover:text-white transition-all">Privacy Policy</button>
            </div>
          </div>
        </div>

        {/* Subtle Gold line bottom */}
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent"></div>
      </footer>


      {/* FLOATING ACTION BUTTONS (BOTTOM-RIGHT CORNER) */}
      <div id="floating-actions" className="fixed bottom-8 right-6 sm:bottom-10 sm:right-10 flex flex-col space-y-4 sm:space-y-5 z-[100] items-center">
        
        {/* Email Button (Top) */}
        <a 
          href="mailto:alishanofficial06@gmail.com" 
          aria-label="Email Tourigo"
          className="w-12 h-12 sm:w-14 sm:h-14 bg-white text-black rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(255,255,255,0.25)] hover:bg-[#D4AF37] hover:text-black hover:scale-110 active:scale-95 transition-all duration-300 group"
        >
          <Mail size={22} className="group-hover:rotate-6 transition-all" />
        </a>

        {/* WhatsApp Button (Bottom) */}
        <a 
          href="https://wa.me/923154903519" 
          aria-label="WhatsApp Chat"
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 sm:w-14 sm:h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(37,211,102,0.35)] hover:scale-110 active:scale-95 transition-all duration-300 hover:shadow-[0_15px_30px_rgba(37,211,102,0.5)] group"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="currentColor" className="group-hover:rotate-6 transition-all">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.94 3.659 1.437 5.63 1.438h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
          </svg>
        </a>

      </div>


      {/* DETAIL MODALS (GLOSS DIALOGS) */}
      
      {/* 1. Tour Package Modal */}
      {selectedPackage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
          <div className="relative bg-[#0c0c0c] border border-white/10 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8">
            <button 
              onClick={() => setSelectedPackage(null)}
              className="absolute top-4 right-4 text-white/50 hover:text-white p-2 rounded-full hover:bg-white/5 transition-all"
            >
              <X size={20} />
            </button>

            <span className="text-[#D4AF37] uppercase tracking-[0.25em] text-[10px] block mb-1.5 font-semibold">{selectedPackage.location}</span>
            <h3 className="text-2xl sm:text-3xl font-serif mb-4 italic">{selectedPackage.title}</h3>
            
            <div className="aspect-video rounded-xl overflow-hidden mb-6 border border-white/10">
              <img src={selectedPackage.image} alt={selectedPackage.title} className="w-full h-full object-cover" />
            </div>

            <p className="text-white/70 font-light text-sm leading-relaxed mb-6">
              {selectedPackage.description}
            </p>

            <div className="grid grid-cols-2 gap-4 mb-6 bg-white/5 p-4 rounded-xl border border-white/5">
              <div>
                <span className="block text-[9px] uppercase tracking-widest text-white/40">Duration</span>
                <span className="text-white text-sm font-mono">{selectedPackage.duration}</span>
              </div>
              <div>
                <span className="block text-[9px] uppercase tracking-widest text-white/40">Premium Investment</span>
                <span className="text-[#D4AF37] text-sm font-serif font-bold">{selectedPackage.price}</span>
              </div>
            </div>

            <h4 className="font-serif text-lg mb-3">Highlights & Perks</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {selectedPackage.highlights.map((item, idx) => (
                <div key={idx} className="flex gap-2 items-center text-xs text-white/80">
                  <div className="p-0.5 bg-[#D4AF37]/10 rounded text-[#D4AF37]">
                    <Check size={12} />
                  </div>
                  <span className="font-light">{item}</span>
                </div>
              ))}
            </div>

            <div className="flex gap-4">
              <button 
                onClick={() => setSelectedPackage(null)}
                className="flex-1 py-3 bg-white/5 hover:bg-white/10 text-white text-xs uppercase tracking-widest font-bold border border-white/10 rounded-lg transition-all"
              >
                Close Window
              </button>
              <button 
                onClick={() => handleInquireNow("Tour Package", selectedPackage.title)}
                className="flex-1 py-3 bg-[#D4AF37] hover:bg-white text-black text-xs uppercase tracking-widest font-bold rounded-lg transition-all"
              >
                Inquire on WhatsApp
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. Visa Service Requirements Modal */}
      {selectedVisa && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
          <div className="relative bg-[#0c0c0c] border border-white/10 rounded-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8">
            <button 
              onClick={() => setSelectedVisa(null)}
              className="absolute top-4 right-4 text-white/50 hover:text-white p-2 rounded-full hover:bg-white/5 transition-all"
            >
              <X size={20} />
            </button>

            <span className="text-[#D4AF37] uppercase tracking-[0.25em] text-[10px] block mb-1.5 font-semibold">Requirement Document Dossier</span>
            <h3 className="text-2xl sm:text-3xl font-serif mb-4 italic">{selectedVisa.country} Visa</h3>
            
            <p className="text-white/60 font-light text-xs sm:text-sm leading-relaxed mb-6">
              {selectedVisa.description}
            </p>

            <div className="bg-white/5 p-4 rounded-xl border border-white/5 mb-6 text-xs flex justify-between">
              <div>
                <span className="text-white/40 block uppercase text-[8px] tracking-widest">Est. Processing</span>
                <span className="text-[#D4AF37] font-mono font-bold">{selectedVisa.processingTime}</span>
              </div>
              <div className="text-right">
                <span className="text-white/40 block uppercase text-[8px] tracking-widest">Advisory Investment</span>
                <span className="text-white font-mono font-bold">{selectedVisa.price}</span>
              </div>
            </div>

            <h4 className="font-serif text-base mb-3 flex items-center gap-2">
              <FileText size={16} className="text-[#D4AF37]" />
              <span>Mandatory Dossier Checklist</span>
            </h4>
            <div className="space-y-2.5 mb-8">
              {selectedVisa.requirements.map((req, idx) => (
                <div key={idx} className="flex gap-2.5 items-start text-xs text-white/80">
                  <div className="p-0.5 bg-[#D4AF37]/10 text-[#D4AF37] rounded mt-0.5">
                    <Check size={12} />
                  </div>
                  <span className="font-light leading-normal">{req}</span>
                </div>
              ))}
            </div>

            <div className="flex gap-4">
              <button 
                onClick={() => setSelectedVisa(null)}
                className="flex-1 py-3 bg-white/5 hover:bg-white/10 text-white text-xs uppercase tracking-widest font-bold border border-white/10 rounded-lg transition-all"
              >
                Go Back
              </button>
              <button 
                onClick={() => handleInquireNow("Visa Service", selectedVisa.country)}
                className="flex-1 py-3 bg-[#D4AF37] hover:bg-white text-black text-xs uppercase tracking-widest font-bold rounded-lg transition-all"
              >
                Apply Dossier Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3. Hotel Property Detail Modal */}
      {selectedHotel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
          <div className="relative bg-[#0c0c0c] border border-white/10 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8">
            <button 
              onClick={() => setSelectedHotel(null)}
              className="absolute top-4 right-4 text-white/50 hover:text-white p-2 rounded-full hover:bg-white/5 transition-all"
            >
              <X size={20} />
            </button>

            <span className="text-[#D4AF37] uppercase tracking-[0.25em] text-[10px] block mb-1.5 font-semibold">{selectedHotel.location}</span>
            <h3 className="text-2xl sm:text-3xl font-serif mb-4 italic">{selectedHotel.name}</h3>
            
            <div className="aspect-video rounded-xl overflow-hidden mb-6 border border-white/10">
              <img src={selectedHotel.image} alt={selectedHotel.name} className="w-full h-full object-cover" />
            </div>

            <p className="text-white/70 font-light text-sm leading-relaxed mb-6">
              {selectedHotel.description}
            </p>

            <div className="grid grid-cols-2 gap-4 mb-6 bg-white/5 p-4 rounded-xl border border-white/5">
              <div>
                <span className="block text-[9px] uppercase tracking-widest text-white/40">Exclusive Member Rate</span>
                <span className="text-[#D4AF37] text-sm font-serif font-bold">{selectedHotel.price}</span>
              </div>
              <div>
                <span className="block text-[9px] uppercase tracking-widest text-white/40">Verified Quality</span>
                <span className="text-white text-sm font-mono flex items-center gap-1">
                  <Star size={12} className="text-[#D4AF37] fill-[#D4AF37]" />
                  <span>{selectedHotel.rating.toFixed(1)} / 5.0 Star</span>
                </span>
              </div>
            </div>

            <h4 className="font-serif text-base mb-3">Premium Amenities Included</h4>
            <div className="grid grid-cols-2 gap-2 mb-8">
              {selectedHotel.amenities.map((item, idx) => (
                <div key={idx} className="flex gap-2 items-center text-xs text-white/80">
                  <div className="p-0.5 bg-[#D4AF37]/10 text-[#D4AF37] rounded">
                    <Check size={10} />
                  </div>
                  <span className="font-light">{item}</span>
                </div>
              ))}
            </div>

            <div className="flex gap-4">
              <button 
                onClick={() => setSelectedHotel(null)}
                className="flex-1 py-3 bg-white/5 hover:bg-white/10 text-white text-xs uppercase tracking-widest font-bold border border-white/10 rounded-lg transition-all"
              >
                Close
              </button>
              <button 
                onClick={() => handleInquireNow("Hotel Booking", selectedHotel.name)}
                className="flex-1 py-3 bg-[#D4AF37] hover:bg-white text-black text-xs uppercase tracking-widest font-bold rounded-lg transition-all"
              >
                Reserve Premium Stay
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 4. Blog Article Full View Overlay */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md overflow-y-auto py-12">
          <div className="relative bg-[#0c0c0c] border border-white/10 rounded-2xl w-full max-w-3xl shadow-2xl p-6 sm:p-10 my-auto">
            <button 
              onClick={() => setSelectedArticle(null)}
              className="absolute top-4 right-4 text-white/50 hover:text-white p-2 rounded-full hover:bg-white/5 transition-all"
            >
              <X size={20} />
            </button>

            <span className="text-[#D4AF37] uppercase tracking-[0.25em] text-[10px] block mb-2 font-semibold">{selectedArticle.category}</span>
            <h3 className="text-2xl sm:text-4xl font-serif mb-4 italic leading-tight">{selectedArticle.title}</h3>
            
            <div className="flex items-center gap-3 text-white/40 text-[11px] tracking-wider mb-6 font-mono">
              <span>{selectedArticle.date}</span>
              <span>•</span>
              <span>{selectedArticle.readTime}</span>
            </div>

            <div className="aspect-[21/9] rounded-xl overflow-hidden mb-8 border border-white/10">
              <img src={selectedArticle.image} alt={selectedArticle.title} className="w-full h-full object-cover" />
            </div>

            <div className="text-white/80 font-light text-sm sm:text-base leading-relaxed space-y-6">
              <p className="font-medium text-white italic">
                {selectedArticle.excerpt}
              </p>
              
              {selectedArticle.category === "Umrah" ? (
                <>
                  <p>
                    Embarking on the sacred pilgrimage of Umrah demands more than just planning; it requires a deep spiritual focus. For the discerning pilgrim, reducing external friction—such as hotel distance, transportation bottlenecks, and visa slots—is crucial to preserving mental clarity for devotion.
                  </p>
                  <p>
                    Choosing the right hotel in Makkah is your highest leverage decision. The Fairmont Makkah Clock Royal Tower, located adjacent to the Holy Haram, offers unparalleled access with dedicated elevators running directly into the Haram prayer areas, meaning zero lost time in transit.
                  </p>
                  <p>
                    Similarly, in Madinah, premium residences like the Oberoi or the Dar Al Taqwa allow instant access to the Prophet’s Mosque, enabling you to participate in quiet nocturnal prayers easily.
                  </p>
                  <p>
                    Always coordinate with licensed VIP transport. Standard coaches can take hours to traverse Makkah to Madinah highways; private, luxury SUVs equipped with experienced bilingual drivers get you there smoothly and safely. Let Tourigo guide your next sacred path.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    Navigating European borders has become a highly technical dossier evaluation. With the Schengen Zone growing, embassies seek comprehensive evidence of deep financial ties to your host country, clear flight routing, and bulletproof travel plans.
                  </p>
                  <p>
                    Many visa applications are declined not because of financial insufficiency, but due to internal inconsistencies in cover letters or travel itineraries.
                  </p>
                  <p>
                    When preparing your files, guarantee that your tax declarations perfectly mirror your 6-month bank statements. Your cover letter must articulate a precise narrative detailing why you must return to Pakistan before your visa expiration.
                  </p>
                  <p>
                    At Tourigo, our specialized legal and tourism council analyzes every single line of your visa proposal dossier to guarantee absolute alignment with European consulate regulations. Get in touch with our specialists today to schedule your profile valuation.
                  </p>
                </>
              )}
            </div>

            <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row gap-4 justify-between items-center">
              <p className="text-xs text-white/40">Curated by Tourigo Editorial Director, Muhammad Alishan</p>
              <button 
                onClick={() => setSelectedArticle(null)}
                className="px-6 py-2.5 bg-white/5 hover:bg-white/10 text-white text-xs uppercase tracking-widest font-bold border border-white/10 rounded-lg transition-all cursor-pointer"
              >
                Close Article
              </button>
            </div>
          </div>
        </div>
      )}


      {/* INQUIRY STATUS MANAGER DRAWER */}
      {showInquiryManager && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-[#0c0c0c] border-l border-white/10 w-full max-w-md h-full p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <Bookmark size={20} className="text-[#D4AF37]" />
                  <h3 className="font-serif text-xl">My Concierge Queue</h3>
                </div>
                <button 
                  onClick={() => setShowInquiryManager(false)}
                  className="p-1 text-white/50 hover:text-white rounded-full hover:bg-white/5 transition-all"
                >
                  <X size={20} />
                </button>
              </div>

              {inquiries.length === 0 ? (
                <div className="text-center py-16 text-white/30">
                  <p className="font-light text-sm mb-4">No logged inquiries in your cache.</p>
                  <button 
                    onClick={() => { setShowInquiryManager(false); handleNavClick("contact"); }}
                    className="text-xs text-[#D4AF37] underline underline-offset-4"
                  >
                    Create standard inquiry
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-xs text-white/40 mb-4">Your current active inquiries are stored locally on your device. Our senior agents have received these queue submissions.</p>
                  
                  {inquiries.map((inq) => (
                    <div 
                      key={inq.id}
                      className="bg-white/5 border border-white/5 hover:border-[#D4AF37]/20 p-4 rounded-xl relative transition-all"
                    >
                      <button 
                        onClick={() => handleDeleteInquiry(inq.id)}
                        className="absolute top-3 right-3 text-white/30 hover:text-red-400 p-1 rounded hover:bg-white/5 transition-all"
                        title="Delete record"
                      >
                        <X size={14} />
                      </button>

                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-[9px] bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-[#D4AF37] px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                          {inq.type}
                        </span>
                        <span className="text-[10px] text-white/40 font-mono">
                          {inq.submittedAt}
                        </span>
                      </div>

                      <h4 className="font-serif text-sm text-white font-medium pr-6">{inq.targetName}</h4>
                      
                      {inq.notes && (
                        <p className="text-[11px] text-white/50 font-light mt-1.5 italic line-clamp-2">
                          "{inq.notes}"
                        </p>
                      )}

                      <div className="mt-3 pt-3 border-t border-white/5 flex justify-between items-center text-[10px]">
                        <span className="text-white/40">Status:</span>
                        <span className="text-[#25D366] font-bold flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#25D366] animate-pulse"></span>
                          <span>{inq.status}</span>
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-6 border-t border-white/5 mt-8">
              <button 
                onClick={() => {
                  if (confirm("Clear your entire inquiry cache?")) {
                    saveInquiries([]);
                  }
                }}
                className="w-full py-2.5 bg-red-950/20 hover:bg-red-900/30 text-red-400 text-[10px] uppercase tracking-widest font-bold rounded-lg border border-red-900/30 transition-all"
              >
                Clear Local Cache
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
