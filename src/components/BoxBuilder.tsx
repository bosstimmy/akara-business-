import { motion } from 'motion/react';
import { Box, Sparkles, AlertTriangle, Trash2, MapPin, Plus, Minus, ShoppingBag, Landmark } from 'lucide-react';
import { AKARA_VARIANTS, SIDES_ITEMS, BOX_SIZES, AREA_OPTIONS } from '../data';
import { BoxSize, AkaraVariant, SideItem, AreaOption } from '../types';

interface BoxBuilderProps {
  selectedBoxId: string;
  onChangeBoxId: (id: string) => void;
  akaraSelections: { [variantId: string]: number }; // count of sets of 4
  onUpdateAkaraQuantity: (variantId: string, delta: number) => void;
  sideSelections: { [sideId: string]: number };
  onUpdateSideQuantity: (sideId: string, delta: number) => void;
  selectedArea: string;
  onChangeArea: (area: string) => void;
  onClearBuilder: () => void;
  onCheckout: () => void;
}

export default function BoxBuilder({
  selectedBoxId,
  onChangeBoxId,
  akaraSelections,
  onUpdateAkaraQuantity,
  sideSelections,
  onUpdateSideQuantity,
  selectedArea,
  onChangeArea,
  onClearBuilder,
  onCheckout
}: BoxBuilderProps) {
  // Find current active box size
  const currentBox = BOX_SIZES.find((b) => b.id === selectedBoxId) || BOX_SIZES[0];

  // Capacity calculation
  // Solo = 8 pieces = 2 slots of 4
  // Duo = 16 pieces = 4 slots of 4
  // GRA = 32 pieces = 8 slots of 4
  const maxSlots = currentBox.id === 'solo-cara' ? 2 : currentBox.id === 'ikeja-duo' ? 4 : 8;
  const currentSlotsFilled = Object.values(akaraSelections).reduce((a, b) => a + b, 0);
  const remainingSlots = maxSlots - currentSlotsFilled;

  // Sides limits
  const maxSides = currentBox.maxSides;
  const currentSidesFilled = Object.values(sideSelections).reduce((a, b) => a + b, 0);
  const remainingSides = maxSides - currentSidesFilled;

  // Price calculations
  const akaraTotal = Object.entries(akaraSelections).reduce((total, [variantId, count]) => {
    const variant = AKARA_VARIANTS.find((v) => v.id === variantId);
    return total + (variant ? variant.price * count : 0);
  }, 0);

  const sidesTotal = Object.entries(sideSelections).reduce((total, [sideId, count]) => {
    const side = SIDES_ITEMS.find((s) => s.id === sideId);
    return total + (side ? side.price * count : 0);
  }, 0);

  const basePrice = currentBox.basePrice;
  const subtotal = basePrice + akaraTotal + sidesTotal;

  const currentAreaOption = AREA_OPTIONS.find((a) => a.name === selectedArea) || AREA_OPTIONS[0];
  const deliveryFee = currentAreaOption.deliveryFee;
  const total = subtotal + deliveryFee;

  return (
    <section id="why-us-section" className="py-24 bg-brand-soft relative">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-amber">The Custom Box Builder</span>
          <h2 className="font-serif font-black text-3xl sm:text-4xl md:text-5xl text-brand-darkbrown leading-tight">
            Hold a Cara • Craft Your Box
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-brand-amber to-brand-accent mx-auto rounded-full" />
          <p className="font-sans text-brand-text text-sm sm:text-base leading-relaxed">
            Create your ultimate gourmet Akara box experience. Choose your presentation box, load it with freshly prepared Akara pieces, select authentic local sides, and let us ride it down to you.
          </p>
        </div>

        {/* Builder Panel Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: Box size & configuration choices (lg:col-span-8) */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Step 1: Select Box Size */}
            <div className="bg-brand-cream rounded-3xl p-6 md:p-8 border border-brand-brown/10 shadow-sm space-y-6">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 bg-brand-beige text-brand-brown font-sans font-bold rounded-lg flex items-center justify-center text-xs">1</span>
                <h3 className="font-serif font-bold text-xl text-brand-darkbrown">Choose Your Presentation Box Size</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {BOX_SIZES.map((box) => {
                  const isSelected = box.id === selectedBoxId;
                  return (
                    <button
                      key={box.id}
                      onClick={() => onChangeBoxId(box.id)}
                      className={`text-left p-5 rounded-2xl border transition-all cursor-pointer relative ${
                        isSelected
                          ? 'border-brand-amber bg-brand-soft/80 ring-2 ring-brand-amber/10'
                          : 'border-brand-brown/10 hover:border-brand-brown/25 bg-brand-cream'
                      }`}
                    >
                      {isSelected && (
                        <span className="absolute top-3 right-3 text-xs font-extrabold text-brand-amber bg-brand-soft px-2 py-0.5 rounded-full border border-brand-amber/20">
                          Active
                        </span>
                      )}
                      <Box className={`w-8 h-8 mb-4 ${isSelected ? 'text-brand-amber' : 'text-brand-brown/50'}`} />
                      <h4 className="font-serif font-bold text-base text-brand-darkbrown">{box.name}</h4>
                      <p className="font-sans text-[11px] font-semibold text-brand-amber uppercase tracking-wider mt-1">{box.capacity}</p>
                      <p className="font-sans text-xs text-brand-text mt-2 leading-relaxed">{box.description}</p>
                      <div className="border-t border-brand-brown/10 mt-4 pt-3 flex items-center justify-between">
                        <span className="text-[10px] text-brand-brown/40 uppercase font-bold">Box Base Price</span>
                        <span className="font-sans font-bold text-sm text-brand-brown">₦{box.basePrice}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Pack with Akara Pieces (Sets of 4) */}
            <div className="bg-brand-cream rounded-3xl p-6 md:p-8 border border-brand-brown/10 shadow-sm space-y-6">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 bg-brand-beige text-brand-brown font-sans font-bold rounded-lg flex items-center justify-center text-xs">2</span>
                  <h3 className="font-serif font-bold text-xl text-brand-darkbrown">Pack Your Akara Selection</h3>
                </div>
                
                {/* Visual slot indicator */}
                <div className="px-4 py-1.5 bg-brand-soft rounded-xl border border-brand-beige flex items-center gap-2">
                  <span className="text-[11px] font-bold text-brand-brown uppercase tracking-wide">
                    Box Capacity:
                  </span>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: maxSlots }).map((_, i) => (
                      <div
                        key={i}
                        className={`w-3.5 h-3.5 rounded-full border transition-all ${
                          i < currentSlotsFilled
                            ? 'bg-gradient-to-r from-brand-amber to-brand-accent border-brand-amber scale-110 shadow-sm'
                            : 'bg-brand-beige/50 border-brand-brown/10'
                        }`}
                        title={i < currentSlotsFilled ? 'Filled Slot' : 'Empty Slot'}
                      />
                    ))}
                  </div>
                  <span className="font-mono text-xs font-bold text-brand-brown/80 ml-1">
                    ({currentSlotsFilled}/{maxSlots})
                  </span>
                </div>
              </div>

              {/* Warnings and alerts */}
              {remainingSlots > 0 ? (
                <div className="p-4 bg-brand-soft/70 border border-brand-beige rounded-2xl flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-brand-amber shrink-0 mt-0.5" />
                  <p className="font-sans text-xs text-brand-brown leading-relaxed">
                    You have <strong>{remainingSlots * 4} more Akara pieces ({remainingSlots} sets of 4)</strong> remaining to fully pack your {currentBox.name}. Add them below to complete your box!
                  </p>
                </div>
              ) : remainingSlots < 0 ? (
                <div className="p-4 bg-red-50 border border-red-200 rounded-2xl flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5 animate-bounce" />
                  <p className="font-sans text-xs text-red-800 leading-relaxed">
                    Your {currentBox.name} is overpacked by <strong>{Math.abs(remainingSlots) * 4} pieces ({Math.abs(remainingSlots)} sets of 4)</strong>. Please remove some items or upgrade to a larger box!
                  </p>
                </div>
              ) : (
                <div className="p-4 bg-brand-cream border border-brand-amber/20 rounded-2xl flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-brand-amber shrink-0 mt-0.5" />
                  <p className="font-sans text-xs text-brand-brown leading-relaxed">
                    Your <strong>{currentBox.name} is perfectly packed</strong>! All {maxSlots * 4} Akara pieces are secured. You can now select your complementary sides.
                  </p>
                </div>
              )}

              {/* Akara Selectors List */}
              <div className="divide-y divide-brand-brown/10">
                {AKARA_VARIANTS.map((variant) => {
                  const qty = akaraSelections[variant.id] || 0;
                  return (
                    <div key={variant.id} className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-serif font-bold text-sm text-brand-darkbrown">{variant.name}</h4>
                          <span className="text-[10px] font-bold text-brand-amber uppercase tracking-widest">{variant.spiciness}</span>
                        </div>
                        <p className="font-sans text-xs text-brand-text max-w-md">{variant.description}</p>
                        <p className="text-[10px] text-brand-brown/70 italic">₦{variant.price.toLocaleString()} per 4pcs</p>
                      </div>

                      <div className="flex items-center space-x-3 shrink-0 self-end sm:self-center">
                        <button
                          onClick={() => onUpdateAkaraQuantity(variant.id, -1)}
                          disabled={qty <= 0}
                          className="w-8 h-8 rounded-full border border-brand-brown/20 flex items-center justify-center text-brand-brown hover:bg-brand-soft disabled:opacity-30 disabled:hover:bg-transparent cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="font-sans font-bold text-sm text-brand-darkbrown w-6 text-center">{qty * 4} pcs</span>
                        <button
                          onClick={() => onUpdateAkaraQuantity(variant.id, 1)}
                          disabled={remainingSlots <= 0}
                          className="w-8 h-8 rounded-full border border-brand-brown/20 flex items-center justify-center text-brand-brown hover:bg-brand-soft disabled:opacity-30 disabled:hover:bg-transparent cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Choose Accompaniments & Sides */}
            <div className="bg-brand-cream rounded-3xl p-6 md:p-8 border border-brand-brown/10 shadow-sm space-y-6">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 bg-brand-beige text-brand-brown font-sans font-bold rounded-lg flex items-center justify-center text-xs">3</span>
                  <h3 className="font-serif font-bold text-xl text-brand-darkbrown">Add Complementary Sides</h3>
                </div>
                
                {/* Sides visual cap */}
                <span className="text-xs font-semibold px-3 py-1 bg-brand-soft text-brand-brown rounded-xl border border-brand-beige font-sans">
                  Max sides for this box: <strong className="text-brand-amber">{maxSides}</strong> (Selected: {currentSidesFilled})
                </span>
              </div>

              {remainingSides < 0 && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-2xl flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5 animate-bounce" />
                  <p className="font-sans text-xs text-red-800 leading-relaxed">
                    You have chosen {currentSidesFilled} sides, exceeding the limit of <strong>{maxSides} sides</strong> for your {currentBox.name}. Please remove {Math.abs(remainingSides)} sides to proceed!
                  </p>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {SIDES_ITEMS.map((side) => {
                  const qty = sideSelections[side.id] || 0;
                  return (
                    <div
                      key={side.id}
                      className={`p-4 rounded-2xl border transition-all flex flex-col justify-between ${
                        qty > 0 ? 'border-brand-amber bg-brand-soft/50' : 'border-brand-brown/10 bg-brand-cream'
                      }`}
                    >
                      <div>
                        <div className="flex justify-between items-start gap-2">
                          <h4 className="font-serif font-bold text-sm text-brand-darkbrown">{side.name}</h4>
                          <span className="font-sans font-bold text-xs text-brand-brown bg-brand-beige/50 px-2 py-0.5 rounded">
                            ₦{side.price}
                          </span>
                        </div>
                        <p className="font-sans text-[11px] text-brand-text mt-1 leading-relaxed">
                          {side.description}
                        </p>
                      </div>

                      <div className="flex items-center justify-between border-t border-brand-brown/10 mt-4 pt-3">
                        <span className="text-[10px] text-brand-brown/50 font-bold uppercase">{side.category}</span>
                        <div className="flex items-center space-x-2.5">
                          <button
                            onClick={() => onUpdateSideQuantity(side.id, -1)}
                            disabled={qty <= 0}
                            className="w-7 h-7 rounded-full border border-brand-brown/20 flex items-center justify-center text-brand-brown hover:bg-brand-soft disabled:opacity-30 disabled:hover:bg-transparent cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="font-sans font-bold text-xs text-brand-darkbrown w-4 text-center">{qty}</span>
                          <button
                            onClick={() => onUpdateSideQuantity(side.id, 1)}
                            disabled={remainingSides <= 0}
                            className="w-7 h-7 rounded-full border border-brand-brown/20 flex items-center justify-center text-brand-brown hover:bg-brand-soft disabled:opacity-30 disabled:hover:bg-transparent cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* RIGHT: Realtime Receipt Card & Quick Area Checkout (lg:col-span-4) */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <div className="bg-brand-darkbrown text-brand-cream rounded-3xl p-6 shadow-xl border border-brand-brown/30 relative overflow-hidden">
              {/* Decorative top strip */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-brand-amber via-brand-accent to-brand-brown" />
              
              <div className="flex items-center justify-between mb-6">
                <span className="font-serif font-black text-lg tracking-wide uppercase">Your Cara Bill</span>
                <ShoppingBag className="w-5 h-5 text-brand-amber" />
              </div>

              {/* Box name banner */}
              <div className="bg-brand-brown/60 border border-brand-brown/30 rounded-xl p-3 flex items-center justify-between mb-6">
                <div>
                  <span className="text-[10px] font-semibold text-brand-amber uppercase tracking-widest block">Active Base</span>
                  <span className="font-serif font-bold text-sm text-white">{currentBox.name}</span>
                </div>
                <span className="font-sans font-bold text-sm text-white">₦{basePrice}</span>
              </div>

              {/* Line items details */}
              <div className="space-y-4 max-h-[220px] overflow-y-auto pr-2 divide-y divide-brand-brown/20 border-b border-brand-brown/20 pb-4 mb-4">
                {/* Akara Pieces items */}
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-brand-amber block mb-2">Akara Packs</span>
                  {currentSlotsFilled === 0 ? (
                    <span className="text-xs text-brand-brown/50 italic block">No Akara selected yet</span>
                  ) : (
                    Object.entries(akaraSelections).map(([id, qty]) => {
                      if (qty <= 0) return null;
                      const variant = AKARA_VARIANTS.find((v) => v.id === id);
                      if (!variant) return null;
                      return (
                        <div key={id} className="flex justify-between items-start text-xs py-1">
                          <span className="text-brand-cream/80 max-w-[70%]">
                            {qty * 4}x {variant.name}
                          </span>
                          <span className="font-mono text-white">
                            ₦{(variant.price * qty).toLocaleString()}
                          </span>
                        </div>
                      );
                    })
                  )}
                </div>

                {/* Sides items */}
                <div className="pt-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-brand-amber block mb-2">Selected Sides</span>
                  {currentSidesFilled === 0 ? (
                    <span className="text-xs text-brand-brown/50 italic block">No sides selected yet</span>
                  ) : (
                    Object.entries(sideSelections).map(([id, qty]) => {
                      if (qty <= 0) return null;
                      const side = SIDES_ITEMS.find((s) => s.id === id);
                      if (!side) return null;
                      return (
                        <div key={id} className="flex justify-between items-start text-xs py-1">
                          <span className="text-brand-cream/80 max-w-[70%]">
                            {qty}x {side.name}
                          </span>
                          <span className="font-mono text-white">
                            ₦{(side.price * qty).toLocaleString()}
                          </span>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

              {/* Delivery Zone Selection */}
              <div className="space-y-2 mb-6">
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-amber flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-brand-amber" />
                  Select Delivery Area (Ikeja, Lagos)
                </span>
                
                <select
                  value={selectedArea}
                  onChange={(e) => onChangeArea(e.target.value)}
                  className="w-full bg-brand-brown border border-brand-brown/50 rounded-xl px-3.5 py-2.5 text-xs text-brand-cream font-sans focus:outline-none focus:ring-1 focus:ring-brand-amber cursor-pointer"
                >
                  {AREA_OPTIONS.map((area) => (
                    <option key={area.name} value={area.name} className="bg-brand-darkbrown text-white">
                      {area.name} {area.deliveryFee > 0 ? `(₦${area.deliveryFee})` : '(Free Pickup)'}
                    </option>
                  ))}
                </select>
              </div>

              {/* Checkout Math */}
              <div className="space-y-2 text-xs border-b border-brand-brown/20 pb-4 mb-4 font-sans text-brand-cream/70">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="text-white">₦{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Fee ({selectedArea}):</span>
                  <span className="text-white">₦{deliveryFee.toLocaleString()}</span>
                </div>
              </div>

              {/* Total Price */}
              <div className="flex justify-between items-center mb-6">
                <div>
                  <span className="text-[10px] text-brand-amber uppercase font-black block tracking-widest">Total Bill</span>
                  <span className="text-xs text-brand-cream/40 font-sans leading-none">Inclusive of delivery</span>
                </div>
                <span className="font-serif font-black text-2xl text-white">
                  ₦{total.toLocaleString()}
                </span>
              </div>

              {/* CTA and Actions */}
              <div className="space-y-3">
                <button
                  disabled={currentSlotsFilled !== maxSlots || currentSidesFilled > maxSides}
                  onClick={onCheckout}
                  className="w-full py-4 rounded-xl text-center font-sans font-bold text-sm uppercase tracking-wider cursor-pointer bg-brand-amber hover:bg-brand-accent text-white shadow-lg disabled:opacity-40 disabled:pointer-events-none transition-all flex items-center justify-center gap-2"
                >
                  <Landmark className="w-4 h-4" />
                  <span>Secure my Cara Box 📦</span>
                </button>

                {currentSlotsFilled !== maxSlots && (
                  <p className="text-[10px] text-brand-amber italic text-center font-medium">
                    * Make sure your Akara count matches the box size ({maxSlots * 4} pieces needed) to checkout.
                  </p>
                )}

                <button
                  onClick={onClearBuilder}
                  className="w-full py-2.5 bg-transparent hover:bg-brand-brown/40 text-brand-amber hover:text-brand-cream rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Reset Box configuration</span>
                </button>
              </div>
            </div>

            {/* Quality Seal */}
            <div className="p-5 bg-gradient-to-br from-brand-soft to-brand-beige/30 border border-brand-brown/10 rounded-2xl flex items-start gap-3">
              <span className="text-2xl mt-0.5">🌟</span>
              <div>
                <h4 className="font-serif font-bold text-xs text-brand-darkbrown">The Ikeja Gold Standard</h4>
                <p className="font-sans text-[10px] text-brand-text leading-normal mt-0.5">
                  Your Akara is fried from scratch ONLY when your order is dispatched. We do not store old Akara. Crispy delivery is guaranteed.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
