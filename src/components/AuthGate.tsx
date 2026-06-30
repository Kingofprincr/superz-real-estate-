import React, { useState } from 'react';
import { Mail, Lock, User, Phone, ArrowRight, ShieldCheck, CheckCircle2, AlertCircle } from 'lucide-react';

interface AuthGateProps {
  onAuthSuccess: (userEmail: string, userName: string, isAdminUser: boolean) => void;
}

export default function AuthGate({ onAuthSuccess }: AuthGateProps) {
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!email || !password) {
      setError('Please provide your email and passcode.');
      return;
    }

    if (isRegistering && !name) {
      setError('Please provide your full name.');
      return;
    }

    // Checking for Admin or standard login
    const normalizedEmail = email.toLowerCase().trim();
    const isAdminUser = normalizedEmail === 'admin' && password === 'Admin@123';

    if (isRegistering) {
      setSuccess('Account registered successfully! Welcoming you to the Superz catalog...');
      setTimeout(() => {
        onAuthSuccess(email, name || 'Premium Member', isAdminUser);
      }, 1500);
    } else {
      // Login flow
      setSuccess('Authorization granted. Entering Superz Sanctums...');
      setTimeout(() => {
        onAuthSuccess(email, name || (isAdminUser ? 'Superz Administrator' : 'Client Representative'), isAdminUser);
      }, 1500);
    }
  };

  const handleDemoFill = (type: 'client' | 'admin') => {
    setError('');
    setSuccess('');
    if (type === 'admin') {
      setEmail('admin@superz.com');
      setPassword('1234');
      setName('Superz Administrator');
    } else {
      setEmail('client@luxury.in');
      setPassword('password123');
      setName('Aditya Sharma');
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F7F2] flex items-center justify-center p-4 sm:p-6 md:p-12 font-sans text-[#2D2A26]" id="auth-gate-container">
      <div className="max-w-5xl w-full bg-white rounded-[32px] border border-[#E8E4DB] overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12 min-h-[600px]">
        
        {/* Left Editorial Visual Section */}
        <div className="lg:col-span-5 bg-[#5A5A40] text-[#F9F7F2] p-8 sm:p-12 flex flex-col justify-between relative overflow-hidden text-left">
          <div className="absolute inset-0 opacity-15 pointer-events-none">
            <img 
              src="https://images.unsplash.com/photo-1600585154340-be6191dae10c?auto=format&fit=crop&q=80&w=600" 
              className="w-full h-full object-cover" 
              alt="Background pattern" 
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Logo Brand */}
          <div className="relative z-10 space-y-1">
            <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-amber-200">Bespoke Advisory</span>
            <h2 className="text-2xl font-serif font-bold tracking-tight">SUPERZ</h2>
            <p className="text-[9px] text-[#F9F7F2]/60 font-mono">ESTD. 2012 — DELHI NCR CORRIDOR</p>
          </div>

          {/* Core Narration */}
          <div className="relative z-10 space-y-4 my-8">
            <h3 className="text-xl sm:text-2xl font-serif leading-snug font-medium italic text-amber-100">
              "Providing structural landscape harmony, premium organic insulation, and discrete representation."
            </h3>
            <p className="text-xs text-[#F9F7F2]/80 leading-relaxed max-w-sm">
              Enter our private, fully vetted catalog of architectural masterpieces and luxury estates in Gurugram, Delhi, and Noida.
            </p>
          </div>

          {/* Footer stats badge */}
          <div className="relative z-10 border-t border-white/15 pt-4 flex justify-between items-center text-[10px] uppercase font-bold tracking-widest text-amber-200/90">
            <span>₹1.2K+ Cr TRANSACTED</span>
            <span>98.6% VETTED</span>
          </div>
        </div>

        {/* Right Authentication Form Section */}
        <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center text-left">
          <div className="max-w-md w-full mx-auto space-y-8">
            
            {/* Header switcher */}
            <div className="space-y-3">
              <h1 className="text-3xl font-serif font-bold text-[#4A4A35]">
                {isRegistering ? 'Create Private Account' : 'Authenticate Session'}
              </h1>
              <p className="text-xs text-[#8E8A82]">
                {isRegistering 
                  ? 'Register your client credentials to unlock verified architectural listings.' 
                  : 'Please sign in to access premium estate registries and dispatch custom inquiries.'}
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {isRegistering && (
                <div className="space-y-1">
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#8E8A82]">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-3 text-[#5A5A40] opacity-60" size={15} />
                    <input 
                      type="text"
                      required
                      placeholder="e.g., Aditya Sharma"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-[#F9F7F2] border border-[#E8E4DB] rounded-xl pl-10 pr-4 py-2.5 text-xs outline-none focus:bg-white text-[#2D2A26] focus:border-[#5A5A40]"
                    />
                  </div>
                </div>
              )}

              <div className="space-y-1">
                <label className="block text-[10px] font-bold uppercase tracking-widest text-[#8E8A82]">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3 text-[#5A5A40] opacity-60" size={15} />
                  <input 
                    type="email"
                    required
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#F9F7F2] border border-[#E8E4DB] rounded-xl pl-10 pr-4 py-2.5 text-xs outline-none focus:bg-white text-[#2D2A26] focus:border-[#5A5A40]"
                  />
                </div>
              </div>

              {isRegistering && (
                <div className="space-y-1">
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#8E8A82]">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-3 text-[#5A5A40] opacity-60" size={15} />
                    <input 
                      type="tel"
                      placeholder="+91 99999 88888"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-[#F9F7F2] border border-[#E8E4DB] rounded-xl pl-10 pr-4 py-2.5 text-xs outline-none focus:bg-white text-[#2D2A26] focus:border-[#5A5A40]"
                    />
                  </div>
                </div>
              )}

              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#8E8A82]">Password</label>
                  {!isRegistering && (
                    <span className="text-[9px] text-[#8E8A82] uppercase hover:underline cursor-pointer">
                      Forgot Password?
                    </span>
                  )}
                </div>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-3 text-[#5A5A40] opacity-60" size={15} />
                  <input 
                    type="password"
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-[#F9F7F2] border border-[#E8E4DB] rounded-xl pl-10 pr-4 py-2.5 text-xs outline-none focus:bg-white text-[#2D2A26] focus:border-[#5A5A40]"
                  />
                </div>
              </div>

              {/* Error or Success notification */}
              {error && (
                <div className="bg-rose-50 text-rose-700 p-3 rounded-xl text-xs font-semibold flex items-center gap-2">
                  <AlertCircle size={14} className="shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {success && (
                <div className="bg-emerald-50 text-emerald-800 p-3 rounded-xl text-xs font-semibold flex items-center gap-2">
                  <CheckCircle2 size={14} className="shrink-0" />
                  <span>{success}</span>
                </div>
              )}

              {/* Submit Button */}
              <button 
                type="submit"
                className="w-full py-3 bg-[#5A5A40] hover:bg-[#4A4A35] text-white font-bold text-xs uppercase tracking-widest rounded-xl shadow-md transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer transform active:scale-[0.98] mt-2"
              >
                {isRegistering ? 'Register & Enter Portal' : 'Authenticate Session'}
                <ArrowRight size={13} />
              </button>
            </form>

            {/* Secondary Option Switching */}
            <div className="text-center pt-2">
              <button
                onClick={() => {
                  setIsRegistering(!isRegistering);
                  setError('');
                  setSuccess('');
                }}
                className="text-xs text-[#5A5A40] font-bold hover:underline cursor-pointer"
              >
                {isRegistering 
                  ? 'Already registered? Authenticate current session' 
                  : 'New client? Request new catalog register'}
              </button>
            </div>



          </div>
        </div>

      </div>
    </div>
  );
}
