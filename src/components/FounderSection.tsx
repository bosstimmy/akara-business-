import { motion } from 'motion/react';
import { ChefHat, Award, ShieldCheck, Heart, Sparkles } from 'lucide-react';

export default function FounderSection() {
  return (
    <section id="founder-section" className="py-24 bg-brand-soft/60 relative overflow-hidden">
      {/* Background elegant circles */}
      <div className="absolute top-1/2 left-[-10%] w-72 h-72 bg-brand-beige/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-[-5%] w-80 h-80 bg-brand-amber/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Visual Profile Card */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-brand-cream border border-brand-brown/10 p-8 rounded-3xl shadow-lg relative overflow-hidden"
            >
              {/* Premium Top Gradient Accent */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-brand-amber via-brand-accent to-brand-brown" />

              {/* Verified Owner Ribbon */}
              <div className="absolute top-6 right-6 flex items-center gap-1.5 bg-brand-amber/10 border border-brand-amber/25 px-3 py-1 rounded-full">
                <ShieldCheck className="w-4 h-4 text-brand-amber" />
                <span className="text-[10px] font-sans font-bold text-brand-accent uppercase tracking-widest">
                  Verified Proprietor
                </span>
              </div>

              {/* Profile Avatar Frame (Stylized Initials / Icon Medallion) */}
              <div className="mt-4 flex flex-col items-center text-center space-y-4">
                <div className="relative">
                  <div className="w-24 h-24 bg-gradient-to-br from-brand-darkbrown to-brand-brown rounded-3xl flex items-center justify-center shadow-xl border-2 border-brand-beige relative group-hover:rotate-6 transition-transform">
                    <span className="font-serif font-black text-4xl text-brand-cream tracking-tight">
                      T
                    </span>
                    {/* Floating mini hat */}
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-brand-amber rounded-xl flex items-center justify-center text-white border-2 border-brand-cream shadow-md">
                      <ChefHat className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <h3 className="font-serif font-black text-2xl text-brand-darkbrown">
                    Timilehin
                  </h3>
                  <p className="font-sans text-xs font-bold text-brand-amber uppercase tracking-widest">
                    Founder & Master Chef, Akara Business
                  </p>
                  <p className="font-sans text-[11px] text-brand-text/80">
                    Ikeja, Lagos, Nigeria
                  </p>
                </div>
              </div>

              {/* Credentials / Key Stats */}
              <div className="mt-8 border-t border-brand-brown/10 pt-6 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-brand-soft rounded-lg flex items-center justify-center text-brand-amber">
                    <ChefHat className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-widest text-brand-brown/50 font-bold">Culinary Vision</span>
                    <span className="text-xs font-semibold text-brand-darkbrown">Elevating West Africa's Street Food Staple</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-brand-soft rounded-lg flex items-center justify-center text-brand-amber">
                    <Award className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-widest text-brand-brown/50 font-bold">Ownership Pledge</span>
                    <span className="text-xs font-semibold text-brand-darkbrown">100% Personal Quality & Dispatch Control</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-brand-soft rounded-lg flex items-center justify-center text-brand-amber">
                    <Heart className="w-4 h-4 animate-pulse" />
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-widest text-brand-brown/50 font-bold">Community Roots</span>
                    <span className="text-xs font-semibold text-brand-darkbrown">Proudly Serving and Sourcing in Lagos State</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Founder's Story & Vision */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-amber block">
                Meet the Founder
              </span>
              <h2 className="font-serif font-black text-3xl sm:text-4xl text-brand-darkbrown leading-tight">
                "We make Akara look good, taste incredible, and reach you piping hot."
              </h2>
              <div className="w-16 h-1 bg-gradient-to-r from-brand-amber to-brand-accent rounded-full" />
            </div>

            <div className="font-sans text-brand-text text-sm sm:text-base leading-relaxed space-y-4">
              <p>
                Hello, I am <strong>Timilehin</strong>, the founder and owner of Akara Business. I started this project because of a burning passion to change how the world views and enjoys our beloved traditional Akara. Often treated purely as a quick roadside snack, I knew this golden West African masterpiece deserved much more.
              </p>
              <p>
                At Akara Business, we treat bean cake preparation as an exact, beautiful science. We source the finest local beans, completely peel them, stone-grind them, and whip them for a full 15 minutes to lock in starch density. This ensures that every piece you bite into has that signature crisp, airy texture.
              </p>
              <p>
                Whether you choose our classic recipe or level up to gourmet creations featuring molten cheese cores, fresh prawns, or a ginger-honey drizzle, you are enjoying a box handcrafted under my absolute supervision here in Ikeja.
              </p>
            </div>

            {/* Timilehin's Personal Guarantee Card */}
            <div className="p-6 bg-brand-cream border border-brand-brown/10 rounded-2xl relative">
              <span className="absolute -top-3 left-6 px-3 py-0.5 bg-brand-amber text-white text-[9px] uppercase font-bold tracking-widest rounded-full">
                Timilehin's Personal Guarantee
              </span>
              <p className="font-sans italic text-xs text-brand-darkbrown leading-relaxed mt-2">
                "I personally guarantee that your Akara is fried from scratch ONLY when your dispatch rider is ready to roll. We will never serve you stale, reheated food. If it is not piping hot, crispy, and cooked to perfection, reach out to my WhatsApp line directly. We will make it right."
              </p>
              <div className="mt-4 flex items-center justify-between">
                <span className="font-serif font-bold text-sm text-brand-darkbrown">
                  — Timilehin
                </span>
                <div className="flex items-center gap-1 text-[10px] text-brand-amber font-sans font-bold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>The Ikeja Gold Standard</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
