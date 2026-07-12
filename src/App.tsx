import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, CheckCircle2, Box, ArrowRight, Star, Award, ShieldCheck, ShoppingBag } from 'lucide-react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AkaraMenu from './components/AkaraMenu';
import BoxBuilder from './components/BoxBuilder';
import CheckoutModal from './components/CheckoutModal';
import Footer from './components/Footer';
import FounderSection from './components/FounderSection';

import { AKARA_VARIANTS, SIDES_ITEMS, BOX_SIZES, AREA_OPTIONS } from './data';

export default function App() {
  // Builder States
  const [selectedBoxId, setSelectedBoxId] = useState<string>('solo-cara');
  
  // Selections state (mapping item ID to chosen quantity)
  const [akaraSelections, setAkaraSelections] = useState<{ [variantId: string]: number }>({
    'classic-spicy': 0,
    'cheesy-core': 0,
    'prawn-deluxe': 0,
    'honey-ginger': 0,
    'scent-leaf-herb': 0,
  });

  const [sideSelections, setSideSelections] = useState<{ [sideId: string]: number }>({
    'agege-bread': 0,
    'spiced-ogi': 0,
    'creamy-custard': 0,
    'ata-dindin': 0,
    'sweet-dodo': 0,
    'zobo-drink': 0,
  });

  const [selectedArea, setSelectedArea] = useState<string>('Ikeja GRA');
  const [customerDetails, setCustomerDetails] = useState({
    name: '',
    phone: '',
    address: '',
    specialNotes: '',
  });

  // UI States
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'warning' | 'info' } | null>(null);

  // Auto-dismiss toasts
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // Trigger floating notifications
  const triggerToast = (message: string, type: 'success' | 'warning' | 'info' = 'success') => {
    setToast({ message, type });
  };

  // Helper: Reset selections on box size change
  const handleBoxSizeChange = (boxId: string) => {
    const selectedBox = BOX_SIZES.find((b) => b.id === boxId);
    if (!selectedBox) return;

    setSelectedBoxId(boxId);
    
    // Reset all selection counters to zero when size changes to avoid confusion
    setAkaraSelections({
      'classic-spicy': 0,
      'cheesy-core': 0,
      'prawn-deluxe': 0,
      'honey-ginger': 0,
      'scent-leaf-herb': 0,
    });
    setSideSelections({
      'agege-bread': 0,
      'spiced-ogi': 0,
      'creamy-custard': 0,
      'ata-dindin': 0,
      'sweet-dodo': 0,
      'zobo-drink': 0,
    });

    triggerToast(`Upgraded to ${selectedBox.name}! Select your fresh items below.`, 'info');
  };

  // Update Akara counts
  const handleUpdateAkaraQuantity = (variantId: string, delta: number) => {
    const currentBox = BOX_SIZES.find((b) => b.id === selectedBoxId) || BOX_SIZES[0];
    const maxSlots = currentBox.id === 'solo-cara' ? 2 : currentBox.id === 'ikeja-duo' ? 4 : 8;
    const currentFilled = (Object.values(akaraSelections) as number[]).reduce((a, b) => a + b, 0);

    const targetQty = (akaraSelections[variantId] || 0) + delta;

    if (delta > 0 && currentFilled >= maxSlots) {
      triggerToast(`Your ${currentBox.name} is full! Upgrade your box size above to pack more.`, 'warning');
      return;
    }

    if (targetQty < 0) return;

    setAkaraSelections((prev) => ({
      ...prev,
      [variantId]: targetQty,
    }));
  };

  // Update Side counts
  const handleUpdateSideQuantity = (sideId: string, delta: number) => {
    const currentBox = BOX_SIZES.find((b) => b.id === selectedBoxId) || BOX_SIZES[0];
    const maxSides = currentBox.maxSides;
    const currentFilled = (Object.values(sideSelections) as number[]).reduce((a, b) => a + b, 0);

    const targetQty = (sideSelections[sideId] || 0) + delta;

    if (delta > 0 && currentFilled >= maxSides) {
      triggerToast(`Max sides (${maxSides}) reached for ${currentBox.name}!`, 'warning');
      return;
    }

    if (targetQty < 0) return;

    setSideSelections((prev) => ({
      ...prev,
      [sideId]: targetQty,
    }));
  };

  // Direct add shortcut from catalog card
  const handleAddVariantFromCatalog = (variantId: string) => {
    const variant = AKARA_VARIANTS.find((v) => v.id === variantId);
    if (!variant) return;

    const currentBox = BOX_SIZES.find((b) => b.id === selectedBoxId) || BOX_SIZES[0];
    const maxSlots = currentBox.id === 'solo-cara' ? 2 : currentBox.id === 'ikeja-duo' ? 4 : 8;
    const currentFilled = (Object.values(akaraSelections) as number[]).reduce((a, b) => a + b, 0);

    if (currentFilled >= maxSlots) {
      // Suggest automatic box upgrade
      if (selectedBoxId === 'solo-cara') {
        setSelectedBoxId('ikeja-duo');
        setAkaraSelections((prev) => ({
          ...prev,
          [variantId]: (prev[variantId] || 0) + 1,
        }));
        triggerToast(`Upgraded to Ikeja Duo Feast & added 4x ${variant.name}!`, 'success');
        scrollToSection('why-us-section');
      } else if (selectedBoxId === 'ikeja-duo') {
        setSelectedBoxId('gra-platter');
        setAkaraSelections((prev) => ({
          ...prev,
          [variantId]: (prev[variantId] || 0) + 1,
        }));
        triggerToast(`Upgraded to GRA Sovereign Platter & added 4x ${variant.name}!`, 'success');
        scrollToSection('why-us-section');
      } else {
        triggerToast(`Sovereign Platter is at maximum capacity!`, 'warning');
      }
    } else {
      setAkaraSelections((prev) => ({
        ...prev,
        [variantId]: (prev[variantId] || 0) + 1,
      }));
      triggerToast(`Added 4x ${variant.name} to your box!`, 'success');
    }
  };

  // Reset Builder
  const handleClearBuilder = () => {
    setAkaraSelections({
      'classic-spicy': 0,
      'cheesy-core': 0,
      'prawn-deluxe': 0,
      'honey-ginger': 0,
      'scent-leaf-herb': 0,
    });
    setSideSelections({
      'agege-bread': 0,
      'spiced-ogi': 0,
      'creamy-custard': 0,
      'ata-dindin': 0,
      'sweet-dodo': 0,
      'zobo-drink': 0,
    });
    triggerToast('Box builder configurations reset successfully!', 'info');
  };

  // Calculate dynamic totalPrice
  const calculateTotal = () => {
    const currentBox = BOX_SIZES.find((b) => b.id === selectedBoxId) || BOX_SIZES[0];
    const basePrice = currentBox.basePrice;

    const akaraTotal = (Object.entries(akaraSelections) as [string, number][]).reduce((tot, [id, count]) => {
      const v = AKARA_VARIANTS.find((x) => x.id === id);
      return tot + (v ? v.price * count : 0);
    }, 0);

    const sidesTotal = (Object.entries(sideSelections) as [string, number][]).reduce((tot, [id, count]) => {
      const s = SIDES_ITEMS.find((x) => x.id === id);
      return tot + (s ? s.price * count : 0);
    }, 0);

    const deliveryFee = AREA_OPTIONS.find((a) => a.name === selectedArea)?.deliveryFee || 0;

    return basePrice + akaraTotal + sidesTotal + deliveryFee;
  };

  // Scroll handler
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div id="landing-app-root" className="min-h-screen bg-amber-50/10 font-sans selection:bg-orange-200 selection:text-amber-950 text-amber-950">
      
      {/* Dynamic Floating Toast System */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 20, x: '-50%' }}
            className="fixed bottom-6 left-1/2 z-50 px-5 py-3 rounded-2xl shadow-xl border backdrop-blur-md flex items-center space-x-3"
            style={{
              backgroundColor: toast.type === 'warning' ? 'rgba(254, 243, 199, 0.95)' : toast.type === 'info' ? 'rgba(239, 246, 255, 0.95)' : 'rgba(236, 253, 245, 0.95)',
              borderColor: toast.type === 'warning' ? '#f59e0b' : toast.type === 'info' ? '#3b82f6' : '#10b981',
              color: toast.type === 'warning' ? '#78350f' : toast.type === 'info' ? '#1e3a8a' : '#064e3b'
            }}
          >
            <span className="text-sm font-semibold">{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Success Overlay Modal */}
      <AnimatePresence>
        {orderSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-amber-950/60 backdrop-blur-md flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-white rounded-3xl p-8 max-w-md w-full text-center space-y-6 shadow-2xl border border-amber-100"
            >
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <div className="space-y-2">
                <h3 className="font-serif font-black text-2xl text-amber-950">E ku ishe! Order Bundled!</h3>
                <p className="font-sans text-xs text-amber-900/70 leading-relaxed">
                  Your artisanal Akara box order has been formatted and exported to your clipboard/browser. WhatsApp is launching to establish secure contact with our Ikeja kitchen.
                </p>
              </div>

              <div className="bg-amber-50 rounded-2xl p-4 text-left border border-amber-100 text-[11px] text-amber-900/80 leading-relaxed">
                <strong>Next Steps:</strong> Once WhatsApp opens, simply hit the "Send" button in your chat with us. We will reply instantly with our bank transfer details and give you your live dispatch rider pickup eta!
              </div>

              <button
                onClick={() => {
                  setOrderSuccess(false);
                  setIsCheckoutOpen(false);
                  handleClearBuilder();
                }}
                className="w-full py-3.5 bg-amber-950 hover:bg-orange-600 text-white font-sans font-bold rounded-xl text-xs uppercase tracking-wider cursor-pointer transition-colors"
              >
                Return to Landing Page
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation and Layout Sections */}
      <Navbar
        onOpenBuilder={() => scrollToSection('why-us-section')}
        onScrollToSection={scrollToSection}
      />

      <Hero
        onOpenBuilder={() => scrollToSection('why-us-section')}
        onScrollToSection={scrollToSection}
      />

      {/* Section: Trust Badges / Social Proof */}
      <section className="py-12 bg-white border-y border-amber-100/60">
        <div className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center shrink-0">
              <Award className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <h4 className="font-serif font-bold text-sm text-amber-950">Authentic Stone-Ground</h4>
              <p className="font-sans text-xs text-amber-950/60 mt-0.5">We crush peelings on stone plates to preserve starch cell density.</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <h4 className="font-serif font-bold text-sm text-amber-950">Zero Palm-Oil Bleach</h4>
              <p className="font-sans text-xs text-amber-950/60 mt-0.5">Fried exclusively in high-smoke-point heart-safe vegetable oil.</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center shrink-0">
              <Star className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <h4 className="font-serif font-bold text-sm text-amber-950">Ikeja Hot-Dispatch</h4>
              <p className="font-sans text-xs text-amber-950/60 mt-0.5">Thermal carrier bags keep our Akara above 75°C during the ride.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Meet the Founder (Timilehin) */}
      <FounderSection />

      {/* Section: Catalog Menu */}
      <AkaraMenu
        onAddVariantToBuilder={handleAddVariantFromCatalog}
        addedVariantIds={akaraSelections}
      />

      {/* Section: Custom Builder */}
      <BoxBuilder
        selectedBoxId={selectedBoxId}
        onChangeBoxId={handleBoxSizeChange}
        akaraSelections={akaraSelections}
        onUpdateAkaraQuantity={handleUpdateAkaraQuantity}
        sideSelections={sideSelections}
        onUpdateSideQuantity={handleUpdateSideQuantity}
        selectedArea={selectedArea}
        onChangeArea={setSelectedArea}
        onClearBuilder={handleClearBuilder}
        onCheckout={() => setIsCheckoutOpen(true)}
      />

      {/* Footer Contact and Landmarks */}
      <Footer />

      {/* Checkout Dialog Modal */}
      <AnimatePresence>
        {isCheckoutOpen && (
          <CheckoutModal
            isOpen={isCheckoutOpen}
            onClose={() => setIsCheckoutOpen(false)}
            selectedBoxId={selectedBoxId}
            akaraSelections={akaraSelections}
            sideSelections={sideSelections}
            selectedArea={selectedArea}
            totalPrice={calculateTotal()}
            customerDetails={customerDetails}
            onUpdateDetails={setCustomerDetails}
            onSuccess={() => setOrderSuccess(true)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
