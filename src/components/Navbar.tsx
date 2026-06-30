import React, { useState } from 'react';
import { Menu, X, PlusCircle, ShieldCheck, LogOut } from 'lucide-react';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  onPostClick: () => void;
  isAdmin: boolean;
  onAdminClick: () => void;
  onLogout: () => void;
  userName: string;
}

export default function Navbar({
  currentTab,
  setCurrentTab,
  onPostClick,
  isAdmin,
  onAdminClick,
  onLogout,
  userName
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'properties', label: 'Properties' },
    { id: 'insights', label: 'Insights' },
    { id: 'about', label: 'About Us' },
  ];

  const handleNavClick = (tabId: string) => {
    setCurrentTab(tabId);
    setMobileMenuOpen(false);
  };

  return (
    <nav className="h-20 px-4 sm:px-10 border-b border-[#E8E4DB] flex items-center justify-between bg-white/50 backdrop-blur-md shrink-0 sticky top-0 z-50">
      {/* Brand Logo */}
      <div className="flex items-center gap-12">
        <button 
          onClick={() => handleNavClick('properties')}
          className="flex items-center gap-2 cursor-pointer text-left"
          id="nav-logo-btn"
        >
          <div className="w-10 h-10 bg-[#5A5A40] rounded-lg flex items-center justify-center text-white shrink-0 shadow-sm">
            <span className="font-serif text-2xl font-semibold leading-none">S</span>
          </div>
          <div>
            <span className="text-xl font-extrabold tracking-tight text-[#4A4A35] block leading-none">SUPERZ</span>
            <span className="font-sans font-light opacity-60 uppercase text-[9px] tracking-widest block mt-0.5">Real Estate</span>
          </div>
        </button>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-8 text-xs font-semibold uppercase tracking-widest text-[#5A5A40]">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`pb-1 transition-all border-b-2 hover:opacity-100 cursor-pointer ${
                currentTab === link.id
                  ? 'border-[#5A5A40] text-[#4A4A35] opacity-100 font-bold'
                  : 'border-transparent opacity-60 hover:border-[#5A5A40]/30'
              }`}
              id={`nav-link-${link.id}`}
            >
              {link.label}
            </button>
          ))}
          {isAdmin && (
            <button
              onClick={() => handleNavClick('admin-dashboard')}
              className={`pb-1 transition-all border-b-2 hover:opacity-100 flex items-center gap-1 cursor-pointer ${
                currentTab === 'admin-dashboard'
                  ? 'border-[#5A5A40] text-[#4A4A35] opacity-100 font-bold'
                  : 'border-transparent opacity-60 hover:border-[#5A5A40]/30'
              }`}
              id="nav-link-admin-dashboard"
            >
              <ShieldCheck size={14} className="text-emerald-600" />
              Admin Panel
            </button>
          )}
        </div>
      </div>

      {/* Desktop Buttons */}
      <div className="hidden md:flex items-center gap-6">
        <div className="flex items-center gap-3">
          {isAdmin && (
            <button 
              onClick={() => handleNavClick('admin-dashboard')}
              className={`text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-full border transition-all cursor-pointer ${
                currentTab === 'admin-dashboard' 
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200' 
                  : 'bg-[#F9F7F2] text-[#5A5A40] border-[#E8E4DB] hover:bg-white'
              }`}
            >
              Dashboard
            </button>
          )}

          <div className="flex items-center gap-2 border-l border-[#E8E4DB] pl-3">
            <span className="text-[10px] text-[#8E8A82] font-semibold uppercase tracking-wider max-w-[120px] truncate" title={userName}>
              {userName}
            </span>
            <button 
              onClick={onLogout}
              className="text-xs font-semibold text-[#8E8A82] hover:text-[#2D2A26] flex items-center gap-1 cursor-pointer border border-[#E8E4DB] px-3 py-1.5 rounded-full transition-colors bg-white hover:bg-[#F9F7F2]"
              id="logout-btn"
            >
              <LogOut size={13} />
              Sign Out
            </button>
          </div>
        </div>

        <button 
          onClick={onPostClick}
          className="bg-[#5A5A40] text-white px-6 py-3 rounded-full text-xs font-semibold tracking-widest uppercase shadow-md hover:bg-[#4A4A35] transition-all duration-300 transform active:scale-95 cursor-pointer flex items-center gap-1.5"
          id="post-property-btn"
        >
          <PlusCircle size={14} />
          Post Property
        </button>
      </div>

      {/* Mobile Menu Button */}
      <div className="flex md:hidden items-center gap-3">
        <button 
          onClick={onPostClick}
          className="bg-[#5A5A40] text-white p-2.5 rounded-full shadow-sm hover:bg-[#4A4A35]"
          title="Post Property"
          id="post-property-mobile-btn"
        >
          <PlusCircle size={16} />
        </button>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 text-[#5A5A40] hover:bg-[#F0EDE8] rounded-lg cursor-pointer"
          aria-label="Toggle menu"
          id="mobile-menu-toggle"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="absolute top-20 left-0 w-full bg-[#F9F7F2]/95 backdrop-blur-lg border-b border-[#E8E4DB] flex flex-col p-6 gap-4 shadow-xl md:hidden animate-fade-in z-50">
          <div className="flex flex-col gap-3 font-semibold uppercase tracking-wider text-[#5A5A40]">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`py-2 text-left px-3 rounded-lg hover:bg-white/40 cursor-pointer ${
                  currentTab === link.id ? 'bg-white/60 text-[#4A4A35] font-bold border-l-4 border-[#5A5A40]' : ''
                }`}
                id={`mobile-nav-link-${link.id}`}
              >
                {link.label}
              </button>
            ))}
            {isAdmin && (
              <button
                onClick={() => handleNavClick('admin-dashboard')}
                className={`py-2 text-left px-3 rounded-lg hover:bg-white/40 cursor-pointer flex items-center gap-2 ${
                  currentTab === 'admin-dashboard' ? 'bg-white/60 text-[#4A4A35] font-bold border-l-4 border-[#5A5A40]' : ''
                }`}
                id="mobile-nav-link-admin-dashboard"
              >
                <ShieldCheck size={15} className="text-emerald-600" />
                Admin Panel
              </button>
            )}
          </div>

          <hr className="border-[#E8E4DB] my-1" />

          <div className="flex flex-col gap-3">
            <div className="p-3 bg-white/40 rounded-xl space-y-2">
              <div className="text-xs font-bold text-[#4A4A35] truncate">
                Member: {userName}
              </div>
              {isAdmin && (
                <div className="text-[10px] text-emerald-700 font-bold uppercase tracking-wider flex items-center gap-1">
                  <ShieldCheck size={12} />
                  Superz Administrator
                </div>
              )}
            </div>

            <button
              onClick={() => {
                onLogout();
                setMobileMenuOpen(false);
              }}
              className="w-full text-center py-2.5 text-xs font-bold text-[#964B3C] border border-[#E8E4DB] rounded-full hover:bg-[#964B3C]/5 bg-white"
              id="mobile-logout-btn"
            >
              Sign Out
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
