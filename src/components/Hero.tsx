import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Flame, Clock, MapPin, Sparkles, Box, ArrowRight } from 'lucide-react';

interface HeroProps {
  onOpenBuilder: () => void;
  onScrollToSection: (id: string) => void;
}

export default function Hero({ onOpenBuilder, onScrollToSection }: HeroProps) {
  const [lagosTime, setLagosTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const options = {
        timeZone: 'Africa/Lagos',
        hour: '2-digit' as const,
        minute: '2-digit' as const,
        second: '2-digit' as const,
        hour12: true,
      };
      setLagosTime(new Intl.DateTimeFormat('en-US', options).format(new Date()));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero-section"
      className="relative min-h-screen pt-32 pb-20 flex items-center justify-center bg-brand-cream overflow-hidden"
    >
      {/* Decorative Golden Orbs */}
      <div 
        id="bg-orb-1"
        className="absolute top-20 left-[-10%] w-[45vw] h-[45vw] bg-brand-beige/40 rounded-full blur-3xl pointer-events-none"
      />
      <div 
        id="bg-orb-2"
        className="absolute bottom-10 right-[-10%] w-[50vw] h-[50vw] bg-brand-soft/60 rounded-full blur-3xl pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-6 md:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Column: Elegant Copy and CTAs */}
        <div id="hero-left-content" className="lg:col-span-7 flex flex-col justify-center space-y-8">
          {/* Tag & Lagos Clock */}
          <div className="flex flex-wrap items-center gap-3">
            <span 
              id="hero-tag-location"
              className="inline-flex items-center gap-1 px-3 py-1 bg-brand-beige/50 text-brand-brown border border-brand-brown/10 text-xs font-semibold rounded-full uppercase tracking-wider"
            >
              <MapPin className="w-3.5 h-3.5 text-brand-amber animate-bounce" />
              Ikeja, Lagos, Nigeria
            </span>
            <span 
              id="hero-tag-clock"
              className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-brown text-brand-cream text-xs font-mono font-medium rounded-full"
            >
              <Clock className="w-3.5 h-3.5 text-brand-amber" />
              Lagos Time: {lagosTime || '1:00:00 PM'}
            </span>
            <span className="flex items-center gap-1 text-[11px] font-bold text-brand-accent animate-pulse bg-brand-soft px-2.5 py-1 rounded-full border border-brand-beige">
              <span className="w-2 h-2 bg-brand-amber rounded-full"></span>
              KITCHEN OPEN & DELIVERING
            </span>
          </div>

          {/* Majestic Main Heading */}
          <div className="space-y-4">
            <h1 
              id="hero-main-title"
              className="font-serif font-extrabold text-4xl sm:text-5xl md:text-6xl text-brand-darkbrown leading-[1.08] tracking-tight"
            >
              Artisanal Akara. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-amber via-brand-accent to-brand-brown underline decoration-brand-amber/30 decoration-wavy italic font-normal">
                Perfected for You.
              </span>
            </h1>
            <p 
              id="hero-description"
              className="font-sans text-brand-text text-base sm:text-lg max-w-xl leading-relaxed"
            >
              Curated by Timilehin, Akara Business elevates the iconic golden bean food staple with pristine craftsmanship. Crispy on the outside, light and fluffy on the inside, and elevated with premium gourmet fillings. Hand-beaten daily and delivered hot across Ikeja.
            </p>
          </div>

          {/* Quick Metrics Banner */}
          <div id="hero-metrics" className="grid grid-cols-3 gap-4 border-t border-b border-brand-brown/10 py-6 max-w-xl">
            <div>
              <span className="block font-serif text-3xl font-extrabold text-brand-amber">100%</span>
              <span className="block text-xs font-semibold uppercase tracking-wider text-brand-brown/70 mt-1">Peeled Beans</span>
            </div>
            <div>
              <span className="block font-serif text-3xl font-extrabold text-brand-amber">15 min</span>
              <span className="block text-xs font-semibold uppercase tracking-wider text-brand-brown/70 mt-1">Air-Whipped</span>
            </div>
            <div>
              <span className="block font-serif text-3xl font-extrabold text-brand-amber">80°C</span>
              <span className="block text-xs font-semibold uppercase tracking-wider text-brand-brown/70 mt-1">Hot & Crispy Delivery</span>
            </div>
          </div>

          {/* Primary Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <motion.button
              id="hero-btn-hold-cara"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={onOpenBuilder}
              className="px-8 py-4 bg-brand-brown hover:bg-brand-amber text-white font-sans font-bold rounded-2xl shadow-lg shadow-brand-brown/10 flex items-center justify-center gap-2 cursor-pointer text-base transition-colors"
            >
              <Box className="w-5 h-5 text-brand-beige" />
              <span>Hold a Cara (Customize Box)</span>
              <ArrowRight className="w-4 h-4 text-white/80" />
            </motion.button>
            <motion.button
              id="hero-btn-view-menu"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onScrollToSection('menu-section')}
              className="px-6 py-4 bg-brand-cream hover:bg-brand-soft text-brand-brown font-sans font-semibold rounded-2xl border border-brand-beige shadow-sm flex items-center justify-center gap-2 cursor-pointer text-base transition-colors"
            >
              <Sparkles className="w-5 h-5 text-brand-amber" />
              <span>Explore Artisanal Menu</span>
            </motion.button>
          </div>
        </div>

        {/* Right Column: Immersive Visual Showcase */}
        <div id="hero-right-visual" className="lg:col-span-5 flex justify-center items-center relative">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full max-w-[400px] aspect-[4/5] bg-brand-cream rounded-3xl shadow-xl border border-brand-brown/10 p-4 flex flex-col justify-between overflow-hidden relative"
          >
            {/* Background Texture & Warm Lighting overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-amber/5 via-transparent to-brand-accent/5 pointer-events-none" />

            {/* Steaming Gourmet Plate Mock Card with Real Premium Akara Image */}
            <div className="relative h-60 w-full rounded-2xl overflow-hidden group">
              <img 
                src="https://images.unsplash.com/photo-1547058881-aa0edd92aab3?auto=format&fit=crop&w=800&q=80"
                alt="Gourmet Golden Akara Fritters with Spicy Dipping Sauce"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
              
              <div className="absolute top-3 left-3 bg-brand-cream/95 backdrop-blur-sm px-2.5 py-1 rounded-lg text-[10px] font-bold text-brand-brown shadow-sm flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-brand-amber fill-brand-amber animate-pulse" /> FRESH & HOT
              </div>
              
              <div className="absolute bottom-3 left-3 text-white">
                <span className="text-[10px] font-mono tracking-wider bg-brand-amber px-2.5 py-1 rounded-full uppercase font-bold text-white shadow-sm">
                  Akara Royale
                </span>
              </div>
            </div>

            {/* Content description card */}
            <div className="p-4 flex-1 flex flex-col justify-between mt-2 z-10">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-brand-amber block">Chef Signature Selection</span>
                <h3 className="font-serif font-bold text-xl text-brand-darkbrown mt-1">The Sovereign Platter</h3>
                <p className="font-sans text-xs text-brand-text mt-1 leading-relaxed">
                  32 freshly whipped bean cakes served alongside Agege bread wedges, sweet plantains, and our signature Ata Dindin.
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-brand-brown/10 pt-3 mt-3">
                <div>
                  <span className="block text-[9px] font-semibold text-brand-brown/50 uppercase tracking-wider">Perfect sharing box</span>
                  <span className="font-sans font-black text-brand-darkbrown">₦14,800 total</span>
                </div>
                <button
                  onClick={onOpenBuilder}
                  className="px-3.5 py-1.5 bg-brand-soft text-brand-amber border border-brand-beige hover:bg-brand-amber hover:text-white rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
                >
                  <span>Pre-build</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Absolute floating review badge */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="absolute bottom-6 -right-6 bg-brand-cream/95 backdrop-blur-sm border border-brand-brown/10 px-4 py-3 rounded-2xl shadow-lg flex items-center space-x-3 max-w-[200px]"
          >
            <div className="w-8 h-8 bg-brand-amber rounded-full flex items-center justify-center text-white font-bold text-xs">
              ★
            </div>
            <div>
              <p className="text-[11px] font-extrabold text-brand-darkbrown leading-tight">"Best in Lagos!"</p>
              <p className="text-[9px] text-brand-text leading-none mt-1">— Tunde O., GRA Ikeja</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
