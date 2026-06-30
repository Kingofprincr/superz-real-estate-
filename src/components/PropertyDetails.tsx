import React, { useState } from 'react';
import { Property, Agent, Inquiry } from '../types';
import { formatINR, formatNumber } from '../utils';
import { 
  Heart, Calendar, Compass, Bed, Bath, Maximize2, MapPin, 
  CheckCircle, MessageCircle, Phone, ArrowLeft, Send, X
} from 'lucide-react';

interface PropertyDetailsProps {
  property: Property;
  agent: Agent;
  onBack: () => void;
  isFavorite: boolean;
  onFavoriteToggle: () => void;
  onScheduleInquiry: (inquiry: Inquiry) => void;
}

export default function PropertyDetails({
  property,
  agent,
  onBack,
  isFavorite,
  onFavoriteToggle,
  onScheduleInquiry
}: PropertyDetailsProps) {
  const [selectedImage, setSelectedImage] = useState<string>(property.mainImage);
  const [scheduleName, setScheduleName] = useState('');
  const [scheduleDate, setScheduleDate] = useState('');
  const [scheduleSuccess, setScheduleSuccess] = useState(false);
  const [showMapModal, setShowMapModal] = useState(false);
  const [phoneDialed, setPhoneDialed] = useState(false);
  const [whatsappMessaged, setWhatsappMessaged] = useState(false);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!scheduleName.trim() || !scheduleDate) return;

    const newInquiry: Inquiry = {
      id: `inq-${Math.floor(1000 + Math.random() * 9000)}`,
      propertyId: property.id,
      propertyName: property.name,
      fullName: scheduleName,
      email: `${scheduleName.toLowerCase().replace(/\s+/g, '')}@example.com`,
      phone: '+91 99999 88888',
      preferredDate: scheduleDate,
      message: `I have scheduled a property tour for "${property.name}" on ${scheduleDate}. Please confirm my gate credentials.`,
      status: 'pending',
      agentId: agent.id,
      createdAt: new Date().toISOString()
    };

    onScheduleInquiry(newInquiry);
    setScheduleSuccess(true);
    setScheduleName('');
    setScheduleDate('');
  };

  const handleAgentAction = (type: 'phone' | 'whatsapp') => {
    if (type === 'phone') {
      setPhoneDialed(true);
      setTimeout(() => setPhoneDialed(false), 3000);
    } else {
      setWhatsappMessaged(true);
      setTimeout(() => setWhatsappMessaged(false), 3000);
    }
  };

  return (
    <div className="space-y-6" id="property-details-container">
      {/* Back button */}
      <div className="text-left">
        <button 
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#5A5A40] hover:text-[#2D2A26] transition-colors cursor-pointer group"
          id="back-to-gallery-btn"
        >
          <ArrowLeft size={14} className="transform group-hover:-translate-x-1 transition-transform" />
          Back to Listings
        </button>
      </div>

      {/* Main Grid layout duplicating the user's Design HTML */}
      <div className="flex flex-col lg:flex-row gap-8 text-left">
        {/* Left Column: Visual Showcase */}
        <div className="flex-1 lg:flex-[1.8] flex flex-col gap-6">
          {/* Hero Visual Card */}
          <div className="flex-1 min-h-[350px] sm:min-h-[480px] relative rounded-3xl overflow-hidden shadow-xl group">
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent z-10 pointer-events-none"></div>
            <img 
              src={selectedImage} 
              className="w-full h-full object-cover transition-all duration-700 ease-out" 
              alt={property.name}
              referrerPolicy="no-referrer"
            />
            
            {/* Badges on left bottom */}
            <div className="absolute bottom-8 left-8 z-20 text-white pr-6">
              <div className="flex gap-2 mb-3">
                <span className="bg-white/20 backdrop-blur-md px-3.5 py-1 rounded-full text-[10px] uppercase font-bold tracking-widest">
                  {property.status}
                </span>
                {property.verified && (
                  <span className="bg-emerald-500/80 px-3.5 py-1 rounded-full text-[10px] uppercase font-bold tracking-widest">
                    Verified
                  </span>
                )}
              </div>
              <h1 className="text-3xl sm:text-4xl font-serif font-bold leading-tight mb-2">
                {property.name}
              </h1>
              <p className="text-white/80 flex items-center gap-1.5 text-xs sm:text-sm">
                <MapPin size={15} className="text-emerald-400 shrink-0" />
                {property.address}
              </p>
            </div>
          </div>
          
          {/* Thumbnails / Gallery Strip */}
          <div className="h-28 flex gap-4 overflow-x-auto pb-1 shrink-0">
            {/* Main photo */}
            <button 
              onClick={() => setSelectedImage(property.mainImage)}
              className={`flex-1 min-w-[70px] rounded-2xl overflow-hidden border-2 cursor-pointer relative ${
                selectedImage === property.mainImage ? 'border-[#5A5A40]' : 'border-transparent'
              }`}
              id="gallery-thumb-main"
            >
              <img src={property.mainImage} className="w-full h-full object-cover" alt="" referrerPolicy="no-referrer" />
            </button>

            {/* Gallery photos */}
            {property.galleryImages.map((imgUrl, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImage(imgUrl)}
                className={`flex-1 min-w-[70px] rounded-2xl overflow-hidden border-2 cursor-pointer relative ${
                  selectedImage === imgUrl ? 'border-[#5A5A40]' : 'border-transparent'
                }`}
                id={`gallery-thumb-${idx}`}
              >
                <img src={imgUrl} className="w-full h-full object-cover" alt="" referrerPolicy="no-referrer" />
              </button>
            ))}

            {/* Dotted interactive map button */}
            <button 
              onClick={() => setShowMapModal(true)}
              className="flex-1 min-w-[100px] rounded-2xl border-2 border-dashed border-[#E8E4DB] hover:border-[#5A5A40] flex items-center justify-center text-[#5A5A40] flex-col gap-1 cursor-pointer transition-colors bg-white/40 hover:bg-[#F9F7F2]"
              id="view-map-strip-btn"
            >
              <svg className="w-6 h-6 text-[#5A5A40]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-1.447-.894L15 7m0 10V7"/>
              </svg>
              <span className="text-[9px] uppercase font-bold tracking-wider">View Map</span>
            </button>
          </div>

          {/* Description Block */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#F0EDE8] space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#A8A49C]">Architectural Description</h3>
            <p className="text-sm text-[#2D2A26] leading-relaxed">
              {property.description}
            </p>

            <div className="pt-6 border-t border-[#F0EDE8] space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-widest text-[#A8A49C]">Featured Amenities</h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {property.amenities.map((amenity, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-[#2D2A26] bg-[#F9F7F2] p-2.5 rounded-xl border border-[#E8E4DB]/20">
                    <CheckCircle size={14} className="text-[#5A5A40] shrink-0" />
                    <span className="font-semibold">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Detail Card & Contact */}
        <div className="flex-1 flex flex-col gap-6 lg:max-w-md w-full">
          {/* Detail specification card */}
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-[#F0EDE8] flex flex-col justify-between">
            <div>
              {/* Price and favorite */}
              <div className="flex justify-between items-start mb-6">
                <div>
                  <span className="text-[10px] text-[#A8A49C] uppercase font-bold tracking-[0.2em]">Price Estimate</span>
                  <div className="text-3xl font-serif font-bold text-[#4A4A35] mt-1" id="details-price-tag">
                    {formatINR(property.price)}
                  </div>
                </div>
                <button 
                  onClick={onFavoriteToggle}
                  className={`p-3 rounded-full border cursor-pointer transition-all ${
                    isFavorite 
                      ? 'bg-red-50 border-red-200 text-red-500 hover:bg-red-100' 
                      : 'border-[#E8E4DB] text-[#5A5A40] hover:bg-[#5A5A40] hover:text-white'
                  }`}
                  id="details-favorite-toggle-btn"
                >
                  <Heart size={20} fill={isFavorite ? "currentColor" : "none"} />
                </button>
              </div>

              {/* Specs Grid */}
              <div className="grid grid-cols-2 gap-y-6 gap-x-4 mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#F9F7F2] rounded-xl flex items-center justify-center text-[#5A5A40] shrink-0">
                    <span className="text-xs font-bold">{property.bedrooms}</span>
                  </div>
                  <div className="text-left">
                    <div className="text-xs font-bold text-[#2D2A26]">{property.bedrooms} Bedrooms</div>
                    <div className="text-[9px] text-[#8E8A82] uppercase tracking-wide">Ready suite</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#F9F7F2] rounded-xl flex items-center justify-center text-[#5A5A40] shrink-0">
                    <span className="text-xs font-bold">{property.bathrooms}</span>
                  </div>
                  <div className="text-left">
                    <div className="text-xs font-bold text-[#2D2A26]">{property.bathrooms} Bathrooms</div>
                    <div className="text-[9px] text-[#8E8A82] uppercase tracking-wide">Fitted bath</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#F9F7F2] rounded-xl flex items-center justify-center text-[#5A5A40] shrink-0">
                    <span className="text-xs font-bold">{(property.sqft / 1000).toFixed(1)}k</span>
                  </div>
                  <div className="text-left">
                    <div className="text-xs font-bold text-[#2D2A26]">{formatNumber(property.sqft)} Sq. Ft</div>
                    <div className="text-[9px] text-[#8E8A82] uppercase tracking-wide">Covered Area</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#F9F7F2] rounded-xl flex items-center justify-center text-[#5A5A40] shrink-0">
                    <span className="text-xs font-bold">{property.facing[0]}</span>
                  </div>
                  <div className="text-left">
                    <div className="text-xs font-bold text-[#2D2A26]">Facing {property.facing}</div>
                    <div className="text-[9px] text-[#8E8A82] uppercase tracking-wide">Solar Entry</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Agent Contact block */}
            <div className="space-y-4 pt-6 border-t border-[#F0EDE8]">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#A8A49C]">Agent Contact</h3>
              <div className="flex items-center gap-4 bg-[#F9F7F2] p-4 rounded-2xl border border-[#E8E4DB]/40 relative">
                <img 
                  src={agent.imageUrl} 
                  className="w-12 h-12 rounded-full ring-2 ring-white shadow-sm object-cover" 
                  alt={agent.name}
                  referrerPolicy="no-referrer"
                />
                <div className="text-left">
                  <div className="text-sm font-bold text-[#4A4A35]">{agent.name}</div>
                  <div className="text-[11px] text-[#A8A49C]">{agent.title}</div>
                </div>
                
                {/* Agent Action dialer buttons */}
                <div className="ml-auto flex gap-2">
                  <button 
                    onClick={() => handleAgentAction('whatsapp')}
                    className="w-10 h-10 bg-emerald-100 text-emerald-700 hover:bg-emerald-200 rounded-full flex items-center justify-center cursor-pointer transition-colors shadow-sm"
                    title="WhatsApp Specialist"
                    id="agent-whatsapp-btn"
                  >
                    <MessageCircle size={16} />
                  </button>
                  <button 
                    onClick={() => handleAgentAction('phone')}
                    className="w-10 h-10 bg-white border border-[#E8E4DB] text-[#5A5A40] hover:bg-[#5A5A40] hover:text-white rounded-full flex items-center justify-center cursor-pointer transition-colors shadow-sm"
                    title="Call Specialist"
                    id="agent-call-btn"
                  >
                    <Phone size={15} />
                  </button>
                </div>
              </div>

              {/* Dial feedback alert inside block */}
              {phoneDialed && (
                <div className="text-[10px] text-center bg-white border border-[#E8E4DB] py-1 rounded-lg text-[#5A5A40] font-semibold animate-fade-in">
                  Dialing {agent.phone} ... (Simulated dialer triggered)
                </div>
              )}
              {whatsappMessaged && (
                <div className="text-[10px] text-center bg-[#E8F5E9] border border-emerald-200 py-1 rounded-lg text-emerald-800 font-semibold animate-fade-in">
                  Opening corporate WhatsApp thread to represent {agent.name}...
                </div>
              )}
            </div>
          </div>

          {/* Quick Action Form: Schedule a Visit */}
          <div className="bg-[#4A5D4E] rounded-3xl p-8 text-white relative overflow-hidden">
            <div className="relative z-10">
              <h4 className="text-xl font-serif font-bold mb-2">Schedule a Visit</h4>
              <p className="text-white/60 text-xs mb-6">Choose your preferred date and our specialist Vikram will handle the rest.</p>
              
              {scheduleSuccess ? (
                <div className="space-y-4 text-center py-4 bg-white/10 p-5 rounded-2xl border border-white/20 animate-fade-in" id="schedule-success-container">
                  <span className="text-2xl">🌿</span>
                  <h5 className="font-serif font-bold text-base text-white">Visit Logged!</h5>
                  <p className="text-[11px] text-white/80 leading-relaxed">
                    Your luxury viewing request has been transferred to Vikram Malhotra. He will review your request shortly.
                  </p>
                  <button 
                    onClick={() => setScheduleSuccess(false)}
                    className="text-white/60 hover:text-white text-[10px] font-bold uppercase tracking-wider underline block mx-auto pt-1 cursor-pointer"
                  >
                    Schedule another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="space-y-3" id="schedule-visit-form">
                  <input 
                    type="text" 
                    required
                    placeholder="Full Name" 
                    value={scheduleName}
                    onChange={(e) => setScheduleName(e.target.value)}
                    className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-sm placeholder:text-white/40 outline-none text-white focus:border-white focus:bg-white/20"
                    id="schedule-input-name"
                  />
                  <div className="flex gap-3 flex-col sm:flex-row">
                    <input 
                      type="date" 
                      required
                      value={scheduleDate}
                      onChange={(e) => setScheduleDate(e.target.value)}
                      className="flex-1 bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-sm outline-none text-white focus:border-white focus:bg-white/20 cursor-pointer"
                      id="schedule-input-date"
                    />
                    <button 
                      type="submit"
                      className="flex-1 bg-white text-[#4A5D4E] hover:bg-[#F9F7F2] font-bold text-sm rounded-xl py-3 tracking-wider uppercase transition-colors cursor-pointer flex items-center justify-center gap-1.5 shadow-md active:scale-95 duration-150"
                      id="schedule-submit-btn"
                    >
                      <Send size={13} />
                      Book Now
                    </button>
                  </div>
                </form>
              )}
            </div>
            {/* Decorative Element */}
            <div className="absolute -right-8 -bottom-8 w-40 h-40 bg-white/5 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>

      {/* Map modal backdrop */}
      {showMapModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[110] flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-3xl overflow-hidden border border-[#E8E4DB] shadow-2xl p-6 relative text-left">
            <button 
              onClick={() => setShowMapModal(false)}
              className="absolute right-5 top-5 p-1 text-[#8E8A82] hover:text-black rounded-full hover:bg-gray-100"
            >
              <X size={20} />
            </button>
            <h3 className="font-serif font-bold text-lg text-[#4A4A35] mb-2">Location Map Overview</h3>
            <p className="text-xs text-[#8E8A82] mb-4">Located securely within {property.location}, near DLF corridors.</p>
            
            {/* Mock Map canvas representation with style */}
            <div className="h-64 bg-[#F9F7F2] border border-[#E8E4DB] rounded-2xl relative flex flex-col items-center justify-center text-center p-6 overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(#E8E4DB_1px,transparent_1px)] [background-size:16px_16px] opacity-40"></div>
              
              {/* Decorative graphic paths representing roads */}
              <div className="absolute top-1/2 left-0 w-full h-1 bg-[#E8E4DB]/40 -translate-y-1/2 rotate-12"></div>
              <div className="absolute top-0 left-1/3 w-1 h-full bg-[#E8E4DB]/40 -translate-x-1/2 -rotate-12"></div>

              {/* Pin indicator */}
              <div className="relative z-10 w-12 h-12 bg-[#5A5A40] rounded-full flex items-center justify-center text-white shadow-lg animate-bounce">
                <MapPin size={24} />
              </div>
              <div className="relative z-10 font-bold text-xs text-[#4A4A35] bg-white border border-[#E8E4DB] px-3 py-1.5 rounded-full shadow-md mt-3">
                {property.name} (Secured Gate Entry)
              </div>
            </div>
            
            <button
              onClick={() => setShowMapModal(false)}
              className="mt-4 w-full bg-[#5A5A40] text-white py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-[#4A4A35]"
            >
              Close Map Mapbox
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
