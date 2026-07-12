import { motion, AnimatePresence } from 'motion/react';
import { X, MessageSquare, Landmark, CheckCircle2, ChevronRight } from 'lucide-react';
import { AKARA_VARIANTS, SIDES_ITEMS, BOX_SIZES, AREA_OPTIONS, WHATSAPP_NUMBER } from '../data';
import { BoxSize, OrderDetails } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedBoxId: string;
  akaraSelections: { [variantId: string]: number };
  sideSelections: { [sideId: string]: number };
  selectedArea: string;
  totalPrice: number;
  customerDetails: {
    name: string;
    phone: string;
    address: string;
    specialNotes: string;
  };
  onUpdateDetails: (details: {
    name: string;
    phone: string;
    address: string;
    specialNotes: string;
  }) => void;
  onSuccess: () => void;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  selectedBoxId,
  akaraSelections,
  sideSelections,
  selectedArea,
  totalPrice,
  customerDetails,
  onUpdateDetails,
  onSuccess
}: CheckoutModalProps) {
  if (!isOpen) return null;

  const currentBox = BOX_SIZES.find((b) => b.id === selectedBoxId) || BOX_SIZES[0];
  const currentAreaOption = AREA_OPTIONS.find((a) => a.name === selectedArea) || AREA_OPTIONS[0];

  const subtotal = totalPrice - currentAreaOption.deliveryFee;

  // Build the WhatsApp text
  const generateWhatsAppUrl = () => {
    const activeAkara = Object.entries(akaraSelections)
      .filter(([_, qty]) => qty > 0)
      .map(([id, qty]) => {
        const variant = AKARA_VARIANTS.find((v) => v.id === id);
        return variant ? `• ${qty * 4}x ${variant.name} (₦${(variant.price * qty).toLocaleString()})` : '';
      })
      .filter(Boolean)
      .join('\n');

    const activeSides = Object.entries(sideSelections)
      .filter(([_, qty]) => qty > 0)
      .map(([id, qty]) => {
        const side = SIDES_ITEMS.find((s) => s.id === id);
        return side ? `• ${qty}x ${side.name} (₦${(side.price * qty).toLocaleString()})` : '';
      })
      .filter(Boolean)
      .join('\n');

    const instructions = customerDetails.specialNotes.trim() 
      ? `"${customerDetails.specialNotes}"` 
      : 'None';

    const timestamp = new Date().toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });

    const message = `🇳🇬 *AKARA BUSINESS — IKEJA, LAGOS* 🇳🇬
----------------------------------------
🔥 *NEW ARTISANAL CARA ORDER* 🔥
----------------------------------------

👤 *CUSTOMER:* ${customerDetails.name}
📞 *WHATSAPP:* ${customerDetails.phone}
📍 *DELIVERY AREA:* ${selectedArea}
🏠 *ADDRESS:* ${customerDetails.address}

📦 *BOX SIZE:* ${currentBox.name} (Base: ₦${currentBox.basePrice})

----------------------------------------
✨ *CARA FILLINGS:*
${activeAkara || '• None selected'}

✨ *COMPLEMENTARY SIDES:*
${activeSides || '• None selected'}
----------------------------------------

📝 *SPECIAL INSTRUCTIONS:*
${instructions}

----------------------------------------
💰 *SUBTOTAL:* ₦${subtotal.toLocaleString()}
🚚 *DELIVERY:* ₦${currentAreaOption.deliveryFee.toLocaleString()}
💵 *TOTAL BILL:* ₦${totalPrice.toLocaleString()}
----------------------------------------
🕒 *LAGOS TIME PLACED:* ${timestamp}

_Please reply to confirm payment details and estimated dispatch time!_`;

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  };

  const isFormValid = 
    customerDetails.name.trim().length >= 2 && 
    customerDetails.phone.trim().length >= 8 && 
    (selectedArea === 'Self-Pickup (Ikeja Kitchen, Near Allen Roundabout)' || customerDetails.address.trim().length >= 5);

  return (
    <div 
      id="checkout-modal-overlay"
      className="fixed inset-0 z-50 overflow-y-auto bg-brand-brown/40 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="bg-brand-cream rounded-3xl w-full max-w-2xl shadow-2xl overflow-hidden border border-brand-brown/10 flex flex-col md:flex-row"
      >
        {/* Left Side: Elegant Invoice Ticket */}
        <div className="bg-brand-darkbrown text-brand-cream p-6 md:p-8 md:w-1/2 flex flex-col justify-between border-b md:border-b-0 md:border-r border-brand-brown/30 relative">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-amber to-brand-accent" />
          
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-brand-amber">Dispatch Invoice</span>
              <span className="text-xs font-mono text-brand-beige">#{Math.floor(1000 + Math.random() * 9000)}</span>
            </div>

            <div className="border-b border-brand-brown/20 pb-4">
              <h3 className="font-serif font-black text-xl text-white">{currentBox.name}</h3>
              <p className="font-sans text-[11px] text-brand-amber uppercase tracking-wider font-semibold mt-1">
                ₦{currentBox.basePrice} base box
              </p>
            </div>

            {/* Micro receipt items */}
            <div className="space-y-3 max-h-[220px] overflow-y-auto pr-2">
              <div className="space-y-1.5">
                <span className="text-[9px] font-bold text-brand-amber uppercase tracking-widest">Akara Selection</span>
                {Object.entries(akaraSelections).map(([id, qty]) => {
                  if (qty <= 0) return null;
                  const v = AKARA_VARIANTS.find((x) => x.id === id);
                  return v ? (
                    <div key={id} className="flex justify-between text-xs text-brand-cream/80">
                      <span>{qty * 4}x {v.name}</span>
                      <span className="font-mono text-white">₦{(v.price * qty).toLocaleString()}</span>
                    </div>
                  ) : null;
                })}
              </div>

              <div className="space-y-1.5 pt-2">
                <span className="text-[9px] font-bold text-brand-amber uppercase tracking-widest">Selected Sides</span>
                {Object.entries(sideSelections).map(([id, qty]) => {
                  if (qty <= 0) return null;
                  const s = SIDES_ITEMS.find((x) => x.id === id);
                  return s ? (
                    <div key={id} className="flex justify-between text-xs text-brand-cream/80">
                      <span>{qty}x {s.name}</span>
                      <span className="font-mono text-white">₦{(s.price * qty).toLocaleString()}</span>
                    </div>
                  ) : null;
                })}
              </div>
            </div>
          </div>

          <div className="border-t border-brand-brown/20 pt-4 mt-6">
            <div className="flex justify-between text-xs text-brand-beige">
              <span>Subtotal:</span>
              <span className="text-white">₦{subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-xs text-brand-beige mt-1">
              <span>Delivery Fee ({selectedArea.split(' /')[0]}):</span>
              <span className="text-white">₦{currentAreaOption.deliveryFee.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-end mt-4">
              <span className="text-[10px] uppercase font-bold text-brand-amber">Total bill due</span>
              <span className="font-serif font-black text-2xl text-white">₦{totalPrice.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Right Side: Customer Details Form */}
        <div className="p-6 md:p-8 md:w-1/2 flex flex-col justify-between space-y-6 bg-brand-cream">
          <div className="flex items-center justify-between">
            <h3 className="font-serif font-bold text-xl text-brand-darkbrown">Delivery Spot</h3>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full hover:bg-brand-soft flex items-center justify-center text-brand-brown/50 hover:text-brand-amber cursor-pointer transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form fields */}
          <div className="space-y-4">
            <div>
              <label className="block text-[11px] font-extrabold uppercase tracking-widest text-brand-brown/70 mb-1.5">
                Your Full Name *
              </label>
              <input
                type="text"
                value={customerDetails.name}
                onChange={(e) => onUpdateDetails({ ...customerDetails, name: e.target.value })}
                placeholder="e.g. Chinedu Alao"
                className="w-full border border-brand-brown/10 hover:border-brand-brown/30 focus:border-brand-amber rounded-xl px-4 py-2.5 text-sm font-sans focus:outline-none focus:ring-1 focus:ring-brand-amber bg-brand-soft"
              />
            </div>

            <div>
              <label className="block text-[11px] font-extrabold uppercase tracking-widest text-brand-brown/70 mb-1.5">
                WhatsApp Phone Number *
              </label>
              <input
                type="tel"
                value={customerDetails.phone}
                onChange={(e) => onUpdateDetails({ ...customerDetails, phone: e.target.value })}
                placeholder="e.g. 0812 345 6789"
                className="w-full border border-brand-brown/10 hover:border-brand-brown/30 focus:border-brand-amber rounded-xl px-4 py-2.5 text-sm font-sans focus:outline-none focus:ring-1 focus:ring-brand-amber bg-brand-soft"
              />
            </div>

            {selectedArea !== 'Self-Pickup (Ikeja Kitchen, Near Allen Roundabout)' && (
              <div>
                <label className="block text-[11px] font-extrabold uppercase tracking-widest text-brand-brown/70 mb-1.5">
                  Detailed Delivery Address *
                </label>
                <textarea
                  value={customerDetails.address}
                  onChange={(e) => onUpdateDetails({ ...customerDetails, address: e.target.value })}
                  placeholder="Street name, apartment, landmark in Ikeja..."
                  rows={2}
                  className="w-full border border-brand-brown/10 hover:border-brand-brown/30 focus:border-brand-amber rounded-xl px-4 py-2.5 text-sm font-sans focus:outline-none focus:ring-1 focus:ring-brand-amber bg-brand-soft resize-none"
                />
              </div>
            )}

            <div>
              <label className="block text-[11px] font-extrabold uppercase tracking-widest text-brand-brown/70 mb-1.5">
                Special Chef Requests (Optional)
              </label>
              <input
                type="text"
                value={customerDetails.specialNotes}
                onChange={(e) => onUpdateDetails({ ...customerDetails, specialNotes: e.target.value })}
                placeholder="e.g. Extra spicy red sauce, pack pap warm"
                className="w-full border border-brand-brown/10 hover:border-brand-brown/30 focus:border-brand-amber rounded-xl px-4 py-2.5 text-sm font-sans focus:outline-none focus:ring-1 focus:ring-brand-amber bg-brand-soft"
              />
            </div>
          </div>

          {/* Checkout Submit direct via WhatsApp */}
          <div className="space-y-3 pt-4 border-t border-brand-brown/10">
            <a
              href={isFormValid ? generateWhatsAppUrl() : undefined}
              onClick={() => {
                if (isFormValid) onSuccess();
              }}
              target="_blank"
              rel="noopener noreferrer"
              className={`w-full py-4 rounded-xl text-center font-sans font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${
                isFormValid
                  ? 'bg-brand-amber hover:bg-brand-accent text-white shadow-lg shadow-brand-amber/10 cursor-pointer'
                  : 'bg-brand-beige/50 text-brand-brown/40 pointer-events-none'
              }`}
            >
              <MessageSquare className="w-5 h-5" />
              <span>Confirm via WhatsApp 💬</span>
            </a>

            {!isFormValid && (
              <p className="text-[10px] text-center text-brand-brown/60 font-medium">
                * Please fill out your Name, Phone and Address to unlock the WhatsApp checkout.
              </p>
            )}

            <p className="text-[10px] text-center text-brand-brown/50">
              * By clicking, your order template is bundled up beautifully and opens WhatsApp to close the dispatch payment securely.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
