import React, { useState, useEffect } from 'react';
import { Property, Agent, BlogPost, Inquiry } from './types';
import { 
  INITIAL_PROPERTIES, 
  INITIAL_AGENTS, 
  INITIAL_BLOG_POSTS, 
  INITIAL_INQUIRIES 
} from './data';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PropertyCard from './components/PropertyCard';
import PropertyDetails from './components/PropertyDetails';
import InsightsSection from './components/InsightsSection';
import PostPropertyModal from './components/PostPropertyModal';
import AdminDashboard from './components/AdminDashboard';
import AdminAuthModal from './components/AdminAuthModal';
import AuthGate from './components/AuthGate';
import { 
  Search, SlidersHorizontal, Eye, Star, Info, Compass, 
  ChevronRight, Building2, Landmark, CheckCircle
} from 'lucide-react';
import { formatINR } from './utils';

export default function App() {
  // --- Persistent States from LocalStorage ---
  const [properties, setProperties] = useState<Property[]>(() => {
    const saved = localStorage.getItem('snehil_properties');
    return saved ? JSON.parse(saved) : INITIAL_PROPERTIES;
  });

  const [inquiries, setInquiries] = useState<Inquiry[]>(() => {
    const saved = localStorage.getItem('snehil_inquiries');
    return saved ? JSON.parse(saved) : INITIAL_INQUIRIES;
  });

  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('snehil_favorites');
    return saved ? JSON.parse(saved) : ['SHL-99238']; // default favorite
  });

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    const saved = localStorage.getItem('snehil_isAuthenticated');
    return saved === 'true';
  });

  const [userName, setUserName] = useState<string>(() => {
    return localStorage.getItem('snehil_userName') || '';
  });

  const [userEmail, setUserEmail] = useState<string>(() => {
    return localStorage.getItem('snehil_userEmail') || '';
  });

  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    const saved = localStorage.getItem('snehil_isAdmin');
    return saved === 'true';
  });

  // --- UI Routing / Display States ---
  const [currentTab, setCurrentTab] = useState<string>('properties'); // 'properties' | 'insights' | 'about' | 'admin-dashboard'
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  
  // --- Modals State ---
  const [isPostOpen, setIsPostOpen] = useState(false);
  const [isAdminAuthOpen, setIsAdminAuthOpen] = useState(false);

  // --- Filters State ---
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [priceRange, setPriceRange] = useState<string>('All');
  const [bedroomsFilter, setBedroomsFilter] = useState<string>('All');
  const [showFiltersPanel, setShowFiltersPanel] = useState(false);

  // --- Synchronize Changes in LocalStorage ---
  useEffect(() => {
    localStorage.setItem('snehil_properties', JSON.stringify(properties));
  }, [properties]);

  useEffect(() => {
    localStorage.setItem('snehil_inquiries', JSON.stringify(inquiries));
  }, [inquiries]);

  useEffect(() => {
    localStorage.setItem('snehil_favorites', JSON.stringify(favorites));
  }, [favorites]);

  // --- Interaction Handlers ---
  const handleFavoriteToggle = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fId => fId !== id) : [...prev, id]
    );
  };

  const handleInquirySubmit = (newInquiry: Inquiry) => {
    setInquiries(prev => [newInquiry, ...prev]);
  };

  const handlePostSuccess = (newProp: Property) => {
    setProperties(prev => [newProp, ...prev]);
  };

  const handleApproveProperty = (id: string) => {
    setProperties(prev => prev.map(p => p.id === id ? { ...p, verified: true } : p));
  };

  const handleDeleteProperty = (id: string) => {
    setProperties(prev => prev.filter(p => p.id !== id));
    if (selectedProperty?.id === id) {
      setSelectedProperty(null);
    }
  };

  const handleUpdateInquiryStatus = (id: string, status: Inquiry['status']) => {
    setInquiries(prev => prev.map(i => i.id === id ? { ...i, status } : i));
  };

  const handleAddPropertyDirect = (prop: Property) => {
    setProperties(prev => [prop, ...prev]);
  };

  const handleAdminLogout = () => {
    setIsAdmin(false);
    localStorage.removeItem('snehil_isAdmin');
    setCurrentTab('properties');
  };

  const handleAdminLoginSuccess = () => {
    setIsAdmin(true);
    localStorage.setItem('snehil_isAdmin', 'true');
    setIsAuthenticated(true);
    localStorage.setItem('snehil_isAuthenticated', 'true');
    if (!userName) {
      setUserName('Superz Administrator');
      localStorage.setItem('snehil_userName', 'Superz Administrator');
    }
    setCurrentTab('admin-dashboard');
  };

  const handleAuthSuccess = (email: string, name: string, isAdminUser: boolean) => {
    setIsAuthenticated(true);
    setUserName(name || 'Premium Member');
    setUserEmail(email);
    localStorage.setItem('snehil_isAuthenticated', 'true');
    localStorage.setItem('snehil_userName', name || 'Premium Member');
    localStorage.setItem('snehil_userEmail', email);

    if (isAdminUser) {
      setIsAdmin(true);
      localStorage.setItem('snehil_isAdmin', 'true');
      setCurrentTab('admin-dashboard');
    } else {
      setIsAdmin(false);
      localStorage.removeItem('snehil_isAdmin');
      setCurrentTab('properties');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setIsAdmin(false);
    setUserName('');
    setUserEmail('');
    localStorage.removeItem('snehil_isAuthenticated');
    localStorage.removeItem('snehil_isAdmin');
    localStorage.removeItem('snehil_userName');
    localStorage.removeItem('snehil_userEmail');
    setCurrentTab('properties');
  };

  const handleTabChange = (tabId: string) => {
    setCurrentTab(tabId);
    setSelectedProperty(null); // Reset detail view when switching main tabs
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // --- Filtering Logic ---
  // Users submit properties which start unverified. Public users only see verified properties!
  // Logged-in Agents / Admins see their pending properties on their dashboard, but public gallery is strictly vetted.
  const publicVerifiedProperties = properties.filter(p => p.verified);

  const filteredProperties = publicVerifiedProperties.filter((prop) => {
    const matchesSearch = 
      prop.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prop.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prop.address.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = activeCategory === 'All' || prop.category === activeCategory;
    
    let matchesPrice = true;
    if (priceRange === 'under-5cr') {
      matchesPrice = prop.price < 50000000;
    } else if (priceRange === '5to10cr') {
      matchesPrice = prop.price >= 50000000 && prop.price <= 100000000;
    } else if (priceRange === 'above-10cr') {
      matchesPrice = prop.price > 100000000;
    }

    const matchesBeds = bedroomsFilter === 'All' || prop.bedrooms === Number(bedroomsFilter);

    return matchesSearch && matchesCategory && matchesPrice && matchesBeds;
  });

  // Fetch agent details for the detail viewer
  const getPropertyAgent = (prop: Property): Agent => {
    return INITIAL_AGENTS.find(a => a.id === prop.agentId) || INITIAL_AGENTS[0];
  };

  // Hero Spotlight Property (By default Olive Grove Estate, or the first featured)
  const heroProperty = properties.find(p => p.id === 'SHL-99238') || properties[0];

  // Global Auth Guard View
  if (!isAuthenticated) {
    return <AuthGate onAuthSuccess={handleAuthSuccess} />;
  }

  return (
    <div className="min-h-screen bg-[#F9F7F2] font-sans text-[#2D2A26] flex flex-col justify-between" id="app-viewport">
      
      {/* Navigation */}
      <Navbar 
        currentTab={currentTab}
        setCurrentTab={handleTabChange}
        onPostClick={() => setIsPostOpen(true)}
        isAdmin={isAdmin}
        onAdminClick={() => setIsAdminAuthOpen(true)}
        onLogout={handleLogout}
        userName={userName}
      />

      {/* Main Wrapper */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-8 py-8 md:py-12">
        
        {/* TAB: PROPERTIES & SEARCH */}
        {currentTab === 'properties' && (
          <div className="space-y-12 animate-fade-in" id="tab-properties-explorer">
            
            {/* If a property is selected, show details view */}
            {selectedProperty ? (
              <PropertyDetails 
                property={selectedProperty}
                agent={getPropertyAgent(selectedProperty)}
                onBack={() => setSelectedProperty(null)}
                isFavorite={favorites.includes(selectedProperty.id)}
                onFavoriteToggle={() => handleFavoriteToggle(selectedProperty.id)}
                onScheduleInquiry={handleInquirySubmit}
              />
            ) : (
              // Else, show search catalog & list
              <div className="space-y-12">
                
                {/* Hero Showcase Spotlight */}
                {heroProperty && (
                  <div 
                    onClick={() => setSelectedProperty(heroProperty)}
                    className="relative rounded-3xl overflow-hidden h-[350px] sm:h-[480px] shadow-xl group cursor-pointer border border-[#E8E4DB]/40 text-left"
                    id="hero-showcase-card"
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent z-10"></div>
                    <img 
                      src={heroProperty.mainImage} 
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700 ease-out" 
                      alt="Spotlight Listing"
                      referrerPolicy="no-referrer"
                    />
                    
                    <div className="absolute bottom-8 left-8 sm:bottom-12 sm:left-12 z-20 text-white max-w-2xl pr-4">
                      <div className="flex gap-2 mb-3">
                        <span className="bg-[#5A5A40] text-white px-3 py-1 rounded-full text-[10px] uppercase font-bold tracking-widest">
                          Advisors Choice
                        </span>
                        <span className="bg-emerald-500/80 text-white px-3 py-1 rounded-full text-[10px] uppercase font-bold tracking-widest">
                          Verified
                        </span>
                      </div>
                      
                      <h2 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight mb-2 group-hover:text-amber-100 transition-colors">
                        {heroProperty.name}
                      </h2>
                      <p className="text-white/80 text-xs sm:text-sm flex items-center gap-1.5 mb-4 font-medium">
                        <Compass size={14} className="text-emerald-300" />
                        {heroProperty.location}
                      </p>
                      
                      <div className="flex flex-wrap items-center gap-6 text-xs text-white/90 font-semibold bg-white/10 backdrop-blur-md px-4 py-3 rounded-2xl w-fit">
                        <span>{heroProperty.bedrooms} Beds</span>
                        <span className="opacity-40">|</span>
                        <span>{heroProperty.bathrooms} Baths</span>
                        <span className="opacity-40">|</span>
                        <span>{(heroProperty.sqft / 1000).toFixed(1)}k SqFt</span>
                        <span className="opacity-40">|</span>
                        <span className="text-[#F9F7F2] font-serif font-extrabold">{formatINR(heroProperty.price)}</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Filter and Search Panel */}
                <div className="bg-white border border-[#F0EDE8] rounded-3xl p-6 sm:p-8 shadow-sm text-left space-y-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <h3 className="text-lg font-serif font-bold text-[#4A4A35]">Find Luxury Sanctum</h3>
                      <p className="text-xs text-[#8E8A82]">Filter through verified luxury estates across Delhi NCR corridors.</p>
                    </div>

                    {/* Toggle filters */}
                    <button
                      onClick={() => setShowFiltersPanel(!showFiltersPanel)}
                      className={`px-4 py-2.5 rounded-full border border-[#E8E4DB] text-xs font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer transition-colors ${
                        showFiltersPanel ? 'bg-[#5A5A40] text-white border-[#5A5A40]' : 'text-[#5A5A40] hover:bg-[#F9F7F2]'
                      }`}
                      id="toggle-filters-btn"
                    >
                      <SlidersHorizontal size={14} />
                      {showFiltersPanel ? 'Hide Controls' : 'Search Filters'}
                    </button>
                  </div>

                  {/* Main search bar */}
                  <div className="relative">
                    <Search className="absolute left-4 top-3.5 text-[#5A5A40] opacity-60" size={18} />
                    <input 
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search by neighborhood, complex, developer..."
                      className="w-full bg-[#F9F7F2] border border-[#E8E4DB] rounded-2xl pl-12 pr-4 py-3.5 text-sm outline-none text-[#2D2A26] focus:border-[#5A5A40] focus:bg-white"
                      id="main-property-search"
                    />
                  </div>

                  {/* Expandable filters panels */}
                  {showFiltersPanel && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#F0EDE8] animate-fade-in" id="expanded-filters-panel">
                      {/* Price select */}
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-widest text-[#8E8A82] mb-1.5">Price Bracket</label>
                        <select
                          value={priceRange}
                          onChange={(e) => setPriceRange(e.target.value)}
                          className="w-full bg-white border border-[#E8E4DB] rounded-xl px-3.5 py-2.5 text-xs outline-none text-[#2D2A26] focus:border-[#5A5A40]"
                        >
                          <option value="All">All Price Points</option>
                          <option value="under-5cr">Under ₹5.0 Crore</option>
                          <option value="5to10cr">₹5.0 Cr - ₹10.0 Crore</option>
                          <option value="above-10cr">Above ₹10.0 Crore</option>
                        </select>
                      </div>

                      {/* Bedrooms select */}
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-widest text-[#8E8A82] mb-1.5">Beds Minimum</label>
                        <select
                          value={bedroomsFilter}
                          onChange={(e) => setBedroomsFilter(e.target.value)}
                          className="w-full bg-white border border-[#E8E4DB] rounded-xl px-3.5 py-2.5 text-xs outline-none text-[#2D2A26] focus:border-[#5A5A40]"
                        >
                          <option value="All">All Bedroom Layouts</option>
                          <option value="2">2 Bedrooms</option>
                          <option value="3">3 Bedrooms</option>
                          <option value="4">4 Bedrooms</option>
                          <option value="5">5+ Bedrooms</option>
                        </select>
                      </div>

                      {/* Reset filter buttons */}
                      <div className="flex items-end">
                        <button
                          onClick={() => {
                            setSearchQuery('');
                            setActiveCategory('All');
                            setPriceRange('All');
                            setBedroomsFilter('All');
                          }}
                          className="w-full py-2.5 bg-[#F9F7F2] border border-[#E8E4DB] hover:bg-white text-[#5A5A40] rounded-xl text-xs font-semibold tracking-wider transition-colors cursor-pointer"
                        >
                          Clear All Filters
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Horizontal Category Pill Tabs */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {['All', 'Villa', 'Apartment', 'Penthouse', 'Estate'].map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`px-4 py-2 rounded-lg text-xs font-semibold tracking-wider transition-all duration-200 cursor-pointer ${
                          activeCategory === cat
                            ? 'bg-[#5A5A40] text-white shadow-sm font-bold'
                            : 'bg-white border border-[#E8E4DB] text-[#5A5A40] hover:bg-[#F9F7F2]'
                        }`}
                        id={`category-tab-${cat.toLowerCase()}`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Properties Grid */}
                <div>
                  {filteredProperties.length === 0 ? (
                    <div className="bg-white border border-[#F0EDE8] rounded-3xl p-16 text-center text-[#8E8A82] space-y-3" id="properties-empty-state">
                      <Info className="mx-auto text-[#5A5A40] opacity-40" size={40} />
                      <h4 className="text-lg font-serif font-bold text-[#4A4A35]">No Matching Sanctums</h4>
                      <p className="text-xs max-w-sm mx-auto">
                        We couldn't identify any verified public listings matching your exact coordinates or price criteria. Please refine your filter options.
                      </p>
                      <button 
                        onClick={() => {
                          setSearchQuery('');
                          setActiveCategory('All');
                          setPriceRange('All');
                          setBedroomsFilter('All');
                        }}
                        className="text-xs font-bold text-[#5A5A40] underline mt-2 inline-block cursor-pointer"
                      >
                        Reset Search Parameters
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8" id="properties-public-grid">
                      {filteredProperties.map((prop) => (
                        <PropertyCard 
                          key={prop.id}
                          property={prop}
                          onClick={() => setSelectedProperty(prop)}
                          isFavorite={favorites.includes(prop.id)}
                          onFavoriteToggle={(e) => handleFavoriteToggle(prop.id, e)}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB: ADMIN DASHBOARD */}
        {currentTab === 'admin-dashboard' && isAdmin && (
          <AdminDashboard 
            properties={properties}
            inquiries={inquiries}
            onApproveProperty={handleApproveProperty}
            onDeleteProperty={handleDeleteProperty}
            onUpdateInquiryStatus={handleUpdateInquiryStatus}
            onAddPropertyDirect={handleAddPropertyDirect}
          />
        )}

        {/* TAB: INSIGHTS (BLOG) */}
        {currentTab === 'insights' && (
          <InsightsSection 
            posts={INITIAL_BLOG_POSTS}
          />
        )}

        {/* TAB: ABOUT US */}
        {currentTab === 'about' && (
          <div className="max-w-4xl mx-auto space-y-16 text-left animate-fade-in" id="about-us-container">
            {/* Editorial Heading */}
            <div className="space-y-4 text-center md:text-left">
              <span className="text-[10px] text-[#A8A49C] uppercase font-bold tracking-[0.25em]">Our Heritage</span>
              <h1 className="text-4xl sm:text-5xl font-serif font-bold text-[#4A4A35] leading-tight">
                Crafting Legacies Across generations
              </h1>
              <p className="text-sm text-[#8E8A82] max-w-xl">
                Founded with a vision to redefine real estate advisory services, Superz Real Estate provides Bespoke property representation rooted in discretion, integrity, and elite market knowledge.
              </p>
            </div>

            {/* Split layout block */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h3 className="text-2xl font-serif font-bold text-[#4A4A35]">Organic Luxury & Architectural Care</h3>
                <p className="text-sm text-[#2D2A26] leading-relaxed">
                  We believe that premium property represents far more than concrete dimensions and transaction yields—it serves as the ultimate anchor of your life and family security. 
                </p>
                <p className="text-xs text-[#8E8A82] leading-relaxed">
                  Our catalog emphasizes architectural masterpieces celebrating the natural aesthetic. We curate estates crafted with breathing clay surfaces, unpolished travertine, solar autonomy, and integrated ecosystems that align with our "Natural Tones" design theme.
                </p>
                
                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#E8E4DB]">
                  <div>
                    <div className="text-3xl font-serif font-bold text-[#5A5A40]">₹1.2k+ Cr</div>
                    <div className="text-[9px] uppercase tracking-wider text-[#8E8A82]">Secured Assets</div>
                  </div>
                  <div>
                    <div className="text-3xl font-serif font-bold text-[#5A5A40]">98.6%</div>
                    <div className="text-[9px] uppercase tracking-wider text-[#8E8A82]">Vetting Score</div>
                  </div>
                  <div>
                    <div className="text-3xl font-serif font-bold text-[#5A5A40]">14+ Yrs</div>
                    <div className="text-[9px] uppercase tracking-wider text-[#8E8A82]">Advisory Years</div>
                  </div>
                </div>
              </div>

              {/* Decorative side illustration */}
              <div className="relative rounded-3xl overflow-hidden aspect-square shadow-xl">
                <img 
                  src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=600" 
                  alt="Aesthetic Luxury Living"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Guiding Principles */}
            <div className="bg-white border border-[#F0EDE8] rounded-3xl p-8 sm:p-12 space-y-6">
              <h3 className="text-center font-serif text-2xl text-[#4A4A35]">Our Three Foundations</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
                <div className="space-y-2">
                  <div className="w-10 h-10 bg-[#F9F7F2] text-[#5A5A40] rounded-xl flex items-center justify-center font-serif font-bold">1</div>
                  <h4 className="font-serif font-bold text-[#2D2A26]">Discrete Client Care</h4>
                  <p className="text-xs text-[#8E8A82] leading-relaxed">Absolute professional security, protecting identity, asset registers, and private locations with complete corporate legal protocols.</p>
                </div>

                <div className="space-y-2">
                  <div className="w-10 h-10 bg-[#F9F7F2] text-[#5A5A40] rounded-xl flex items-center justify-center font-serif font-bold">2</div>
                  <h4 className="font-serif font-bold text-[#2D2A26]">Rigorous Vetting</h4>
                  <p className="text-xs text-[#8E8A82] leading-relaxed">No low-tier listings. Every estate is personally surveyed by a lead representative, inspecting structure, title, utilities, and location.</p>
                </div>

                <div className="space-y-2">
                  <div className="w-10 h-10 bg-[#F9F7F2] text-[#5A5A40] rounded-xl flex items-center justify-center font-serif font-bold">3</div>
                  <h4 className="font-serif font-bold text-[#2D2A26]">Organic Living</h4>
                  <p className="text-xs text-[#8E8A82] leading-relaxed">Promoting housing solutions prioritizing green insulation, solar integration, structural landscape harmony, and healthy textures.</p>
                </div>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* Footer */}
      <Footer 
        listingId={selectedProperty ? selectedProperty.id : "SHL-99238"}
        updatedTime={selectedProperty ? `Views: ${selectedProperty.views}` : "Updated: 2 hours ago"}
        inquiryCount={inquiries.filter(i => i.status === 'pending').length || 14}
      />

      {/* --- Post Property Modal (Submit Listing) --- */}
      <PostPropertyModal 
        isOpen={isPostOpen}
        onClose={() => setIsPostOpen(false)}
        onPostSuccess={handlePostSuccess}
      />

      {/* --- Admin Authentication Modal --- */}
      <AdminAuthModal 
        isOpen={isAdminAuthOpen}
        onClose={() => setIsAdminAuthOpen(false)}
        onLoginSuccess={handleAdminLoginSuccess}
      />

    </div>
  );
}
