import { ChefHat, MapPin, Phone, Mail, Instagram, MessageCircle, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="location-section" className="bg-brand-darkbrown text-brand-cream pt-16 pb-12 relative overflow-hidden">
      {/* Subtle brand watermark */}
      <div className="absolute right-0 bottom-0 text-[10vw] font-serif font-black text-brand-brown/10 pointer-events-none select-none">
        AKARA
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
        {/* Logo and Brand Quote (4 cols) */}
        <div className="md:col-span-4 space-y-5">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-brand-amber to-brand-accent rounded-xl flex items-center justify-center text-white shadow-md">
              <ChefHat className="w-5.5 h-5.5" />
            </div>
            <span className="font-serif font-bold text-xl tracking-tight text-white">Akara Business</span>
          </div>
          
          <p className="font-sans text-xs text-brand-cream/70 leading-relaxed max-w-sm">
            Handcrafting and elevating West Africa's premium street food staple under the visionary direction of founder Timilehin. We peel, grind, whip, and fry daily in the heart of Ikeja.
          </p>
          
          <div className="flex items-center space-x-3">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-brand-brown hover:bg-brand-amber flex items-center justify-center transition-colors">
              <Instagram className="w-4 h-4 text-brand-cream" />
            </a>
            <a href="https://wa.me/2348123456789" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-brand-brown hover:bg-brand-amber flex items-center justify-center transition-colors">
              <MessageCircle className="w-4 h-4 text-brand-cream" />
            </a>
          </div>
        </div>

        {/* Operating Hours (3 cols) */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="font-serif font-bold text-sm uppercase tracking-wider text-brand-amber">Kitchen Hours</h4>
          <div className="space-y-2.5 text-xs text-brand-cream/80">
            <div className="flex justify-between border-b border-brand-brown/20 pb-1.5">
              <span>Tuesday – Friday</span>
              <span className="font-mono">7:00 AM – 8:00 PM</span>
            </div>
            <div className="flex justify-between border-b border-brand-brown/20 pb-1.5">
              <span>Saturday – Sunday</span>
              <span className="font-mono">7:00 AM – 9:00 PM</span>
            </div>
            <div className="flex justify-between text-brand-amber font-medium">
              <span>Monday</span>
              <span>Closed (Peeling & Prep)</span>
            </div>
          </div>
          <p className="text-[10px] text-brand-cream/50 italic">
            * We close prep exactly 15 minutes before closing to ensure frying oils are properly cooled down.
          </p>
        </div>

        {/* Location Spot (5 cols) */}
        <div className="md:col-span-5 space-y-4">
          <h4 className="font-serif font-bold text-sm uppercase tracking-wider text-brand-amber">Our Ikeja Kitchen</h4>
          
          <div className="space-y-3.5 text-xs text-brand-cream/80">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4.5 h-4.5 text-brand-amber shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-white">The Akara Hub</p>
                <p className="text-brand-cream/70 mt-0.5">
                  Block B, Near Allen Roundabout (Off Toyin Street / Salvation Road intersection), Ikeja, Lagos, Nigeria.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <Phone className="w-4.5 h-4.5 text-brand-amber shrink-0" />
              <span className="font-mono">+234 812 345 6789</span>
            </div>

            <div className="flex items-center gap-2.5">
              <Mail className="w-4.5 h-4.5 text-brand-amber shrink-0" />
              <span>orders@akarabusiness.lagos</span>
            </div>
          </div>

          {/* Little elegant mini-map graphic */}
          <div className="h-24 w-full bg-brand-brown/40 rounded-xl border border-brand-brown/30 flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
            <div className="absolute w-2 h-2 bg-brand-amber rounded-full animate-ping top-1/2 left-1/2 -mt-1 -ml-1" />
            <div className="absolute w-3 h-3 bg-brand-amber rounded-full border border-white top-1/2 left-1/2 -mt-1.5 -ml-1.5 shadow" />
            <span className="text-[10px] font-semibold text-brand-cream relative z-10 bg-brand-darkbrown px-3 py-1 rounded-full border border-brand-brown/50">
              📍 Ikeja Roundabout Hub
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-8 border-t border-brand-brown/30 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-brand-cream/50 gap-4">
        <p>© 2026 Akara Business Lagos. All rights reserved.</p>
        <p className="flex items-center gap-1">
          Made with <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" /> in Lagos, Nigeria.
        </p>
      </div>
    </footer>
  );
}
