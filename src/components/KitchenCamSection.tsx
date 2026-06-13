"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { ArrowRight, X, Wine, AlertTriangle, Check } from "lucide-react";
import clsx from "clsx";

interface FloatCardDish {
  id: string;
  name: string;
  course: string;
  price: string;
  img: string;
  desc: string;
  allergens: string;
  wine: string;
  posX: number; // percentage
  posY: number; // percentage
}

const kitchenFloatingCardsDb: FloatCardDish[] = [
  {
    id: "truffle-risotto",
    name: "Black Truffle Risotto",
    course: "Main Course",
    price: "$48",
    img: "https://images.unsplash.com/photo-1633964913295-ceb43826e7c9?q=80&w=1000&auto=format&fit=crop",
    desc: "Acquerello Arborio rice slowly simmered in rich house veal stock, finished with 24-month Parmigiano Reggiano, cultured butter, and shaved fresh Périgord black truffles.",
    allergens: "Contains Dairy, Alliums, Alcohol. Gluten-Free.",
    wine: "2020 Domaine Leroy Bourgogne Blanc — Earthy minerality.",
    posX: 12,
    posY: 22,
  },
  {
    id: "wagyu-tenderloin",
    name: "Wagyu Beef Tenderloin",
    course: "Main Course",
    price: "$85",
    img: "https://images.unsplash.com/photo-1558030006-450675393462?q=80&w=1000&auto=format&fit=crop",
    desc: "A5 Grade Kagoshima Wagyu seared over binchotan charcoal, served with roasted marrow, glazed heritage baby roots, and a 48-hour bordelaise reduction.",
    allergens: "Contains Alliums, Alcohol. Prepared with fresh seasonal herbs.",
    wine: "2016 Château Lynch-Bages Pauillac — Bold structured tannins.",
    posX: 38,
    posY: 65,
  },
  {
    id: "pan-sea-bass",
    name: "Pan-Seared Sea Bass",
    course: "Fish Course",
    price: "$46",
    img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=1000&auto=format&fit=crop",
    desc: "Line-caught wild Brittany sea bass with a delicate champagne and saffron velouté, sea beans, compressed fennel, and trout roe pearls.",
    allergens: "Contains Fish, Dairy, Alcohol.",
    wine: "2022 Sancerre, Domaine Vacheron — Razor-sharp citrus.",
    posX: 68,
    posY: 18,
  },
  {
    id: "wild-mushroom-tart",
    name: "Wild Mushroom Tart",
    course: "Appetizer",
    price: "$34",
    img: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?q=80&w=1000&auto=format&fit=crop",
    desc: "Flaky all-butter puff pastry filled with caramelized Vosges chanterelles, black trumpets, and hen of the woods, over a whipped triple-crème brie mousse.",
    allergens: "Contains Wheat/Gluten, Dairy, Eggs.",
    wine: "2021 Pinot Noir, Willamette Valley — Light berry forest floor harmony.",
    posX: 76,
    posY: 58,
  },
  {
    id: "lobster-bisque",
    name: "Cognac Lobster Bisque",
    course: "Soup Course",
    price: "$38",
    img: "https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=1000&auto=format&fit=crop",
    desc: "Blue lobster shells slowly roasted and flambéed with XO Cognac, strained into a remarkably velvety coral cream, served with tarragon claw medallion.",
    allergens: "Contains Shellfish, Dairy, Alcohol.",
    wine: "2019 Meursault, Domaine Roulot — Opulent golden texture.",
    posX: 8,
    posY: 68,
  },
];

export const KitchenCamSection: React.FC = () => {
  const [selectedDishModal, setSelectedDishModal] = useState<FloatCardDish | null>(null);
  const [preOrderedDishes, setPreOrderedDishes] = useState<string[]>([]);
  const [chefBioOpen, setChefBioOpen] = useState(false);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    setMouseOffset({
      x: (e.clientX - cx) / 25,
      y: (e.clientY - cy) / 25,
    });
  };

  const togglePreOrder = (dishId: string) => {
    if (preOrderedDishes.includes(dishId)) {
      setPreOrderedDishes(preOrderedDishes.filter((id) => id !== dishId));
    } else {
      setPreOrderedDishes([...preOrderedDishes, dishId]);
    }
  };

  const [serviceStatus, setServiceStatus] = useState("🟢 Kitchen Open — Seating Until 11PM");
  useEffect(() => {
    const hr = new Date().getHours();
    if (hr >= 18 && hr < 23) {
      setServiceStatus("🟢 Kitchen Live — Active Dinner Service Until 11PM");
    } else {
      setServiceStatus("🟡 Kitchen Prep Mode — Seating Tonight at 6PM");
    }
  }, []);

  return (
    <section
      id="section-kitchen"
      onMouseMove={handleMouseMove}
      className="h-screen w-screen relative overflow-hidden bg-espresso text-cream select-none"
    >
      {/* Background Cinematic Kitchen Looping Video / Image */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover filter sepia-[0.2] contrast-[1.15] brightness-[0.65]"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-chef-cooking-in-a-busy-kitchen-4103-large.mp4" type="video/mp4" />
          Your browser doesn&apos;t support embedded culinary video.
        </video>
      </div>

      {/* Warm Vignette Atmospheric Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-espresso/40 via-transparent to-espresso/95 pointer-events-none z-10" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_40%,_rgba(0,0,0,0.7)_100%)] pointer-events-none z-10" />

      {/* Top Left Live Broadcast Badge */}
      <div className="absolute top-24 left-8 sm:left-12 z-20 flex items-center gap-2.5 bg-black/60 border border-white/10 px-4 py-2 rounded-full backdrop-blur-md shadow-xl">
        <div className="w-2.5 h-2.5 rounded-full bg-red-600 animate-live-pulse shadow-[0_0_10px_#DC2626]" />
        <span className="font-sans text-xs uppercase tracking-[0.2em] font-bold text-white">
          Live Saveur Kitchen Cam
        </span>
      </div>

      {/* Top Right Time Indicator */}
      <div className="absolute top-24 right-8 sm:right-12 z-20 hidden md:block bg-black/60 border border-white/10 px-5 py-2 rounded-full font-sans text-xs uppercase tracking-widest text-cream backdrop-blur-md">
        {serviceStatus}
      </div>

      {/* ======================================================================
           FLOATING INTERACTIVE MENU CARDS
           ====================================================================== */}
      <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden">
        {kitchenFloatingCardsDb.map((dish, idx) => {
          const depthSpeed = (idx + 1) * 0.4;
          return (
            <div
              key={dish.id}
              onClick={() => setSelectedDishModal(dish)}
              style={{
                left: `calc(${dish.posX}% + ${mouseOffset.x * depthSpeed}px)`,
                top: `calc(${dish.posY}% + ${mouseOffset.y * depthSpeed}px)`,
              }}
              className="absolute pointer-events-auto w-60 bg-cream/90 backdrop-blur-md text-ink border border-gold/40 hover:border-gold rounded-lg p-4 shadow-[0_20px_50px_rgba(0,0,0,0.6)] hover:shadow-[0_30px_70px_rgba(0,0,0,0.9),_0_0_25px_rgba(201,150,63,0.4)] transition-all duration-300 cursor-pointer hover:-translate-y-3 group"
            >
              <div className="relative h-32 w-full rounded overflow-hidden mb-3">
                <Image src={dish.img} fill className="object-cover group-hover:scale-105 transition-transform duration-500" alt={dish.name} />
              </div>

              <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-sepia font-extrabold block mb-1">
                {dish.course}
              </span>

              <h5 className="font-display font-black text-lg leading-snug mb-3 group-hover:text-red-vintage transition-colors">
                {dish.name}
              </h5>

              <div className="flex justify-between items-center pt-2.5 border-t border-sepia/10 mt-1">
                <span className="font-mono text-base font-bold text-gold">{dish.price}</span>
                <span className="font-sans text-[11px] uppercase tracking-widest font-bold text-red-vintage flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Inspect <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Left Chef Marco Spotlight Box */}
      <div
        onClick={() => setChefBioOpen(true)}
        className="absolute bottom-10 left-8 sm:left-12 z-30 flex items-center gap-4 bg-espresso/90 border border-gold/30 hover:border-gold p-4 rounded-lg backdrop-blur-md shadow-2xl cursor-pointer transition-all duration-300 hover:translate-x-2 max-w-sm"
      >
        <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-gold flex-shrink-0">
          <Image src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=200&auto=format&fit=crop" fill className="object-cover" alt="Chef Marco" />
        </div>
        <div>
          <h6 className="font-display font-black text-base text-cream">Chef Marco Beaumont</h6>
          <p className="font-sans text-[11px] uppercase tracking-widest text-borderCustom mb-1">Head Chef — 12 Years</p>
          <span className="font-script text-sm text-yellowHighlight block">Click for tonight&apos;s kitchen greeting →</span>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-cream pointer-events-none">
        <span className="font-sans text-[10px] uppercase tracking-[0.25em] font-bold">Scroll to explore our legacy</span>
        <div className="w-[2px] h-6 bg-gradient-to-b from-gold to-transparent animate-bounce" />
      </div>

      {/* ======================================================================
           FULL DISH DETAIL MODAL OVERLAY
           ====================================================================== */}
      {selectedDishModal && (
        <div className="fixed inset-0 z-[999999] bg-espresso/95 backdrop-blur-lg flex items-center justify-center p-6 animate-in fade-in">
          <div className="bg-espresso border border-gold max-w-5xl w-full h-[600px] rounded-lg shadow-2xl overflow-hidden flex flex-col md:flex-row relative">
            <button
              onClick={() => setSelectedDishModal(null)}
              className="absolute top-6 right-6 bg-black/60 text-white hover:text-gold w-10 h-10 rounded-full flex items-center justify-center border border-white/20 z-50 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left Image */}
            <div className="relative md:w-1/2 h-64 md:h-full overflow-hidden">
              <Image src={selectedDishModal.img} fill className="object-cover" alt={selectedDishModal.name} />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-transparent to-transparent md:hidden" />
            </div>

            {/* Right Content */}
            <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-between overflow-y-auto">
              <div>
                <span className="font-sans text-xs uppercase tracking-[0.25em] text-gold font-bold block mb-2">
                  {selectedDishModal.course} . Live Kitchen Plating
                </span>

                <h3 className="font-display font-black text-4xl text-cream mb-4 leading-tight">
                  {selectedDishModal.name}
                </h3>

                <p className="font-body text-base text-borderCustom leading-relaxed mb-6">
                  {selectedDishModal.desc}
                </p>

                <div className="bg-white/5 border border-white/10 p-4 rounded mb-6 font-sans text-xs text-borderCustom flex items-center gap-3">
                  <AlertTriangle className="w-5 h-5 text-yellowHighlight flex-shrink-0" />
                  <span><strong>Allergens Advisory:</strong> {selectedDishModal.allergens}</span>
                </div>

                <div className="bg-gold/10 border-l-4 border-gold p-5 rounded mb-6">
                  <h6 className="font-display font-black text-base text-yellowHighlight flex items-center gap-2 mb-1">
                    <Wine className="w-4 h-4" /> Sommelier Master Pairing
                  </h6>
                  <p className="font-body text-xs sm:text-sm italic text-cream">
                    {selectedDishModal.wine}
                  </p>
                </div>
              </div>

              <div className="flex justify-between items-center pt-6 border-t border-gold/20 mt-4">
                <span className="font-mono text-3xl font-extrabold text-yellowHighlight">{selectedDishModal.price}</span>
                
                <button
                  onClick={() => togglePreOrder(selectedDishModal.id)}
                  className={clsx(
                    "font-sans text-xs uppercase tracking-widest px-8 py-4 rounded font-bold transition-all duration-300 flex items-center gap-2 shadow-lg",
                    preOrderedDishes.includes(selectedDishModal.id)
                      ? "bg-green-600 text-white shadow-green-600/30"
                      : "bg-gold hover:bg-yellowHighlight text-espresso shadow-gold/30"
                  )}
                >
                  {preOrderedDishes.includes(selectedDishModal.id) ? (
                    <>
                      <Check className="w-4 h-4" /> Added to Attached Pre-Order
                    </>
                  ) : (
                    <>
                      + Pre-Order for Reservation
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Chef Greeting Modal Overlay */}
      {chefBioOpen && (
        <div className="fixed inset-0 z-[999999] bg-espresso/90 backdrop-blur-md flex items-center justify-center p-6 animate-in fade-in">
          <div className="bg-[#2C1810] border-2 border-gold max-w-lg w-full p-8 rounded-lg shadow-2xl relative text-center">
            <button onClick={() => setChefBioOpen(false)} className="absolute top-4 right-4 text-borderCustom hover:text-gold">
              <X className="w-6 h-6" />
            </button>

            <div className="relative w-24 h-24 rounded-full mx-auto mb-4 overflow-hidden border-2 border-gold shadow-lg">
              <Image src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=200&auto=format&fit=crop" fill className="object-cover" alt="Chef Marco" />
            </div>

            <h4 className="font-display font-black text-2xl text-cream mb-1">Chef Marco Beaumont</h4>
            <p className="font-sans text-xs uppercase tracking-widest text-yellowHighlight font-bold mb-4">
              Head Chef, Saveur Kitchen
            </p>

            <blockquote className="font-body text-sm sm:text-base italic text-borderCustom leading-relaxed mb-8 bg-black/30 p-6 rounded border border-white/5">
              &quot;Welcome to our digital kitchen! Tonight my brigade is preparing wild line-caught sea bass from Brittany and exceptional first-harvest Burgundy truffles. If you make your reservation at our Chef&apos;s Counter, I will personally prepare an unscripted bonus truffle surprise for your party!&quot;
            </blockquote>

            <a
              href="#section-reservation"
              onClick={() => setChefBioOpen(false)}
              className="inline-block w-full font-sans text-xs uppercase tracking-widest bg-gold hover:bg-yellowHighlight text-espresso py-4 font-bold rounded transition-colors"
            >
              Reserve Table at Chef&apos;s Counter →
            </a>
          </div>
        </div>
      )}

    </section>
  );
};
