"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Sparkles, ArrowUpRight, Flame } from "lucide-react";

interface DishNewsInfo {
  id: string;
  name: string;
  price: string;
  tagline: string;
  img: string;
  desc: string;
}

const dishesNewsData: Record<string, DishNewsInfo> = {
  "truffle-risotto": {
    id: "truffle-risotto",
    name: "Black Truffle Risotto",
    price: "$48",
    tagline: "Born in our winter kitchen, aged to perfection.",
    img: "https://images.unsplash.com/photo-1633964913295-ceb43826e7c9?q=80&w=1000&auto=format&fit=crop",
    desc: "Acquerello Arborio rice slowly simmered in rich house veal stock, finished with 24-month Parmigiano Reggiano, cultured butter, and shaved fresh Périgord black truffles.",
  },
  "wagyu-tenderloin": {
    id: "wagyu-tenderloin",
    name: "Wagyu Beef Tenderloin",
    price: "$85",
    tagline: "Melt-in-your-mouth richness meets vintage technique.",
    img: "https://images.unsplash.com/photo-1558030006-450675393462?q=80&w=1000&auto=format&fit=crop",
    desc: "A5 Grade Kagoshima Wagyu seared over binchotan charcoal, served with roasted marrow and a 48-hour bone marrow bordelaise reduction.",
  },
  "pan-sea-bass": {
    id: "pan-sea-bass",
    name: "Pan-Seared Sea Bass",
    price: "$46",
    tagline: "Crisp golden skin, pearlescent tender flakes.",
    img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=1000&auto=format&fit=crop",
    desc: "Line-caught wild sea bass with a delicate champagne and saffron emulsified velouté, sea beans, and trout roe pearls.",
  },
  "wild-mushroom-tart": {
    id: "wild-mushroom-tart",
    name: "Wild Mushroom Tart",
    price: "$34",
    tagline: "An ode to the autumn forest floor.",
    img: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?q=80&w=1000&auto=format&fit=crop",
    desc: "Flaky all-butter puff pastry filled with caramelized chanterelles and black trumpets over a whipped triple-crème brie mousse.",
  },
  "lobster-bisque": {
    id: "lobster-bisque",
    name: "Cognac Lobster Bisque",
    price: "$38",
    tagline: "Silky, Cognac-laced seafood perfection.",
    img: "https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=1000&auto=format&fit=crop",
    desc: "Blue lobster shells slowly roasted and flambéed with XO Cognac, strained into a remarkably velvety coral cream.",
  },
};

export const NewspaperSection: React.FC = () => {
  const [hoveredDish, setHoveredDish] = useState<DishNewsInfo | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

  const handleMouseEnter = (dishId: string, e: React.MouseEvent) => {
    const data = dishesNewsData[dishId] || dishesNewsData["truffle-risotto"];
    setHoveredDish(data);
    setTooltipPos({ x: e.pageX, y: e.pageY });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    setTooltipPos({ x: e.pageX, y: e.pageY });
  };

  const handleMouseLeave = () => {
    setHoveredDish(null);
  };

  const currentDateStr = new Date().toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <section id="section-newspaper" className="min-h-screen pt-28 pb-20 px-6 sm:px-12 max-w-[1600px] mx-auto relative bg-parchment text-ink">
      {/* Decorative Crease Fold Lines */}
      <div className="absolute top-[55%] left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-black/5 to-transparent pointer-events-none" />
      <div className="absolute top-0 left-1/2 w-[2px] h-full bg-gradient-to-b from-transparent via-black/5 to-transparent pointer-events-none" />

      {/* Newspaper Masthead */}
      <div className="border-t-2 border-b-4 border-ink py-4 mb-8 relative">
        <div className="font-mono text-xs flex flex-col sm:flex-row justify-between border-b border-ink pb-2 mb-4 font-semibold uppercase gap-1 text-center">
          <span>VOL. XXXVII . . . . . . . . . NO. 147</span>
          <span>THE WORLD&apos;S PREMIER DIGITAL DINING GAZETTE</span>
          <span>ESTABLISHED 1987</span>
        </div>

        <h1 className="font-display text-6xl sm:text-8xl md:text-[112px] font-black text-center text-ink uppercase tracking-tight leading-[0.9] mb-3">
          THE SAVEUR GAZETTE
        </h1>
        <p className="font-script text-2xl sm:text-3xl text-red-vintage text-center mb-4">
          &quot;Where Every Dish Has a Story — All The News That&apos;s Fit To Eat&quot;
        </p>

        <div className="font-sans text-xs sm:text-sm tracking-[0.25em] text-center uppercase border-t border-b border-ink py-2.5 font-bold bg-cream/50">
          FRIDAY EDITION — SEASONAL TASTING MENU — RESERVATIONS NOW OPEN FOR AUTUMN COLLECTION
        </div>

        {/* Right Stamp Edition Box */}
        <div className="hidden xl:block absolute top-14 right-0 border-2 border-ink p-3 text-center font-mono text-xs bg-parchment shadow-[4px_4px_0_#1C1208] rotate-2">
          TODAY&apos;S EDITION
          <strong className="block font-sans text-sm tracking-wide mt-1">{currentDateStr}</strong>
          PRICE: A SMILE
        </div>

        {/* Left Kitchen Weather Strip */}
        <div className="hidden xl:block absolute top-14 left-0 border border-dashed border-sepia p-3 font-mono text-xs max-w-[210px] bg-cream/80 -rotate-1">
          <strong className="text-red-vintage">TODAY&apos;S KITCHEN WEATHER:</strong><br />
          ☁️ Heavy Truffle Showers.<br />
          Expected Temp: 425°F in Kitchen.
        </div>
      </div>

      {/* 5-Column Newspaper Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16">
        
        {/* Columns 1-7: Main Headline Story */}
        <div className="lg:col-span-7 lg:border-r border-borderCustom lg:pr-10">
          <h2 className="font-display text-4xl sm:text-6xl font-black text-ink uppercase tracking-tight leading-[1.05] mb-4">
            CHEF ANNOUNCES AUTUMN TASTING MENU: &apos;OUR FINEST WORK YET&apos;
          </h2>
          <h3 className="font-body text-xl italic text-sepia mb-6 leading-relaxed">
            &quot;Seven-Course Journey Through Seasonal Flavors Opens This Friday — Reservations Required&quot;
          </h3>
          
          <div className="font-mono text-xs text-red-vintage font-bold border-b border-borderCustom pb-2 mb-6 inline-block uppercase tracking-wider">
            By Chef Marco Beaumont | Head Kitchen Correspondent
          </div>

          <div className="font-body text-sm sm:text-base text-ink leading-relaxed text-justify space-y-6 columns-1 sm:columns-2 gap-8">
            <p>
              <span className="font-display text-7xl font-black text-red-vintage float-left leading-[0.8] pr-3 pt-1">T</span>
              he pristine highland forests of Burgundy have delivered their absolutely finest wild black truffles this season, and Chef Marco Beaumont has answered with what international gastronomic critics are already calling the defining culinary collection of the decade. Opening this Friday to immense public anticipation, Saveur presents its entirely reimagined seasonal multi-course collection.
            </p>

            <p>
              &quot;When you are working with ingredients that carry this much terroir and old world soul, your ultimate duty as a craftsman is not to mask them, but to elevate their natural narrative,&quot; Chef Beaumont stated during our exclusive early-morning kitchen briefing. The centerpiece of this autumn release is our renowned line-caught sea bass, paired with an ethereal champagne velouté.
            </p>

            {/* In-Article Food Photo */}
            <div className="border border-borderCustom p-1.5 bg-cream my-6 shadow-md hover:scale-[1.01] transition-transform duration-300 break-inside-avoid">
              <div className="relative h-64 sm:h-72 w-full overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1633964913295-ceb43826e7c9?q=80&w=1000&auto=format&fit=crop"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover filter sepia-[0.35] contrast-[1.1] hover:sepia-0 transition-all duration-500"
                  alt="Black Truffle Risotto in Copper Pan"
                />
              </div>
              <p className="font-mono text-xs italic text-sepia text-center pt-2 border-t border-borderCustom mt-2">
                The acclaimed Black Truffle Risotto, photographed during plating trials earlier this week. (Photo: Staff)
              </p>
            </div>

            <p>
              Every single course on the new menu has been developed to evoke an unmistakable sense of place and emotion. Foraged wild chanterelles from the Vosges Mountains meet 720-layer artisanal puff pastry baked fresh hourly in our subterranean stone hearth. The kitchen brigade reports an extraordinary synergy between our old world culinary heritage and sharp modern craft.
            </p>

            <p>
              Due to extremely limited daily allocations of exceptional single-origin ingredients, nightly seatings in our main dining room will remain capped at exactly sixty guests. Regular patrons are strongly advised to secure their reservation table instantly.
            </p>
          </div>
        </div>

        {/* Columns 8-10: Sommelier Picks & Tonight's Specials Classified Box */}
        <div className="lg:col-span-3 lg:border-r border-borderCustom lg:pr-8 flex flex-col justify-between">
          <div>
            <h4 className="font-display text-2xl font-black text-ink uppercase leading-snug mb-2">
              SOMMELIER PICKS: WINE PAIRING GUIDE
            </h4>
            <div className="font-mono text-xs text-sepia font-semibold mb-4 pb-2 border-b border-borderCustom">
              By Antoine Laurent | Master Sommelier
            </div>
            
            <div className="font-body text-sm leading-relaxed text-justify space-y-4 mb-8">
              <p>
                As the air turns crisp and our culinary reductions deepen, we say farewell to light summer rosés and embrace the profound, structural beauty of aged Left Bank growths and rounded Burgundy white Crus.
              </p>
            </div>
          </div>

          {/* Tonight's Specials Styled as Vintage Classified Ad */}
          <div className="border-2 border-ink p-5 bg-cream font-mono shadow-[6px_6px_0_#2C2416] hover:-translate-y-1 transition-transform">
            <div className="font-sans font-bold text-center text-red-vintage tracking-[0.15em] border-b border-ink pb-2 mb-4 text-base">
              ★ TONIGHT&apos;S SPECIALS ★
            </div>

            <ul className="space-y-3 text-xs sm:text-sm">
              {[
                { name: "Duck Confit 36-Hr", price: "$42", id: "truffle-risotto" },
                { name: "Saffron Truffle Risotto", price: "$48", id: "truffle-risotto" },
                { name: "Wagyu A5 Tenderloin", price: "$85", id: "wagyu-tenderloin" },
                { name: "Wild Brittany Sea Bass", price: "$46", id: "pan-sea-bass" },
                { name: "Flambéed Blue Lobster", price: "$38", id: "lobster-bisque" },
              ].map((special, idx) => (
                <li
                  key={idx}
                  onMouseEnter={(e) => handleMouseEnter(special.id, e)}
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                  className="flex justify-between items-baseline cursor-pointer group hover:text-gold"
                >
                  <span className="font-bold">{special.name}</span>
                  <span className="flex-grow border-b border-dotted border-sepia mx-2" />
                  <span className="font-bold text-gold">{special.price}</span>
                </li>
              ))}
            </ul>

            <div className="font-sans text-xs text-center font-bold text-red-vintage mt-5 pt-3 border-t border-borderCustom">
              Ask your server for our warm chocolate fondant.
            </div>
            <div className="font-mono text-[10px] text-center italic text-sepia mt-2">
              (Hover over specials to inspect breaking news flashes)
            </div>
          </div>
        </div>

        {/* Columns 11-12: Sidebar Quick Bites & Reserve Ad */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          <div>
            <h4 className="font-sans text-xs font-bold uppercase tracking-[0.15em] border-b-2 border-ink pb-1.5 mb-5 text-red-vintage">
              QUICK BITES
            </h4>
            
            <div className="space-y-6">
              <div>
                <span className="font-sans text-[10px] uppercase font-bold tracking-widest text-gold block">Wine of the Week</span>
                <h5 className="font-display font-bold text-base text-ink my-1">2019 Meursault Cru</h5>
                <p className="font-body text-xs text-sepia leading-snug">Rich buttery apricot notes perfect with lobster bisque.</p>
              </div>

              <div className="border-t border-borderCustom pt-4">
                <span className="font-sans text-[10px] uppercase font-bold tracking-widest text-gold block">Chef&apos;s Secret</span>
                <h5 className="font-display font-bold text-base text-ink my-1">Vosges Mushroom Tart</h5>
                <p className="font-body text-xs text-sepia leading-snug">Chanterelles over triple-crème brie puff pastry.</p>
              </div>

              <div className="border-t border-borderCustom pt-4">
                <span className="font-sans text-[10px] uppercase font-bold tracking-widest text-red-vintage block">Table of the Night</span>
                <h5 className="font-display font-bold text-base text-ink my-1">The Stone Hearth</h5>
                <p className="font-body text-xs text-sepia leading-snug">Romantic corner table available for 7:30 PM seating.</p>
              </div>
            </div>
          </div>

          {/* Styled Newspaper Advertisement Box */}
          <div className="border-4 border-double border-ink p-5 text-center bg-gradient-to-br from-cream to-parchment shadow-md">
            <h5 className="font-display text-xl font-extrabold text-ink mb-2">RESERVE TABLE</h5>
            <p className="font-sans text-xs text-sepia mb-4">Tuesday – Sunday<br />6:00 PM – 11:00 PM</p>
            <a
              href="#section-reservation"
              className="inline-block font-sans text-xs uppercase tracking-widest bg-red-vintage hover:bg-ink text-cream py-3 px-6 font-bold transition-all duration-300 rounded"
            >
              Book Table →
            </a>
          </div>
        </div>

      </div>

      {/* Middle Fold Section Ornamental Divider */}
      <div className="flex items-center justify-center my-16 font-sans text-sm tracking-[0.3em] font-bold text-ink uppercase gap-4">
        <div className="flex-grow h-[2px] bg-ink" />
        <span className="flex items-center gap-2 px-4">
          <Sparkles className="w-4 h-4 text-gold" />
          SAVEUR . CONTINUED INVESTIGATION
          <Sparkles className="w-4 h-4 text-gold" />
        </span>
        <div className="flex-grow h-[2px] bg-ink" />
      </div>

      {/* Continued Stories Below Fold */}
      <div className="mb-20">
        <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-center text-ink uppercase tracking-wider mb-10">
          ENTREES: A DEEP CULINARY INVESTIGATION
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            { id: "wild-mushroom-tart", title: "Wild Mushroom Tart", price: "$34", desc: "Flaky all-butter puff pastry filled with caramelized Vosges chanterelles, black trumpets, and hen of the woods, over a whipped triple-crème brie and fresh thyme mousse." },
            { id: "lobster-bisque", title: "Flambéed Lobster Bisque", price: "$38", desc: "Blue lobster shells slowly roasted and flambéed with XO Cognac, strained into a remarkably velvety coral cream, served with tarragon-poached claw medallion." },
            { id: "truffle-risotto", title: "Black Truffle Risotto", price: "$48", desc: "Acquerello Arborio rice simmered in house veal stock, finished with 24-month Parmigiano Reggiano, cultured butter, and shaved fresh Périgord black truffles." },
          ].map((dish, idx) => (
            <div
              key={idx}
              onMouseEnter={(e) => handleMouseEnter(dish.id, e)}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="border-t-2 border-ink pt-4 cursor-pointer transition-all duration-300 hover:bg-cream hover:-translate-y-1 p-4 rounded group"
            >
              <div className="font-display text-xl font-bold flex justify-between items-baseline mb-2 text-ink group-hover:text-red-vintage">
                <span>{dish.title}</span>
                <span className="font-mono text-base text-gold font-bold">{dish.price}</span>
              </div>
              <p className="font-body text-sm text-sepia leading-relaxed">{dish.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Photo Essay Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 my-16 py-8 border-t border-b border-borderCustom">
        {[
          { img: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=600&auto=format&fit=crop", cap: "1. The 1987 Stone Fireplace Hearth." },
          { img: "https://images.unsplash.com/photo-1558030006-450675393462?q=80&w=600&auto=format&fit=crop", cap: "2. Kagoshima Wagyu Binchotan Seared." },
          { img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=600&auto=format&fit=crop", cap: "3. Wild Brittany Sea Bass Harvest." },
          { img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=600&auto=format&fit=crop", cap: "4. Valrhona Molten Chocolate Core." },
        ].map((item, idx) => (
          <div key={idx} className="border border-borderCustom p-1.5 bg-cream hover:-translate-y-2 transition-transform duration-300 shadow-sm">
            <div className="relative h-56 w-full overflow-hidden">
              <Image
                src={item.img}
                fill
                sizes="(max-width: 600px) 100vw, 25vw"
                className="object-cover filter sepia-[0.5] hover:sepia-0 transition-all duration-500 hover:scale-105"
                alt="Photo Essay"
              />
            </div>
            <p className="font-mono text-xs text-center py-2 text-ink font-semibold">{item.cap}</p>
          </div>
        ))}
      </div>

      {/* Classifieds Area: Notices, Obituaries & Letters */}
      <div className="border-t-4 border-double border-ink pt-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="border border-ink p-6 bg-cream text-center shadow-sm">
            <h5 className="font-sans text-xs font-bold uppercase tracking-widest border-b border-sepia pb-2 mb-3 text-red-vintage flex items-center justify-center gap-1">
              <Flame className="w-4 h-4 text-gold" /> PRIVATE DINING SALONS
            </h5>
            <p className="font-body text-xs sm:text-sm text-sepia leading-relaxed">
              Exquisite private dining rooms available for memorable executive assemblies and family soirées up to 40 guests.
            </p>
          </div>

          <div className="border border-ink p-6 bg-cream text-center shadow-sm">
            <h5 className="font-sans text-xs font-bold uppercase tracking-widest border-b border-sepia pb-2 mb-3 text-red-vintage flex items-center justify-center gap-1">
              <ArrowUpRight className="w-4 h-4 text-gold" /> MASTER WINE CELLAR
            </h5>
            <p className="font-body text-xs sm:text-sm text-sepia leading-relaxed">
              Guided subterranean explorations every Saturday at 6:00 PM. Inspect four thousand legendary European vintages.
            </p>
          </div>

          <div className="border border-ink p-6 bg-cream text-center shadow-sm">
            <h5 className="font-sans text-xs font-bold uppercase tracking-widest border-b border-sepia pb-2 mb-3 text-red-vintage flex items-center justify-center gap-1">
              <Sparkles className="w-4 h-4 text-gold" /> SATURDAY MASTERCLASSES
            </h5>
            <p className="font-body text-xs sm:text-sm text-sepia leading-relaxed">
              Join Chef Marco in our copper kitchen Saturdays from 10 AM to 1 PM. Learn exact emulsion sauces and perfect risotto.
            </p>
          </div>
        </div>

        {/* Obituaries & Letters */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 bg-black/5 p-8 border border-borderCustom rounded">
          <div className="lg:col-span-1 border-b lg:border-b-0 lg:border-r border-borderCustom pb-8 lg:pb-0 lg:pr-8">
            <h5 className="font-display italic text-2xl font-bold text-ink mb-4 pb-2 border-b border-borderCustom">
              IN MEMORIAM
            </h5>
            <p className="font-body text-xs sm:text-sm text-charcoal leading-relaxed">
              <strong>The Summer Menu (June – September 2025)</strong><br /><br />
              Beloved by all who had the extraordinary privilege of tasting her. She is survived by her successor, the Autumn Collection, who promises to carry on her spectacular legacy with equal warmth.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h5 className="font-display italic text-2xl font-bold text-ink mb-6 pb-2 border-b border-borderCustom">
              LETTERS TO THE EDITOR
            </h5>

            <div className="space-y-6">
              <blockquote className="font-body text-xs sm:text-sm italic text-ink pl-4 border-l-2 border-red-vintage leading-relaxed">
                &quot;Dear Editor, I visited Saveur last Tuesday evening and the 36-Hour Duck Confit single-handedly restored my absolute faith in modern gastronomy and humanity. Immaculate!&quot;
                <footer className="font-mono text-xs font-bold text-sepia mt-2 not-italic">— Margaret T., Regular Reader</footer>
              </blockquote>

              <blockquote className="font-body text-xs sm:text-sm italic text-ink pl-4 border-l-2 border-red-vintage leading-relaxed">
                &quot;To the Editor: If there is a more deeply comforting, aroma-rich dish on the entire European continent than the Black Truffle Risotto, I have not found it in forty years.&quot;
                <footer className="font-mono text-xs font-bold text-sepia mt-2 not-italic">— Lord Alistair C., Reviewer</footer>
              </blockquote>
            </div>
          </div>
        </div>

      </div>

      {/* Hover Breaking News Flash Tooltip */}
      {hoveredDish && (
        <div
          style={{ left: `${tooltipPos.x + 20}px`, top: `${tooltipPos.y + 20}px` }}
          className="absolute z-[9999] bg-espresso text-cream p-4 border border-gold rounded shadow-2xl w-72 pointer-events-none transition-all duration-150 animate-in fade-in zoom-in-95"
        >
          <div className="font-sans text-[10px] font-bold text-yellowHighlight uppercase tracking-wider mb-2 flex justify-between">
            <span>⚡ BREAKING TASTING NEWS</span>
            <span>{hoveredDish.price}</span>
          </div>
          <div className="relative h-36 w-full mb-3 rounded overflow-hidden">
            <Image src={hoveredDish.img} fill className="object-cover" alt={hoveredDish.name} />
          </div>
          <h6 className="font-display font-bold text-lg text-cream mb-1">{hoveredDish.name}</h6>
          <p className="font-body text-xs text-borderCustom italic leading-snug">&quot;{hoveredDish.tagline}&quot;</p>
        </div>
      )}
    </section>
  );
};
