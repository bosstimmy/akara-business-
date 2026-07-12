import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Flame, Sparkles, Tag, Plus, Check } from 'lucide-react';
import { AKARA_VARIANTS } from '../data';
import { AkaraVariant } from '../types';

interface AkaraMenuProps {
  onAddVariantToBuilder: (variantId: string) => void;
  addedVariantIds: { [key: string]: number };
}

export default function AkaraMenu({ onAddVariantToBuilder, addedVariantIds }: AkaraMenuProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | 'Traditional' | 'Seafood' | 'Gourmet'>('All');

  // Filtered variants
  const filteredVariants = AKARA_VARIANTS.filter((variant) => {
    if (activeCategory === 'All') return true;
    if (activeCategory === 'Traditional') return variant.tags.includes('Traditional');
    if (activeCategory === 'Seafood') return variant.tags.includes('Seafood');
    if (activeCategory === 'Gourmet') return variant.tags.includes('Gourmet') || variant.tags.includes('Sweet & Savory');
    return true;
  });

  const getSpicinessColor = (spiciness: string) => {
    switch (spiciness) {
      case 'Extra Hot': return 'text-red-700 bg-red-50 border-red-200';
      case 'Spicy': return 'text-brand-amber bg-brand-soft border-brand-amber/20';
      case 'Mild': return 'text-brand-accent bg-brand-soft border-brand-beige';
      default: return 'text-brand-text bg-brand-cream border-brand-brown/10';
    }
  };

  return (
    <section id="menu-section" className="py-24 bg-brand-cream relative">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-amber">Freshly Fried • Handcrafted Daily</span>
          <h2 className="font-serif font-black text-3xl sm:text-4xl md:text-5xl text-brand-darkbrown leading-tight">
            Our Artisanal Akara Catalog
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-brand-amber to-brand-accent mx-auto rounded-full" />
          <p className="font-sans text-brand-text text-sm sm:text-base leading-relaxed">
            Every single bean cake is skin-peeled, ground to a perfect silkiness, hand-whipped to trap air, and fried in pure vegetable oil for an exquisite golden crispness.
          </p>
        </div>

        {/* Category Filters */}
        <div id="menu-filters" className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {(['All', 'Traditional', 'Seafood', 'Gourmet'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full font-sans text-xs font-bold uppercase tracking-wider border transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-brand-brown text-white border-brand-brown shadow-md'
                  : 'bg-brand-beige/50 text-brand-brown/80 hover:bg-brand-beige border-brand-brown/10'
              }`}
            >
              {cat} Selection
            </button>
          ))}
        </div>

        {/* Grid of Menu Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredVariants.map((variant, index) => {
              const itemsCount = addedVariantIds[variant.id] || 0;
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  key={variant.id}
                  id={`variant-card-${variant.id}`}
                  className="group bg-brand-soft rounded-3xl p-5 border border-brand-brown/10 hover:border-brand-brown/25 hover:shadow-xl hover:shadow-brand-brown/5 transition-all flex flex-col justify-between"
                >
                  <div>
                    {/* Header: Visual Platter and Tags */}
                    <div className="relative w-full h-48 bg-brand-beige/30 rounded-2xl flex items-center justify-center overflow-hidden mb-5">
                      {/* Styled decorative plate representation */}
                      <div className="w-36 h-36 bg-brand-brown rounded-full flex items-center justify-center shadow-lg relative transform group-hover:scale-105 group-hover:rotate-6 transition-all duration-500">
                        <div className="absolute inset-1.5 border border-white/10 rounded-full"></div>
                        {/* Interactive custom visual indicators per variant */}
                        <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-brand-amber to-brand-accent border border-brand-amber/30 absolute top-4 left-6 flex items-center justify-center font-bold text-xs shadow-md text-white">
                          {variant.id === 'classic-spicy' && '🌶️'}
                          {variant.id === 'cheesy-core' && '🧀'}
                          {variant.id === 'prawn-deluxe' && '🍤'}
                          {variant.id === 'honey-ginger' && '🍯'}
                          {variant.id === 'scent-leaf-herb' && '🌿'}
                        </div>
                        <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-brand-amber to-brand-brown border border-brand-amber/30 absolute bottom-6 right-8 flex items-center justify-center shadow-md"></div>
                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-amber to-brand-darkbrown border border-brand-amber/30 absolute top-12 right-4 flex items-center justify-center shadow-sm"></div>
                        {/* Little side red pepper dip indicator */}
                        <div className="w-8 h-8 bg-red-800 rounded-full border border-white/25 absolute -bottom-1 -left-1 flex items-center justify-center text-[8px]">
                          🔴
                        </div>
                      </div>

                      {/* Tags on Card Image */}
                      <div className="absolute top-3 left-3 flex flex-wrap gap-1">
                        {variant.tags.map((tag) => (
                          <span key={tag} className="px-2 py-0.5 bg-brand-cream/95 backdrop-blur-sm text-[9px] font-extrabold text-brand-darkbrown uppercase tracking-widest rounded-md border border-brand-brown/10 shadow-sm flex items-center gap-0.5">
                            <Tag className="w-2.5 h-2.5 text-brand-amber" />
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Metadata & Description */}
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-serif font-black text-lg text-brand-darkbrown group-hover:text-brand-amber transition-colors">
                        {variant.name}
                      </h3>
                      <span className="font-sans font-black text-sm text-brand-brown shrink-0 bg-brand-beige/50 px-2.5 py-1 rounded-lg">
                        ₦{variant.price.toLocaleString()}<span className="text-[10px] font-medium text-brand-brown/60 font-sans"> / 4pcs</span>
                      </span>
                    </div>

                    {/* Spiciness indicator */}
                    <div className="flex items-center space-x-2 mt-2.5">
                      <span className={`px-2.5 py-0.5 text-[9px] font-extrabold rounded-full border uppercase tracking-wider ${getSpicinessColor(variant.spiciness)}`}>
                        {variant.spiciness} heat
                      </span>
                      {variant.spiciness !== 'None' && (
                        <div className="flex items-center">
                          {Array.from({ length: variant.spiciness === 'Extra Hot' ? 3 : variant.spiciness === 'Spicy' ? 2 : 1 }).map((_, i) => (
                            <Flame key={i} className="w-3.5 h-3.5 text-brand-amber fill-brand-amber" />
                          ))}
                        </div>
                      )}
                    </div>

                    <p className="font-sans text-xs text-brand-text mt-3 leading-relaxed">
                      {variant.description}
                    </p>
                  </div>

                  {/* Fun Fact / Chef Note */}
                  <div className="mt-5 pt-4 border-t border-dashed border-brand-brown/10">
                    <p className="text-[10px] font-medium text-brand-text italic flex items-start gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-brand-amber shrink-0 mt-0.5" />
                      <span><strong>Chef Fact:</strong> {variant.funFact}</span>
                    </p>

                    {/* Direct Add to Box Button */}
                    <div className="mt-4 flex items-center justify-between gap-2">
                      <div className="text-[10px] font-semibold text-brand-brown/50">
                        {itemsCount > 0 ? (
                          <span className="text-brand-brown bg-brand-beige/60 px-2 py-1 rounded-md border border-brand-brown/10 flex items-center gap-1">
                            <Check className="w-3 h-3 text-brand-amber" />
                            {itemsCount * 4} pcs selected
                          </span>
                        ) : (
                          <span>Set of 4 fritters</span>
                        )}
                      </div>
                      <button
                        onClick={() => onAddVariantToBuilder(variant.id)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 cursor-pointer transition-all ${
                          itemsCount > 0
                            ? 'bg-brand-brown text-brand-cream hover:bg-brand-amber'
                            : 'bg-brand-amber text-white hover:bg-brand-accent shadow-sm shadow-brand-amber/10'
                        }`}
                      >
                        <Plus className="w-3 h-3" />
                        <span>{itemsCount > 0 ? 'Add More' : 'Add to Box'}</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
