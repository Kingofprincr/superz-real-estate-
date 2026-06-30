import React, { useState } from 'react';
import { Property } from '../types';
import { X, Send, CheckCircle2 } from 'lucide-react';

interface PostPropertyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPostSuccess: (newProperty: Property) => void;
  agentId?: string;
}

const DEFAULT_IMAGES = [
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&q=80&w=600'
];

export default function PostPropertyModal({
  isOpen,
  onClose,
  onPostSuccess,
  agentId = 'agent-1'
}: PostPropertyModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    location: '',
    address: '',
    bedrooms: '3',
    bathrooms: '3',
    sqft: '2500',
    facing: 'East',
    category: 'Villa' as Property['category'],
    description: '',
    amenities: [] as string[],
    mainImageIdx: '0'
  });

  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!isOpen) return null;

  const AMENITIES_LIST = [
    'Private Infinity Pool',
    'Integrated Home Automation',
    'Solar Microgrid Backup',
    'Wine Cellar',
    'Landscaped Zen Garden',
    'Home Theatre room',
    'EV Charging Station',
    'Private Gym'
  ];

  const handleCheckboxChange = (amenity: string) => {
    setFormData(prev => {
      const current = prev.amenities;
      if (current.includes(amenity)) {
        return { ...prev, amenities: current.filter(a => a !== amenity) };
      } else {
        return { ...prev, amenities: [...current, amenity] };
      }
    });
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Property name is required';
    if (!formData.price || isNaN(Number(formData.price)) || Number(formData.price) <= 0) {
      newErrors.price = 'Please enter a valid numeric price';
    }
    if (!formData.location.trim()) newErrors.location = 'Location area is required';
    if (!formData.address.trim()) newErrors.address = 'Full address is required';
    if (!formData.description.trim()) newErrors.description = 'Please provide a detailed description';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const mainImage = DEFAULT_IMAGES[Number(formData.mainImageIdx)] || DEFAULT_IMAGES[0];

    const newProp: Property = {
      id: `SHL-${Math.floor(10000 + Math.random() * 90000)}`,
      name: formData.name,
      price: Number(formData.price),
      currency: 'INR',
      location: formData.location,
      address: formData.address,
      bedrooms: Number(formData.bedrooms),
      bathrooms: Number(formData.bathrooms),
      sqft: Number(formData.sqft),
      facing: formData.facing,
      mainImage: mainImage,
      galleryImages: DEFAULT_IMAGES.filter(img => img !== mainImage),
      status: 'Ready to Move',
      verified: true, // Newly posted properties are live immediately without an agent portal
      category: formData.category,
      agentId: agentId,
      featured: false,
      amenities: formData.amenities,
      description: formData.description,
      yearBuilt: new Date().getFullYear(),
      views: 12
    };

    onPostSuccess(newProp);
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      price: '',
      location: '',
      address: '',
      bedrooms: '3',
      bathrooms: '3',
      sqft: '2500',
      facing: 'East',
      category: 'Villa',
      description: '',
      amenities: [],
      mainImageIdx: '0'
    });
    setSubmitted(false);
    setErrors({});
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4 overflow-y-auto">
      <div 
        className="bg-[#F9F7F2] w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl border border-[#E8E4DB] flex flex-col max-h-[90vh]"
        id="post-property-modal-container"
      >
        {/* Header */}
        <div className="px-8 py-5 border-b border-[#E8E4DB] bg-white flex items-center justify-between shrink-0">
          <div>
            <h2 className="text-xl font-serif font-bold text-[#4A4A35]">Submit New Property</h2>
            <p className="text-xs text-[#8E8A82]">Submit your property details. It will appear instantly on our public listings.</p>
          </div>
          <button 
            onClick={handleReset}
            className="p-1.5 rounded-full hover:bg-[#F9F7F2] text-[#8E8A82] hover:text-[#2D2A26] cursor-pointer"
            id="close-post-modal-btn"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-8 overflow-y-auto flex-1">
          {submitted ? (
            <div className="text-center py-12 flex flex-col items-center" id="post-success-view">
              <div className="w-16 h-16 bg-[#4A5D4E]/10 rounded-full flex items-center justify-center text-[#4A5D4E] mb-6">
                <CheckCircle2 size={40} />
              </div>
              <h3 className="text-2xl font-serif font-bold text-[#4A4A35] mb-2">Submission Successful!</h3>
              <p className="text-sm text-[#8E8A82] max-w-md mx-auto mb-8">
                Your luxury property has been successfully added to our catalog and is now active for users to browse.
              </p>
              <button
                onClick={handleReset}
                className="bg-[#5A5A40] text-white px-8 py-3 rounded-full text-xs font-bold tracking-widest uppercase shadow-md hover:bg-[#4A4A35] transition-colors cursor-pointer"
                id="post-success-close-btn"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6" id="post-property-form">
              {/* Grid 1: Basic Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#8E8A82] mb-1.5">Property Name *</label>
                  <input 
                    type="text"
                    value={formData.name}
                    onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                    placeholder="e.g. Lavender Meadows Villa"
                    className={`w-full bg-white border ${errors.name ? 'border-red-500' : 'border-[#E8E4DB]'} rounded-xl px-4 py-3 text-sm outline-none text-[#2D2A26] focus:border-[#5A5A40]`}
                    id="input-prop-name"
                  />
                  {errors.name && <p className="text-red-500 text-[10px] mt-1 font-semibold">{errors.name}</p>}
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#8E8A82] mb-1.5">Price Estimate (INR) *</label>
                  <input 
                    type="number"
                    value={formData.price}
                    onChange={e => setFormData(p => ({ ...p, price: e.target.value }))}
                    placeholder="e.g. 85000000"
                    className={`w-full bg-white border ${errors.price ? 'border-red-500' : 'border-[#E8E4DB]'} rounded-xl px-4 py-3 text-sm outline-none text-[#2D2A26] focus:border-[#5A5A40]`}
                    id="input-prop-price"
                  />
                  {errors.price && <p className="text-red-500 text-[10px] mt-1 font-semibold">{errors.price}</p>}
                </div>
              </div>

              {/* Grid 2: Categories and Facing */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#8E8A82] mb-1.5">Category</label>
                  <select
                    value={formData.category}
                    onChange={e => setFormData(p => ({ ...p, category: e.target.value as Property['category'] }))}
                    className="w-full bg-white border border-[#E8E4DB] rounded-xl px-4 py-3 text-sm outline-none text-[#2D2A26] focus:border-[#5A5A40]"
                    id="select-prop-category"
                  >
                    <option value="Villa">Villa</option>
                    <option value="Apartment">Apartment</option>
                    <option value="Penthouse">Penthouse</option>
                    <option value="Estate">Estate</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#8E8A82] mb-1.5">Facing</label>
                  <select
                    value={formData.facing}
                    onChange={e => setFormData(p => ({ ...p, facing: e.target.value }))}
                    className="w-full bg-white border border-[#E8E4DB] rounded-xl px-4 py-3 text-sm outline-none text-[#2D2A26] focus:border-[#5A5A40]"
                    id="select-prop-facing"
                  >
                    <option value="East">East</option>
                    <option value="North">North</option>
                    <option value="West">West</option>
                    <option value="South">South</option>
                    <option value="North-East">North-East</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#8E8A82] mb-1.5">Area Size (Sq. Ft)</label>
                  <input 
                    type="number"
                    value={formData.sqft}
                    onChange={e => setFormData(p => ({ ...p, sqft: e.target.value }))}
                    className="w-full bg-white border border-[#E8E4DB] rounded-xl px-4 py-3 text-sm outline-none text-[#2D2A26] focus:border-[#5A5A40]"
                    id="input-prop-sqft"
                  />
                </div>
              </div>

              {/* Grid 3: Beds / Baths */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#8E8A82] mb-1.5">Bedrooms</label>
                  <input 
                    type="number"
                    value={formData.bedrooms}
                    onChange={e => setFormData(p => ({ ...p, bedrooms: e.target.value }))}
                    className="w-full bg-white border border-[#E8E4DB] rounded-xl px-4 py-3 text-sm outline-none text-[#2D2A26] focus:border-[#5A5A40]"
                    id="input-prop-beds"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#8E8A82] mb-1.5">Bathrooms</label>
                  <input 
                    type="number"
                    value={formData.bathrooms}
                    onChange={e => setFormData(p => ({ ...p, bathrooms: e.target.value }))}
                    className="w-full bg-white border border-[#E8E4DB] rounded-xl px-4 py-3 text-sm outline-none text-[#2D2A26] focus:border-[#5A5A40]"
                    id="input-prop-baths"
                  />
                </div>
              </div>

              {/* Locations */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#8E8A82] mb-1.5">Sector Area *</label>
                  <input 
                    type="text"
                    value={formData.location}
                    onChange={e => setFormData(p => ({ ...p, location: e.target.value }))}
                    placeholder="e.g. Sector 54, Golf Course Road"
                    className={`w-full bg-white border ${errors.location ? 'border-red-500' : 'border-[#E8E4DB]'} rounded-xl px-4 py-3 text-sm outline-none text-[#2D2A26] focus:border-[#5A5A40]`}
                    id="input-prop-location"
                  />
                  {errors.location && <p className="text-red-500 text-[10px] mt-1 font-semibold">{errors.location}</p>}
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#8E8A82] mb-1.5">Full Physical Address *</label>
                  <input 
                    type="text"
                    value={formData.address}
                    onChange={e => setFormData(p => ({ ...p, address: e.target.value }))}
                    placeholder="e.g. Tower C, DLF Crest, Gurugram"
                    className={`w-full bg-white border ${errors.address ? 'border-red-500' : 'border-[#E8E4DB]'} rounded-xl px-4 py-3 text-sm outline-none text-[#2D2A26] focus:border-[#5A5A40]`}
                    id="input-prop-address"
                  />
                  {errors.address && <p className="text-red-500 text-[10px] mt-1 font-semibold">{errors.address}</p>}
                </div>
              </div>

              {/* Image Picker */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#8E8A82] mb-2">Select Visual Theme Mock Photo</label>
                <div className="grid grid-cols-4 gap-3">
                  {DEFAULT_IMAGES.map((imgUrl, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setFormData(p => ({ ...p, mainImageIdx: String(idx) }))}
                      className={`relative aspect-video rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                        formData.mainImageIdx === String(idx) ? 'border-[#5A5A40] ring-2 ring-[#5A5A40]/20' : 'border-[#E8E4DB]'
                      }`}
                      id={`mock-img-btn-${idx}`}
                    >
                      <img src={imgUrl} className="w-full h-full object-cover" alt="" referrerPolicy="no-referrer" />
                      {formData.mainImageIdx === String(idx) && (
                        <div className="absolute inset-0 bg-[#5A5A40]/20 flex items-center justify-center text-white">
                          <CheckCircle2 size={18} />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#8E8A82] mb-1.5">Property Description *</label>
                <textarea 
                  rows={4}
                  value={formData.description}
                  onChange={e => setFormData(p => ({ ...p, description: e.target.value }))}
                  placeholder="Describe the architectural uniqueness, local views, layout, and nearby hubs..."
                  className={`w-full bg-white border ${errors.description ? 'border-red-500' : 'border-[#E8E4DB]'} rounded-xl px-4 py-3 text-sm outline-none text-[#2D2A26] focus:border-[#5A5A40]`}
                  id="input-prop-desc"
                />
                {errors.description && <p className="text-red-500 text-[10px] mt-1 font-semibold">{errors.description}</p>}
              </div>

              {/* Amenities checkboxes */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#8E8A82] mb-2">Amenities</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {AMENITIES_LIST.map((amenity, idx) => {
                    const isChecked = formData.amenities.includes(amenity);
                    return (
                      <label 
                        key={idx}
                        className={`flex items-center gap-2.5 p-3 rounded-xl border cursor-pointer select-none transition-colors ${
                          isChecked 
                            ? 'bg-white border-[#5A5A40] text-[#4A4A35]' 
                            : 'bg-white/40 border-[#E8E4DB] text-[#8E8A82] hover:bg-white'
                        }`}
                        id={`amenity-label-${idx}`}
                      >
                        <input 
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => handleCheckboxChange(amenity)}
                          className="w-4 h-4 rounded text-[#5A5A40] focus:ring-[#5A5A40] border-[#E8E4DB] accent-[#5A5A40]"
                        />
                        <span className="text-xs font-semibold">{amenity}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="pt-4 border-t border-[#E8E4DB] flex gap-4 justify-end">
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-6 py-3 border border-[#E8E4DB] rounded-full text-xs font-bold tracking-widest uppercase text-[#5A5A40] hover:bg-white hover:text-[#2D2A26] transition-colors cursor-pointer"
                  id="cancel-post-btn"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#5A5A40] text-white px-8 py-3 rounded-full text-xs font-bold tracking-widest uppercase shadow-md hover:bg-[#4A4A35] transition-colors flex items-center gap-1.5 cursor-pointer"
                  id="submit-post-btn"
                >
                  <Send size={13} />
                  Submit Listing
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
