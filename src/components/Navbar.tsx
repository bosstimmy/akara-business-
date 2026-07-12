import { motion } from 'motion/react';
import { ChefHat, MapPin, MessageSquare, Flame } from 'lucide-react';

interface NavbarProps {
  onOpenBuilder: () => void;
  onScrollToSection: (id: string) => void;
}

export default function Navbar({ onOpenBuilder, onScrollToSection }: NavbarProps) {
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 px-4 py-3 md:px-8"
      id="main-nav-container"
    >
      <div 
        id="navbar-glass-body"
        className="mx-auto max-w-7xl backdrop-blur-md bg-brand-cream/90 border border-brand-brown/10 rounded-2xl shadow-sm px-6 py-3 flex items-center justify-between"
      >
        {/* Brand Logo */}
        <div 
          id="brand-logo-group"
          className="flex items-center space-x-2 cursor-pointer"
          onClick={() => onScrollToSection('hero-section')}
        >
          <div 
            id="brand-icon-wrapper"
            className="w-10 h-10 bg-brand-amber rounded-full flex items-center justify-center text-white shadow-md shadow-brand-amber/10"
          >
            <ChefHat className="w-5.5 h-5.5" />
          </div>
          <div>
            <span 
              id="brand-text-title"
              className="font-serif font-bold text-xl tracking-tight text-brand-darkbrown block leading-tight"
            >
              Akara Business
            </span>
            <span 
              id="brand-text-subtitle"
              className="font-sans text-[10px] font-semibold uppercase tracking-widest text-brand-amber flex items-center gap-0.5"
            >
              <MapPin className="w-2.5 h-2.5 text-brand-amber" /> Ikeja, Lagos • Founded by Timilehin
            </span>
          </div>
        </div>

        {/* Navigation Links */}
        <nav id="navbar-links" className="hidden md:flex items-center space-x-8">
          <button
            id="nav-link-menu"
            onClick={() => onScrollToSection('menu-section')}
            className="font-sans font-medium text-sm text-brand-text hover:text-brand-amber transition-colors cursor-pointer"
          >
            Artisanal Menu
          </button>
          <button
            id="nav-link-why-us"
            onClick={() => onScrollToSection('why-us-section')}
            className="font-sans font-medium text-sm text-brand-text hover:text-brand-amber transition-colors cursor-pointer"
          >
            The Akara Art
          </button>
          <button
            id="nav-link-location"
            onClick={() => onScrollToSection('location-section')}
            className="font-sans font-medium text-sm text-brand-text hover:text-brand-amber transition-colors cursor-pointer"
          >
            Ikeja Kitchen
          </button>
        </nav>

        {/* Action Button */}
        <div id="nav-actions-group" className="flex items-center space-x-3">
          <a
            id="nav-whatsapp-direct"
            href="https://wa.me/2348123456789?text=Hello%21%20I%20want%20to%20know%20more%20about%20Akara%20Business%20in%20Ikeja."
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-brand-brown bg-brand-beige/50 hover:bg-brand-beige rounded-xl transition-all"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Chat WA</span>
          </a>
          <motion.button
            id="nav-cta-hold-cara"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={onOpenBuilder}
            className="px-5 py-2.5 bg-brand-brown hover:bg-brand-amber text-white font-sans font-semibold text-sm rounded-xl shadow-md shadow-brand-brown/10 flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <Flame className="w-4 h-4 animate-pulse text-brand-beige" />
            <span>Hold a Cara</span>
          </motion.button>
        </div>
      </div>
    </motion.header>
  );
}
