import React, { useState } from 'react';
import { Property, Inquiry } from '../types';
import { 
  Building2, CheckCircle, Trash2, Clock, Eye, AlertTriangle, 
  PlusCircle, FileText, CheckCircle2, XCircle, Calendar, Sparkles, User
} from 'lucide-react';
import { formatINR } from '../utils';

interface AdminDashboardProps {
  properties: Property[];
  inquiries: Inquiry[];
  onApproveProperty: (id: string) => void;
  onDeleteProperty: (id: string) => void;
  onUpdateInquiryStatus: (id: string, status: Inquiry['status']) => void;
  onAddPropertyDirect: (prop: Property) => void;
}

export default function AdminDashboard({
  properties,
  inquiries,
  onApproveProperty,
  onDeleteProperty,
  onUpdateInquiryStatus,
  onAddPropertyDirect
}: AdminDashboardProps) {
  const [activeSubTab, setActiveSubTab] = useState<'listings' | 'inquiries' | 'add-direct'>('listings');
  const [successMsg, setSuccessMsg] = useState('');

  // Form State for Direct Admin Entry
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    location: '',
    address: '',
    bedrooms: '3',
    bathrooms: '3',
    sqft: '2500',
    facing: 'East',
    category: 'Apartment' as Property['category'],
    mainImage: 'https://images.unsplash.com/photo-1600585154340-be6191dae10c?auto=format&fit=crop&q=80&w=600',
    amenities: '24/7 Gated Security, Private Balcony, High-speed Elevators, Power Backup',
    description: ''
  });

  // Calculate stats
  const totalProps = properties.length;
  const verifiedProps = properties.filter(p => p.verified).length;
  const pendingProps = properties.filter(p => !p.verified).length;
  const totalInquiries = inquiries.length;
  const pendingInquiries = inquiries.filter(i => i.status === 'pending').length;

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.price || !formData.location) return;

    const newProp: Property = {
      id: `SHL-${Math.floor(10000 + Math.random() * 90000)}`,
      name: formData.name,
      price: Number(formData.price),
      currency: 'INR',
      location: formData.location,
      address: formData.address || formData.location,
      bedrooms: Number(formData.bedrooms),
      bathrooms: Number(formData.bathrooms),
      sqft: Number(formData.sqft),
      facing: formData.facing,
      mainImage: formData.mainImage,
      galleryImages: [
        'https://images.unsplash.com/photo-1600607687940-4e2a09cf159d?auto=format&fit=crop&q=80&w=300',
        'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=300'
      ],
      status: 'Ready to Move',
      verified: true, // Admin submissions are live instantly!
      category: formData.category,
      agentId: 'agent-1',
      featured: false,
      amenities: formData.amenities.split(',').map(a => a.trim()).filter(Boolean),
      description: formData.description || `Exquisite, architecturally curated ${formData.category} situated in the ultra-luxury corridor of ${formData.location}. Perfect blend of functional planning and organic textures.`,
      yearBuilt: new Date().getFullYear(),
      views: 12
    };

    onAddPropertyDirect(newProp);
    setSuccessMsg('Successfully published direct live listing!');
    
    // Reset
    setFormData({
      name: '',
      price: '',
      location: '',
      address: '',
      bedrooms: '3',
      bathrooms: '3',
      sqft: '2500',
      facing: 'East',
      category: 'Apartment',
      mainImage: 'https://images.unsplash.com/photo-1600585154340-be6191dae10c?auto=format&fit=crop&q=80&w=600',
      amenities: '24/7 Gated Security, Private Balcony, High-speed Elevators, Power Backup',
      description: ''
    });

    setTimeout(() => {
      setSuccessMsg('');
      setActiveSubTab('listings');
    }, 2500);
  };

  return (
    <div className="space-y-10 text-left animate-fade-in" id="admin-dashboard-container">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#5A5A40] to-[#4A5D4E] rounded-3xl p-8 text-white relative overflow-hidden shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 relative z-10">
          <div className="flex items-center gap-2">
            <span className="bg-emerald-500/80 text-white text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
              Control Panel
            </span>
            <span className="text-[10px] text-amber-200 font-bold uppercase tracking-widest">
              Secured Session
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold">Superz Admin Platform</h1>
          <p className="text-xs text-white/80 max-w-xl">
            Authorize new listing submittals, inspect live client inquiries, and manage the official Superz curated NCR real estate catalog.
          </p>
        </div>
        <div className="absolute right-0 bottom-0 top-0 w-1/3 bg-white/5 skew-x-12 pointer-events-none"></div>
      </div>

      {/* Stats Summary Bento Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4" id="admin-stats-grid">
        {/* Total Listings */}
        <div className="bg-white border border-[#F0EDE8] rounded-2xl p-6 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#F9F7F2] text-[#5A5A40] flex items-center justify-center shrink-0">
            <Building2 size={24} />
          </div>
          <div>
            <span className="block text-[10px] uppercase tracking-wider text-[#8E8A82] font-semibold">Total Listings</span>
            <span className="block text-2xl font-bold text-[#2D2A26] font-serif">{totalProps}</span>
          </div>
        </div>

        {/* Live and Verified */}
        <div className="bg-white border border-[#F0EDE8] rounded-2xl p-6 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <CheckCircle size={24} />
          </div>
          <div>
            <span className="block text-[10px] uppercase tracking-wider text-[#8E8A82] font-semibold">Live & Verified</span>
            <span className="block text-2xl font-bold text-[#2D2A26] font-serif">{verifiedProps}</span>
          </div>
        </div>

        {/* Pending Verifications */}
        <div className="bg-white border border-[#F0EDE8] rounded-2xl p-6 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
            <Clock size={24} />
          </div>
          <div>
            <span className="block text-[10px] uppercase tracking-wider text-[#8E8A82] font-semibold">Pending Approval</span>
            <span className="block text-2xl font-bold text-[#2D2A26] font-serif">{pendingProps}</span>
          </div>
        </div>

        {/* Total Inquiries */}
        <div className="bg-white border border-[#F0EDE8] rounded-2xl p-6 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <FileText size={24} />
          </div>
          <div>
            <span className="block text-[10px] uppercase tracking-wider text-[#8E8A82] font-semibold">Pending Consults</span>
            <span className="block text-2xl font-bold text-[#2D2A26] font-serif">{pendingInquiries} / {totalInquiries}</span>
          </div>
        </div>
      </div>

      {/* Internal Subtabs */}
      <div className="bg-white border border-[#F0EDE8] rounded-3xl p-6 shadow-sm space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F0EDE8] pb-4">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveSubTab('listings')}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeSubTab === 'listings'
                  ? 'bg-[#5A5A40] text-white shadow-sm'
                  : 'bg-[#F9F7F2] text-[#5A5A40] hover:bg-[#E8E4DB]/40'
              }`}
            >
              Catalog Listings ({totalProps})
            </button>
            <button
              onClick={() => setActiveSubTab('inquiries')}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer relative ${
                activeSubTab === 'inquiries'
                  ? 'bg-[#5A5A40] text-white shadow-sm'
                  : 'bg-[#F9F7F2] text-[#5A5A40] hover:bg-[#E8E4DB]/40'
              }`}
            >
              Client Inquiries
              {pendingInquiries > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-rose-500 text-white w-4 h-4 rounded-full text-[9px] font-bold flex items-center justify-center animate-bounce">
                  {pendingInquiries}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveSubTab('add-direct')}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 ${
                activeSubTab === 'add-direct'
                  ? 'bg-[#5A5A40] text-white shadow-sm'
                  : 'bg-[#F9F7F2] text-[#5A5A40] hover:bg-[#E8E4DB]/40'
              }`}
            >
              <PlusCircle size={13} />
              Publish Listing
            </button>
          </div>

          <span className="text-[10px] text-[#8E8A82] font-semibold uppercase tracking-wider">
            Actions update public catalog instantly
          </span>
        </div>

        {/* SUBTAB: LISTINGS MANAGER */}
        {activeSubTab === 'listings' && (
          <div className="space-y-4">
            <div className="overflow-x-auto rounded-2xl border border-[#F0EDE8]">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#F9F7F2] text-[#5A5A40] font-bold uppercase tracking-wider border-b border-[#F0EDE8]">
                    <th className="p-4">Property</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Location</th>
                    <th className="p-4">Price</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0EDE8] text-[#2D2A26]">
                  {properties.map((prop) => (
                    <tr key={prop.id} className="hover:bg-[#F9F7F2]/40 transition-colors">
                      {/* Name with Image thumbnail */}
                      <td className="p-4 font-semibold">
                        <div className="flex items-center gap-3">
                          <img 
                            src={prop.mainImage} 
                            alt="" 
                            className="w-10 h-10 rounded-lg object-cover border border-[#E8E4DB]"
                            referrerPolicy="no-referrer"
                          />
                          <div>
                            <span className="block font-serif text-sm font-bold text-[#4A4A35]">{prop.name}</span>
                            <span className="block text-[10px] text-[#8E8A82] font-mono">{prop.id}</span>
                          </div>
                        </div>
                      </td>

                      {/* Category */}
                      <td className="p-4">
                        <span className="bg-[#E8E4DB]/60 text-[#5A5A40] px-2.5 py-1 rounded-md font-medium">
                          {prop.category}
                        </span>
                      </td>

                      {/* Location */}
                      <td className="p-4 text-[#8E8A82] font-medium max-w-[150px] truncate" title={prop.location}>
                        {prop.location}
                      </td>

                      {/* Price */}
                      <td className="p-4 font-serif font-bold text-[#5A5A40]">
                        {formatINR(prop.price)}
                      </td>

                      {/* Verification Status */}
                      <td className="p-4">
                        {prop.verified ? (
                          <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full font-bold uppercase tracking-wider text-[9px]">
                            <CheckCircle size={10} />
                            Verified & Live
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-700 px-2.5 py-1 rounded-full font-bold uppercase tracking-wider text-[9px] animate-pulse">
                            <Clock size={10} />
                            Pending Admin
                          </span>
                        )}
                      </td>

                      {/* Action buttons */}
                      <td className="p-4 text-right space-x-2">
                        {!prop.verified && (
                          <button
                            onClick={() => onApproveProperty(prop.id)}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-lg font-bold text-[10px] uppercase tracking-wider cursor-pointer shadow-sm"
                          >
                            Approve
                          </button>
                        )}
                        <button
                          onClick={() => {
                            if (window.confirm(`Are you sure you want to delete ${prop.name}?`)) {
                              onDeleteProperty(prop.id);
                            }
                          }}
                          className="bg-white border border-[#E8E4DB] hover:border-rose-300 hover:text-rose-600 text-[#8E8A82] p-1.5 rounded-lg cursor-pointer transition-colors inline-flex items-center"
                          title="Delete Listing"
                        >
                          <Trash2 size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* SUBTAB: INQUIRIES BOARD */}
        {activeSubTab === 'inquiries' && (
          <div className="space-y-4 text-left">
            {inquiries.length === 0 ? (
              <div className="p-12 text-center text-[#8E8A82] border-2 border-dashed border-[#E8E4DB] rounded-2xl">
                No customer inquiries logged yet.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {inquiries.map((inq) => (
                  <div 
                    key={inq.id}
                    className="border border-[#F0EDE8] rounded-2xl p-5 hover:border-[#5A5A40]/30 transition-all flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      {/* Inquiry Header */}
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-serif font-bold text-[#4A4A35] text-sm flex items-center gap-1.5">
                            <User size={14} className="text-[#5A5A40] opacity-80" />
                            {inq.fullName}
                          </h4>
                          <span className="text-[10px] font-mono text-[#8E8A82]">Logged: {new Date(inq.createdAt).toLocaleDateString()}</span>
                        </div>
                        
                        {/* Status Badge */}
                        <span className={`px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                          inq.status === 'pending' ? 'bg-amber-50 text-amber-700' :
                          inq.status === 'scheduled' ? 'bg-blue-50 text-blue-700' :
                          inq.status === 'contacted' ? 'bg-emerald-50 text-emerald-700' :
                          'bg-gray-100 text-gray-500'
                        }`}>
                          {inq.status}
                        </span>
                      </div>

                      {/* Content details */}
                      <div className="bg-[#F9F7F2] p-3 rounded-xl space-y-2">
                        <div className="text-[10px] text-[#8E8A82]">
                          <span className="font-semibold text-[#5A5A40]">Property: </span> 
                          {inq.propertyName || 'General Advisory Session'}
                        </div>
                        <div className="text-xs text-[#2D2A26] italic font-serif">
                          "{inq.message || 'No additional commentary entered.'}"
                        </div>
                      </div>

                      {/* Metadata */}
                      <div className="grid grid-cols-2 gap-2 text-[11px] text-[#8E8A82]">
                        <div><strong className="text-[#4A4A35]">Phone:</strong> {inq.phone}</div>
                        <div><strong className="text-[#4A4A35]">Email:</strong> {inq.email}</div>
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="border-t border-[#F0EDE8] pt-3 mt-4 flex justify-end gap-1.5">
                      {inq.status === 'pending' && (
                        <>
                          <button
                            onClick={() => onUpdateInquiryStatus(inq.id, 'contacted')}
                            className="bg-emerald-50 hover:bg-emerald-100 text-emerald-700 px-2.5 py-1 rounded-lg text-[9px] font-bold uppercase tracking-wider cursor-pointer"
                          >
                            Mark Contacted
                          </button>
                          <button
                            onClick={() => onUpdateInquiryStatus(inq.id, 'scheduled')}
                            className="bg-blue-50 hover:bg-blue-100 text-blue-700 px-2.5 py-1 rounded-lg text-[9px] font-bold uppercase tracking-wider cursor-pointer"
                          >
                            Schedule Tour
                          </button>
                        </>
                      )}
                      {inq.status !== 'cancelled' && (
                        <button
                          onClick={() => onUpdateInquiryStatus(inq.id, 'cancelled')}
                          className="bg-rose-50 hover:bg-rose-100 text-rose-700 px-2.5 py-1 rounded-lg text-[9px] font-bold uppercase tracking-wider cursor-pointer"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* SUBTAB: DIRECT ADMIN ENTRY */}
        {activeSubTab === 'add-direct' && (
          <form onSubmit={handleFormSubmit} className="space-y-6 text-left" id="direct-admin-form">
            {successMsg && (
              <div className="bg-emerald-50 text-emerald-800 p-4 rounded-xl font-semibold text-xs flex items-center gap-2">
                <CheckCircle2 size={16} />
                {successMsg}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Name */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-[#8E8A82] mb-1.5">Property Brand Name</label>
                <input 
                  type="text"
                  required
                  placeholder="e.g., The Magnolia Crest Penthouse"
                  value={formData.name}
                  onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                  className="w-full bg-[#F9F7F2] border border-[#E8E4DB] rounded-xl px-4 py-2.5 text-xs outline-none focus:bg-white text-[#2D2A26] focus:border-[#5A5A40]"
                />
              </div>

              {/* Price in INR */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-[#8E8A82] mb-1.5">Price in INR (numeric)</label>
                <input 
                  type="number"
                  required
                  placeholder="e.g., 85000000"
                  value={formData.price}
                  onChange={e => setFormData(p => ({ ...p, price: e.target.value }))}
                  className="w-full bg-[#F9F7F2] border border-[#E8E4DB] rounded-xl px-4 py-2.5 text-xs outline-none focus:bg-white text-[#2D2A26] focus:border-[#5A5A40]"
                />
              </div>

              {/* Location Corridor */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-[#8E8A82] mb-1.5">Location Neighborhood</label>
                <input 
                  type="text"
                  required
                  placeholder="e.g., DLF Phase IV, Gurugram"
                  value={formData.location}
                  onChange={e => setFormData(p => ({ ...p, location: e.target.value }))}
                  className="w-full bg-[#F9F7F2] border border-[#E8E4DB] rounded-xl px-4 py-2.5 text-xs outline-none focus:bg-white text-[#2D2A26] focus:border-[#5A5A40]"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-[#8E8A82] mb-1.5">Category Class</label>
                <select
                  value={formData.category}
                  onChange={e => setFormData(p => ({ ...p, category: e.target.value as Property['category'] }))}
                  className="w-full bg-[#F9F7F2] border border-[#E8E4DB] rounded-xl px-4 py-2.5 text-xs outline-none focus:bg-white text-[#2D2A26] focus:border-[#5A5A40]"
                >
                  <option value="Villa">Villa</option>
                  <option value="Apartment">Apartment</option>
                  <option value="Penthouse">Penthouse</option>
                  <option value="Estate">Estate</option>
                </select>
              </div>

              {/* Specs - Beds, Baths, Sqft, Facing */}
              <div className="grid grid-cols-4 gap-2 md:col-span-2">
                <div>
                  <label className="block text-[9px] font-bold uppercase tracking-wider text-[#8E8A82] mb-1">Beds</label>
                  <input 
                    type="number"
                    value={formData.bedrooms}
                    onChange={e => setFormData(p => ({ ...p, bedrooms: e.target.value }))}
                    className="w-full bg-[#F9F7F2] border border-[#E8E4DB] rounded-lg px-2.5 py-1.5 text-xs outline-none focus:bg-white text-center"
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-bold uppercase tracking-wider text-[#8E8A82] mb-1">Baths</label>
                  <input 
                    type="number"
                    value={formData.bathrooms}
                    onChange={e => setFormData(p => ({ ...p, bathrooms: e.target.value }))}
                    className="w-full bg-[#F9F7F2] border border-[#E8E4DB] rounded-lg px-2.5 py-1.5 text-xs outline-none focus:bg-white text-center"
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-bold uppercase tracking-wider text-[#8E8A82] mb-1">SqFt Area</label>
                  <input 
                    type="number"
                    value={formData.sqft}
                    onChange={e => setFormData(p => ({ ...p, sqft: e.target.value }))}
                    className="w-full bg-[#F9F7F2] border border-[#E8E4DB] rounded-lg px-2.5 py-1.5 text-xs outline-none focus:bg-white text-center"
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-bold uppercase tracking-wider text-[#8E8A82] mb-1">Facing</label>
                  <input 
                    type="text"
                    value={formData.facing}
                    onChange={e => setFormData(p => ({ ...p, facing: e.target.value }))}
                    className="w-full bg-[#F9F7F2] border border-[#E8E4DB] rounded-lg px-2.5 py-1.5 text-xs outline-none focus:bg-white text-center"
                  />
                </div>
              </div>

              {/* Cover Image URL */}
              <div className="md:col-span-2">
                <label className="block text-[10px] font-bold uppercase tracking-widest text-[#8E8A82] mb-1.5">Main Image Asset URL</label>
                <input 
                  type="url"
                  value={formData.mainImage}
                  onChange={e => setFormData(p => ({ ...p, mainImage: e.target.value }))}
                  className="w-full bg-[#F9F7F2] border border-[#E8E4DB] rounded-xl px-4 py-2.5 text-xs outline-none focus:bg-white text-[#2D2A26] focus:border-[#5A5A40]"
                />
              </div>

              {/* Amenities */}
              <div className="md:col-span-2">
                <label className="block text-[10px] font-bold uppercase tracking-widest text-[#8E8A82] mb-1.5">Amenities (Comma separated)</label>
                <input 
                  type="text"
                  value={formData.amenities}
                  onChange={e => setFormData(p => ({ ...p, amenities: e.target.value }))}
                  className="w-full bg-[#F9F7F2] border border-[#E8E4DB] rounded-xl px-4 py-2.5 text-xs outline-none focus:bg-white text-[#2D2A26] focus:border-[#5A5A40]"
                />
              </div>

              {/* Editorial Description */}
              <div className="md:col-span-2">
                <label className="block text-[10px] font-bold uppercase tracking-widest text-[#8E8A82] mb-1.5">Editorial Narration</label>
                <textarea 
                  rows={4}
                  placeholder="Tell the organic architectural narrative of this premium estate..."
                  value={formData.description}
                  onChange={e => setFormData(p => ({ ...p, description: e.target.value }))}
                  className="w-full bg-[#F9F7F2] border border-[#E8E4DB] rounded-xl px-4 py-2.5 text-xs outline-none focus:bg-white text-[#2D2A26] focus:border-[#5A5A40]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-[#5A5A40] hover:bg-[#4A4A35] text-white rounded-xl text-xs font-bold uppercase tracking-widest shadow-md transition-all cursor-pointer"
            >
              Publish Curated Listing Directly
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
