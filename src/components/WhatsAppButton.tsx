import React from 'react';
import { MessageCircle } from 'lucide-react';

interface WhatsAppButtonProps {
  phoneNumber?: string;
  defaultMessage?: string;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  phoneNumber = '918999024800',
  defaultMessage = 'Namaskar Pratishtha Agro Sales, I would like to get more information regarding Kartar Harvesters, pricing, and availability.'
}) => {
  const whatsappUrl = `https://wa.me/${phoneNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(defaultMessage)}`;

  return (
    <aside aria-label="WhatsApp quick contact">
      <a
        id="floating-whatsapp-btn"
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Honmute Agro on WhatsApp at +91 8999024800"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 bg-[#25D366] hover:bg-[#20bd5a] text-white px-4 py-3 sm:px-4.5 sm:py-3.5 rounded-full shadow-2xl hover:shadow-[0_8px_25px_rgba(37,211,102,0.45)] transition-all duration-300 transform hover:-translate-y-1 group focus:outline-hidden focus:ring-4 focus:ring-[#25D366]/40 cursor-pointer"
      >
        {/* Pulsing halo */}
        <span className="absolute -inset-0.5 rounded-full bg-[#25D366] opacity-40 animate-ping pointer-events-none group-hover:hidden" />
        
        {/* WhatsApp Icon */}
        <div className="relative flex items-center justify-center">
          <MessageCircle className="w-6 h-6 fill-current text-white shrink-0" />
        </div>

        {/* Text Label */}
        <div className="flex flex-col text-left leading-tight pr-1">
          <span className="text-[11px] font-medium text-white/90 uppercase tracking-wider">Chat on</span>
          <span className="text-sm font-extrabold tracking-wide text-white">WhatsApp</span>
        </div>
      </a>
    </aside>
  );
};
