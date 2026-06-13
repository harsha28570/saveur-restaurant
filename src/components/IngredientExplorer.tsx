"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Sparkles, Move, Info, X, ChevronLeft, ChevronRight } from "lucide-react";
import clsx from "clsx";

interface IngredientInfo {
  name: string;
  origin: string;
  season: string;
  grade: string;
  desc: string;
  img: string;
}

interface DishDeconstructInfo {
  id: string;
  name: string;
  course: string;
  price: string;
  pill: string;
  tagline: string;
  img: string;
  ingredients: IngredientInfo[];
}

const dishesDeconstructDb: DishDeconstructInfo[] = [
  {
    id: "truffle-risotto",
    name: "Black Truffle Risotto",
    course: "Main Course",
    price: "$48",
    pill: "Signature . Est 1998",
    tagline: "Born in our winter kitchen, aged to perfection.",
    img: "https://images.unsplash.com/photo-1633964913295-ceb43826e7c9?q=80&w=1000&auto=format&fit=crop",
    ingredients: [
      { name: "Black Truffle", origin: "Périgord, France", season: "Oct - Jan", grade: "Extra Class 1", desc: "The diamond of cooking. Earthy, complex, rare. Hand-foraged by our long-time partner François.", img: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?q=80&w=600&auto=format&fit=crop" },
      { name: "Arborio Rice", origin: 'Piedmont, Italy', season: 'Year round', grade: 'Acquerello 7-Year Aged', desc: 'Aged grains that absorb incredible amounts of flavor while retaining a flawless al dente texture.', img: 'https://images.unsplash.com/photo-1586201375761-83865001e8ac?q=80&w=600&auto=format&fit=crop' },
      { name: "Parmigiano Reggiano", origin: 'Emilia-Romagna, Italy', season: 'Aged 24 Months', grade: 'DOP Vacche Rosse', desc: 'Made exclusively from the milk of Red Cows. Nutty, deeply umami, with beautiful crystalline crunch.', img: 'https://images.unsplash.com/photo-1452195100480-4c2b7ec9a6ed?q=80&w=600&auto=format&fit=crop' },
      { name: "Normandy Butter", origin: 'Isigny-sur-Mer, France', season: 'Spring Grass', grade: 'AOC Certified', desc: 'Rich yellow butter with 82% butterfat, lending an unmistakable velvety gloss to the final emulsion.', img: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=600&auto=format&fit=crop' },
      { name: "Burgundy White Wine", origin: 'Côte de Beaune, France', season: 'Vintage 2021', grade: 'Grand Cru', desc: 'A crisp, oak-aged Chardonnay that provides the perfect backbone of acidity to balance the richness.', img: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=600&auto=format&fit=crop' }
    ]
  },
  {
    id: "wagyu-tenderloin",
    name: "Wagyu Beef Tenderloin",
    course: "Main Course",
    price: "$85",
    pill: "Exclusive . Reserve",
    tagline: "Melt-in-your-mouth richness meets vintage technique.",
    img: "https://images.unsplash.com/photo-1558030006-450675393462?q=80&w=1000&auto=format&fit=crop",
    ingredients: [
      { name: "A5 Kagoshima Wagyu", origin: 'Kagoshima, Japan', season: 'Prime Selection', grade: 'BMS 11-12', desc: 'Legendary beef prized for its intense snow-like marbling and unparalleled tenderness.', img: 'https://images.unsplash.com/photo-1603048588665-791ca8aea617?q=80&w=600&auto=format&fit=crop' },
      { name: "Bone Marrow Glaze", origin: 'Saveur Master Stock', season: '48-Hour Simmer', grade: 'House Heritage', desc: 'Roasted veal bones reduced for two days with shallots, red wine, and peppercorns.', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=600&auto=format&fit=crop' },
      { name: "Baby Roots", origin: 'Our Rooftop Garden', season: 'Autumn Harvest', grade: 'Organic Ultra-Fresh', desc: 'Pulled from our rooftop garden beds just hours before service. Sweet, earthy, and crisp.', img: 'https://images.unsplash.com/photo-1590165482129-1b8b27698780?q=80&w=600&auto=format&fit=crop' }
    ]
  },
  {
    id: "pan-sea-bass",
    name: "Pan-Seared Sea Bass",
    course: "Fish Course",
    price: "$46",
    pill: "Wild . Brittany Coast",
    tagline: "Crisp golden skin, pearlescent tender flakes.",
    img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=1000&auto=format&fit=crop",
    ingredients: [
      { name: "Wild Sea Bass", origin: 'Brittany, France', season: 'Autumn Tide', grade: 'Ikejime Harvest', desc: 'Humanely harvested and quick-chilled to preserve the pristine sweetness of the meat.', img: 'https://images.unsplash.com/photo-1534080564583-6be75777b70a?q=80&w=600&auto=format&fit=crop' },
      { name: "Saffron Threads", origin: 'La Mancha, Spain', season: 'Hand Picked', grade: 'Coupe Grade', desc: 'Vibrant crimson stigmas lending an intoxicating aroma and beautiful golden hue to the velouté.', img: 'https://images.unsplash.com/photo-1596797882870-8c33deacaccd?q=80&w=600&auto=format&fit=crop' }
    ]
  },
  {
    id: "wild-mushroom-tart",
    name: "Wild Mushroom Tart",
    course: "Appetizer",
    price: "$34",
    pill: "Foraged . Seasonal",
    tagline: "An ode to the autumn forest floor.",
    img: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?q=80&w=1000&auto=format&fit=crop",
    ingredients: [
      { name: "Wild Chanterelles", origin: 'Vosges Mountains', season: 'After Rain', grade: 'Golden Foraged', desc: 'Apricot-scented golden gems hidden beneath oak trees in the crisp highland woods.', img: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?q=80&w=600&auto=format&fit=crop' },
      { name: "Puff Pastry", origin: 'Saveur Bakery', season: 'Made Daily', grade: '720 Layers', desc: 'Folded by our master baker with AOC butter to achieve impossible lift and shatter.', img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=600&auto=format&fit=crop' }
    ]
  },
  {
    id: "lobster-bisque",
    name: "Lobster Bisque",
    course: "Soup Course",
    price: "$38",
    pill: "Classic . Flambéed",
    tagline: "Silky, Cognac-laced seafood perfection.",
    img: "https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=1000&auto=format&fit=crop",
    ingredients: [
      { name: "Blue Lobster", origin: 'Normandy Coast', season: 'Cold Water', grade: 'Premium Catch', desc: 'Striking cobalt blue lobsters prized by French purists for their remarkably sweet, tender meat.', img: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=600&auto=format&fit=crop' },
      { name: "XO Cognac", origin: 'Charente, France', season: 'Aged 15 Years', grade: 'Grande Champagne', desc: 'Ignited in the pan to caramelize the shell sugars and infuse a deeply luxurious oak warmth.', img: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=600&auto=format&fit=crop' }
    ]
  },
  {
    id: "chocolate-fondant",
    name: "Chocolate Fondant",
    course: "Dessert Course",
    price: "$28",
    pill: "Decadent . Grand Cru",
    tagline: "A warm molten core of dark Guanaja chocolate.",
    img: "https://images.unsplash.com/photo-1581006852262-e4307cf6283a?q=80&w=1000&auto=format&fit=crop",
    ingredients: [
      { name: "Valrhona Guanaja", origin: 'Tain-l’Hermitage', season: 'Single Origin', grade: '70% Dark Cocoa', desc: 'Exceptional bittersweet chocolate with extraordinary aromatic depth and elegant fruity acidity.', img: 'https://images.unsplash.com/photo-1548883354-7622d03aca27?q=80&w=600&auto=format&fit=crop' },
      { name: "Tahitian Vanilla", origin: 'Tahiti, French Polynesia', season: 'Sun Cured', grade: 'Plump Pods', desc: 'Highly floral, exotic vanilla beans scraped directly into our farm egg custard base.', img: 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?q=80&w=600&auto=format&fit=crop' }
    ]
  }
];

export const IngredientExplorer: React.FC = () => {
  const [activeDishIdx, setActiveDishIdx] = useState<number | null>(null);
  const [selectedIngredient, setSelectedIngredient] = useState<IngredientInfo | null>(null);
  const [isExploding, setIsExploding] = useState(false);

  const openDeconstruct = (idx: number) => {
    setIsExploding(true);
    setActiveDishIdx(idx);
    setSelectedIngredient(null);
  };

  const closeDeconstruct = () => {
    setIsExploding(false);
    setTimeout(() => {
      setActiveDishIdx(null);
      setSelectedIngredient(null);
    }, 400);
  };

  const navigateDish = (dir: number) => {
    if (activeDishIdx === null) return;
    const next = (activeDishIdx + dir + dishesDeconstructDb.length) % dishesDeconstructDb.length;
    setActiveDishIdx(next);
    setSelectedIngredient(null);
  };

  const activeDish = activeDishIdx !== null ? dishesDeconstructDb[activeDishIdx] : null;

  // Calculate radial ingredient orbital positions
  const getOrbitalStyle = (idx: number, total: number) => {
    const angle = (idx / total) * Math.PI * 2 + 0.2;
    const dist = 280 + (idx % 2) * 60; // stagger distance 280px / 340px
    const tx = Math.cos(angle) * dist;
    const ty = Math.sin(angle) * dist;
    return {
      transform: `translate(${tx}px, ${ty}px)`,
    };
  };

  return (
    <section id="section-explorer" className="min-h-screen py-28 px-6 sm:px-12 bg-espresso text-cream relative overflow-hidden flex flex-col justify-center">
      {/* Top Torn Paper Divider */}
      <div className="absolute top-0 left-0 right-0 h-9 bg-repeat-x z-20 pointer-events-none filter drop-shadow-md bg-[url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%201200%2036%27%20preserveAspectRatio%3D%27none%27%3E%3Cpath%20d%3D%27M0%2C0%20L0%2C36%20C100%2C20%20200%2C34%20300%2C12%2C400%2C32%20500%2C10%20600%2C35%20C700%2C15%20800%2C30%20900%2C10%20C1000%2C34%201100%2C15%201200%2C36%20L1200%2C0%20L0%2C0%20Z%27%20fill%3D%27%23F4ECD8%27%3E%3C%2Fpath%3E%3C%2Fsvg%3E')]" />

      {/* Intro Header */}
      <div className="text-center max-w-4xl mx-auto mb-16 relative z-10">
        <span className="font-sans text-xs uppercase tracking-[0.25em] text-gold font-bold block mb-3">
          Every Dish, Deconstructed
        </span>
        <h2 className="font-display text-5xl sm:text-7xl italic font-black mb-4 text-cream">
          Explore Our Dishes
        </h2>
        <p className="font-body text-base sm:text-lg text-borderCustom leading-relaxed">
          Click any masterpiece below to trigger a spectacular 3D ingredient explosion. Uncover our rigorous global sourcing and stories behind every single component.
        </p>
      </div>

      {/* 6 Dish Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-[1500px] mx-auto relative z-10">
        {dishesDeconstructDb.map((dish, idx) => (
          <div
            key={dish.id}
            onClick={() => openDeconstruct(idx)}
            className="group relative h-[440px] bg-[#2C1810] rounded-lg overflow-hidden border border-gold/20 hover:border-gold shadow-2xl hover:shadow-[0_25px_60px_rgba(0,0,0,0.9),_0_0_25px_rgba(201,150,63,0.3)] transition-all duration-500 cursor-pointer flex flex-col justify-between hover:-translate-y-2"
          >
            <div className="absolute inset-0 overflow-hidden">
              <Image
                src={dish.img}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover filter brightness-[0.8] group-hover:brightness-[0.95] group-hover:scale-110 transition-all duration-700"
                alt={dish.name}
              />
            </div>

            <div className="absolute inset-0 bg-gradient-to-t from-espresso/95 via-espresso/60 to-transparent pointer-events-none" />

            <div className="absolute bottom-0 inset-x-0 p-8 flex flex-col justify-end z-10">
              <span className="font-sans text-[10px] uppercase tracking-widest bg-gold text-espresso px-3 py-1 rounded-full self-start font-extrabold mb-3">
                {dish.pill}
              </span>
              <h3 className="font-display text-3xl font-black text-cream mb-2 leading-tight">
                {dish.name}
              </h3>
              
              <div className="flex justify-between items-center pt-3 border-t border-gold/20 mt-2">
                <span className="font-mono text-lg font-bold text-yellowHighlight">{dish.price}</span>
                <span className="font-sans text-xs uppercase tracking-widest text-gold flex items-center gap-2 font-bold group-hover:translate-x-1 transition-transform">
                  Deconstruct <Sparkles className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ======================================================================
           3D EXPLOSION STAGE OVERLAY
           ====================================================================== */}
      {activeDish !== null && (
        <div
          className={clsx(
            "fixed inset-0 z-[99999] bg-espresso flex flex-col justify-between p-8 sm:p-12 overflow-hidden transition-all duration-500",
            isExploding ? "opacity-100 scale-100 pointer-events-auto" : "opacity-0 scale-95 pointer-events-none"
          )}
        >
          {/* Ambient Dust Particles */}
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,_transparent_20%,_#1A0F05_100%)] z-0" />

          {/* Top Stage Bar */}
          <div className="relative z-20 flex justify-between items-center">
            <button
              onClick={closeDeconstruct}
              className="font-sans text-xs uppercase tracking-widest bg-gold/20 border border-gold text-cream px-6 py-3 rounded-full hover:bg-gold hover:text-espresso font-bold transition-colors flex items-center gap-2 backdrop-blur-md cursor-pointer"
            >
              <X className="w-4 h-4" /> Back to Culinary Grid
            </button>

            <div className="text-center hidden sm:block pointer-events-none">
              <h3 className="font-display text-4xl font-black text-cream tracking-tight mb-1">
                {activeDish.name}
              </h3>
              <p className="font-sans text-xs uppercase tracking-[0.2em] text-yellowHighlight">
                {activeDish.course} . {activeDish.price} . Deconstructed
              </p>
            </div>

            <div className="font-sans text-xs text-borderCustom flex items-center gap-2 bg-black/40 px-4 py-2.5 rounded-full border border-white/10">
              <Move className="w-3.5 h-3.5 text-gold" /> Hover & Click Components
            </div>
          </div>

          {/* Central 3D Orbit Space */}
          <div className="relative flex-grow flex items-center justify-center my-auto z-10">
            {/* Center Empty Plate */}
            <div className="absolute w-40 h-40 rounded-full bg-gradient-to-br from-cream via-parchment to-[#D4B896] border-4 border-gold shadow-[0_20px_70px_rgba(0,0,0,0.9),_inset_0_0_25px_rgba(0,0,0,0.3)] flex flex-col items-center justify-center text-center p-3 z-20 animate-pulse">
              <span className="font-display italic font-black text-xl text-ink">Plate Base</span>
              <span className="font-sans text-[9px] uppercase tracking-widest text-sepia mt-1 font-bold">Saveur Pure Art</span>
            </div>

            {/* Orbiting HTML Ingredient Nodes */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              {activeDish.ingredients.map((ing, idx) => {
                const style = getOrbitalStyle(idx, activeDish.ingredients.length);
                return (
                  <div
                    key={idx}
                    style={style}
                    className="absolute pointer-events-auto flex flex-col items-center group cursor-pointer z-30 transition-transform duration-300 hover:scale-125"
                    onClick={() => setSelectedIngredient(ing)}
                  >
                    <div className="w-24 h-24 rounded-full border-2 border-gold bg-charcoal overflow-hidden relative shadow-[0_15px_35px_rgba(0,0,0,0.8)] group-hover:border-yellowHighlight group-hover:shadow-[0_0_30px_#F5D78E]">
                      <Image src={ing.img} fill className="object-cover" alt={ing.name} />
                    </div>
                    
                    <span className="font-sans text-xs font-extrabold uppercase tracking-widest bg-espresso/90 border border-gold/40 text-cream px-3 py-1 rounded mt-2 shadow-lg group-hover:text-yellowHighlight group-hover:border-gold whitespace-nowrap">
                      {ing.name} <Info className="w-3 h-3 inline ml-1" />
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Stage Controls */}
          <div className="relative z-20 flex justify-between items-center">
            <button
              onClick={() => navigateDish(-1)}
              className="font-sans text-xs uppercase tracking-widest bg-charcoal/80 border border-gold/40 text-cream px-6 py-3 rounded hover:border-gold hover:text-gold transition-colors flex items-center gap-2 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" /> Previous Dish
            </button>

            <button
              onClick={() => navigateDish(1)}
              className="font-sans text-xs uppercase tracking-widest bg-charcoal/80 border border-gold/40 text-cream px-6 py-3 rounded hover:border-gold hover:text-gold transition-colors flex items-center gap-2 cursor-pointer"
            >
              Next Dish <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Ingredient Detail Modal Overlay */}
          {selectedIngredient && (
            <div className="absolute inset-0 bg-espresso/90 backdrop-blur-md z-50 flex items-center justify-center p-6 animate-in fade-in">
              <div className="bg-espresso border-2 border-gold max-w-xl w-full p-8 rounded-lg shadow-2xl relative">
                <button
                  onClick={() => setSelectedIngredient(null)}
                  className="absolute top-6 right-6 text-borderCustom hover:text-gold transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>

                <div className="flex items-start gap-4 mb-6 pb-6 border-b border-gold/20">
                  <span className="text-4xl text-gold">✦</span>
                  <div>
                    <h3 className="font-display font-black text-3xl text-cream mb-1">
                      {selectedIngredient.name}
                    </h3>
                    <p className="font-sans text-xs uppercase tracking-widest text-yellowHighlight font-bold">
                      📍 Sourced directly from: {selectedIngredient.origin}
                    </p>
                  </div>
                </div>

                <p className="font-script text-2xl text-yellowHighlight text-center italic mb-6">
                  &quot;Every ingredient matters. Old world soul meets new world technique.&quot;
                </p>

                <p className="font-body text-sm sm:text-base text-borderCustom leading-relaxed mb-8">
                  {selectedIngredient.desc}
                </p>

                <div className="grid grid-cols-3 gap-4 bg-charcoal/50 p-4 rounded border-l-4 border-gold font-mono text-xs mb-8 text-center">
                  <div>
                    <strong className="block text-cream font-sans uppercase tracking-wider mb-1">Origin</strong>
                    {selectedIngredient.origin.split(",")[0]}
                  </div>
                  <div>
                    <strong className="block text-cream font-sans uppercase tracking-wider mb-1">Season</strong>
                    {selectedIngredient.season}
                  </div>
                  <div>
                    <strong className="block text-cream font-sans uppercase tracking-wider mb-1">Grade</strong>
                    {selectedIngredient.grade}
                  </div>
                </div>

                <button
                  onClick={() => setSelectedIngredient(null)}
                  className="font-sans text-xs uppercase tracking-widest bg-gold hover:bg-yellowHighlight text-espresso font-bold py-4 w-full rounded transition-colors"
                >
                  Return to 3D Orbit
                </button>
              </div>
            </div>
          )}

        </div>
      )}
    </section>
  );
};
