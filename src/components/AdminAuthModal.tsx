import React, { useState } from 'react';
import { X, Lock, ShieldCheck, AlertCircle } from 'lucide-react';

interface AdminAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: () => void;
}

export default function AdminAuthModal({
  isOpen,
  onClose,
  onLoginSuccess
}: AdminAuthModalProps) {
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple secure check for preview, accepting 'Admin@123', 'admin', or '1234'
    if (passcode === 'Admin@123' || passcode.toLowerCase() === 'admin' || passcode === '1234') {
      setError('');
      setPasscode('');
      onLoginSuccess();
      onClose();
    } else {
      setError('Invalid administrator passcode. Please try again.');
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-sm animate-fade-in text-left"
      id="admin-auth-modal"
    >
      <div className="bg-white rounded-3xl border border-[#E8E4DB] max-w-sm w-full overflow-hidden shadow-2xl relative">
        
        {/* Header decoration */}
        <div className="bg-[#5A5A40] p-6 text-white text-center relative">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-white/80 hover:text-white cursor-pointer"
            id="close-admin-auth-modal"
          >
            <X size={18} />
          </button>
          
          <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-3">
            <Lock size={20} className="text-amber-200" />
          </div>
          
          <h3 className="font-serif text-lg font-bold">Admin Authorization</h3>
          <p className="text-[10px] text-white/70 uppercase tracking-widest mt-1">Superz Real Estate Management</p>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="space-y-1">
            <label className="block text-[10px] font-bold uppercase tracking-widest text-[#8E8A82]">
              Administrative Passcode
            </label>
            <input 
              type="password"
              required
              placeholder="Enter 'admin' or '1234' to authenticate"
              value={passcode}
              onChange={(e) => {
                setPasscode(e.target.value);
                setError('');
              }}
              className="w-full bg-[#F9F7F2] border border-[#E8E4DB] rounded-xl px-4 py-3 text-xs outline-none focus:bg-white text-[#2D2A26] focus:border-[#5A5A40] text-center font-mono tracking-widest"
              id="admin-passcode-input"
              autoFocus
            />
          </div>

          {error && (
            <div className="bg-rose-50 text-rose-700 p-3 rounded-lg text-[11px] font-semibold flex items-center gap-2" id="admin-auth-error">
              <AlertCircle size={14} className="shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button 
            type="submit"
            className="w-full py-3 bg-[#5A5A40] hover:bg-[#4A4A35] text-white font-bold text-xs uppercase tracking-widest rounded-xl shadow-md transition-colors cursor-pointer"
            id="authenticate-admin-btn"
          >
            Authenticate Session
          </button>

          <div className="text-center pt-2">
            <span className="text-[9px] text-[#A8A49C] uppercase tracking-wider block">
              Authorized access only
            </span>
          </div>
        </form>
      </div>
    </div>
  );
}
