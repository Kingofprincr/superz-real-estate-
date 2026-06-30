import React from 'react';
import { Property } from '../types';
import { formatINR, formatNumber } from '../utils';
import { Bed, Bath, Compass, Maximize2, ShieldCheck, Heart } from 'lucide-react';

interface PropertyCardProps {
  property: Property;
  onClick: () => void;
  isFavorite: boolean;
  onFavoriteToggle: (e: React.MouseEvent) => void;
  key?: string;
}

export default function PropertyCard({
  property,
  onClick,
  isFavorite,
  onFavoriteToggle
}: PropertyCardProps) {
  return (
    <div 
      onClick={onClick}
      className="bg-white rounded-3xl overflow-hidden border border-[#F0EDE8] hover:border-[#E8E4DB] shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer flex flex-col h-full"
      id={`property-card-${property.id}`}
    >
      {/* Property Image Container */}
      <div className="relative h-60 overflow-hidden shrink-0">
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10 opacity-60 group-hover:opacity-40 transition-opacity"></div>
        <img 
          src={property.mainImage} 
          alt={property.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          referrerPolicy="no-referrer"
        />
        
        {/* Top Badges */}
        <div className="absolute top-4 left-4 z-20 flex flex-wrap gap-2">
          <span className="bg-white/95 text-[#4A4A35] text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full shadow-sm">
            {property.status}
          </span>
          {property.verified && (
            <span className="bg-emerald-600/90 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full flex items-center gap-1 shadow-sm">
              <ShieldCheck size={11} />
              Verified
            </span>
          )}
        </div>

        {/* Favorite Button */}
        <button
          onClick={onFavoriteToggle}
          className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-white/90 text-[#5A5A40] hover:bg-[#5A5A40] hover:text-white shadow-sm hover:scale-110 active:scale-90 transition-all duration-200 cursor-pointer"
          aria-label={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
          id={`favorite-btn-${property.id}`}
        >
          <Heart size={16} fill={isFavorite ? "currentColor" : "none"} className={isFavorite ? "text-red-500" : ""} />
        </button>

        {/* Bottom Details Over Image */}
        <div className="absolute bottom-4 left-4 z-20 text-white">
          <span className="bg-[#5A5A40]/80 backdrop-blur-sm text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md">
            {property.category}
          </span>
        </div>
      </div>

      {/* Property Content */}
      <div className="p-6 flex flex-col flex-1 justify-between">
        <div>
          {/* Price */}
          <div className="text-2xl font-serif font-semibold text-[#4A4A35] mb-2" id={`property-card-price-${property.id}`}>
            {formatINR(property.price)}
          </div>

          {/* Title */}
          <h3 className="text-lg font-serif font-bold text-[#2D2A26] leading-tight mb-1 group-hover:text-[#5A5A40] transition-colors" id={`property-card-title-${property.id}`}>
            {property.name}
          </h3>

          {/* Address */}
          <p className="text-xs text-[#8E8A82] mb-5 flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5 shrink-0 text-[#5A5A40]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
            </svg>
            <span className="truncate">{property.location}</span>
          </p>
        </div>

        {/* Specs Row */}
        <div className="border-t border-[#F0EDE8] pt-4 grid grid-cols-4 gap-2 text-[#5A5A40]">
          <div className="flex flex-col items-center justify-center p-1 bg-[#F9F7F2] rounded-xl" title="Bedrooms">
            <Bed size={14} className="mb-0.5 opacity-80" />
            <span className="text-xs font-bold">{property.bedrooms}</span>
            <span className="text-[8px] text-[#8E8A82] uppercase tracking-tighter">Beds</span>
          </div>

          <div className="flex flex-col items-center justify-center p-1 bg-[#F9F7F2] rounded-xl" title="Bathrooms">
            <Bath size={14} className="mb-0.5 opacity-80" />
            <span className="text-xs font-bold">{property.bathrooms}</span>
            <span className="text-[8px] text-[#8E8A82] uppercase tracking-tighter">Baths</span>
          </div>

          <div className="flex flex-col items-center justify-center p-1 bg-[#F9F7F2] rounded-xl" title="Square Footage">
            <Maximize2 size={14} className="mb-0.5 opacity-80" />
            <span className="text-xs font-bold">{(property.sqft / 1000).toFixed(1)}k</span>
            <span className="text-[8px] text-[#8E8A82] uppercase tracking-tighter">Sq. Ft</span>
          </div>

          <div className="flex flex-col items-center justify-center p-1 bg-[#F9F7F2] rounded-xl" title="Facing">
            <Compass size={14} className="mb-0.5 opacity-80" />
            <span className="text-[10px] font-bold truncate max-w-full text-center">{property.facing[0]}</span>
            <span className="text-[8px] text-[#8E8A82] uppercase tracking-tighter">Facing</span>
          </div>
        </div>
      </div>
    </div>
  );
}
