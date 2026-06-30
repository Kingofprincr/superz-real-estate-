import React from 'react';

interface FooterProps {
  listingId?: string;
  updatedTime?: string;
  inquiryCount?: number;
}

export default function Footer({
  listingId = "SHL-99238",
  updatedTime = "Updated: 2 hours ago",
  inquiryCount = 14
}: FooterProps) {
  return (
    <footer className="h-auto md:h-12 py-3 md:py-0 px-4 sm:px-10 bg-[#F0EDE8] border-t border-[#E8E4DB] flex flex-col md:flex-row items-center justify-between text-[10px] text-[#8E8A82] uppercase tracking-[0.15em] shrink-0 gap-2 w-full">
      <div className="flex flex-wrap gap-4 sm:gap-6 justify-center">
        <span>Listing ID: {listingId}</span>
        <span className="hidden sm:inline">•</span>
        <span>{updatedTime}</span>
      </div>
      <div className="flex flex-wrap gap-4 justify-center items-center">
        <span className="flex items-center gap-1.5 font-semibold text-[#4A5D4E]">
          <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span> 
          {inquiryCount} Active Inquiries
        </span>
        <span className="opacity-50 hidden sm:inline">|</span>
        <span className="opacity-60 text-center">© 2026 SUPERZ REAL ESTATE</span>
      </div>
    </footer>
  );
}
