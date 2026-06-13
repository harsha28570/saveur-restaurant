"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Sparkles, Lock, Unlock, Award, Heart } from "lucide-react";
import clsx from "clsx";

interface MilestoneProps {
  year: string;
  title: string;
  desc: string;
  quote?: string;
  align: "left" | "right";
  children?: React.ReactNode;
}

const TimelineMilestone: React.FC<MilestoneProps> = ({ year, title, desc, quote, align, children }) => {
  return (
    <div className={clsx("flex flex-col md:flex-row items-center justify-between gap-10 my-32 relative z-10 group", align === "right" && "md:flex-row-reverse")}>
      {/* Central Spine Node */}
      <div className="absolute left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-espresso border-4 border-gold group-hover:border-yellowHighlight group-hover:bg-yellowHighlight group-hover:scale-125 transition-all duration-300 shadow-[0_0_15px_rgba(201,150,63,0.6)] hidden md:block z-30" />

      {/* Content Text */}
      <div className={clsx("w-full md:w-[44%] space-y-4", align === "left" ? "md:text-right" : "md:text-left")}>
        <div className="font-display text-7xl sm:text-8xl font-black text-gold drop-shadow-md leading-none">
          {year}
        </div>
        <h3 className="font-display text-3xl sm:text-4xl font-black text-cream tracking-tight">
          {title}
        </h3>
        <p className="font-body text-sm sm:text-base text-borderCustom leading-relaxed">
          {desc}
        </p>
        {quote && (
          <div className="font-script text-2xl text-yellowHighlight bg-gold/10 px-6 py-3 rounded inline-block border border-gold/20">
            {quote}
          </div>
        )}
      </div>

      {/* Visual / Child Media */}
      <div className="w-full md:w-[44%] flex justify-center">
        {children}
      </div>
    </div>
  );
};

export const RecipeTimeline: React.FC = () => {
  const [recipeUnlocked, setRecipeUnlocked] = useState(false);
  const [sliderPosBA, setSliderPosBA] = useState(50); // percentage
  const [isDraggingBA, setIsDraggingBA] = useState(false);

  const handleMouseMoveBA = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDraggingBA) return;
    const rect = e.currentTarget.getBoundingClientRect();
    let pos = e.clientX - rect.left;
    pos = Math.max(0, Math.min(pos, rect.width));
    setSliderPosBA((pos / rect.width) * 100);
  };

  const handleTouchMoveBA = (e: React.TouchEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    let pos = e.touches[0].clientX - rect.left;
    pos = Math.max(0, Math.min(pos, rect.width));
    setSliderPosBA((pos / rect.width) * 100);
  };

  return (
    <section id="section-timeline" className="min-h-screen py-32 px-6 sm:px-12 bg-espresso text-cream relative overflow-hidden">
      
      {/* Background Deep Parallax Floating Images */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-10 filter blur-sm">
        <div className="absolute top-[12%] left-[-5%] w-[600px] h-[600px] rounded-full overflow-hidden filter sepia">
          <Image src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop" fill className="object-cover" alt="BG 1" />
        </div>
        <div className="absolute top-[48%] right-[-5%] w-[700px] h-[700px] rounded-full overflow-hidden filter sepia">
          <Image src="https://images.unsplash.com/photo-1558030006-450675393462?q=80&w=800&auto=format&fit=crop" fill className="object-cover" alt="BG 2" />
        </div>
      </div>

      {/* Intro Header */}
      <div className="text-center max-w-4xl mx-auto mb-32 relative z-10">
        <span className="font-script text-3xl sm:text-4xl text-yellowHighlight block mb-2">
          The Saveur Living Documentary
        </span>
        <h2 className="font-display text-5xl sm:text-7xl italic font-black mb-6 text-cream leading-tight">
          Thirty-Seven Years of Extraordinary Food
        </h2>
        <p className="font-body text-base sm:text-lg text-borderCustom leading-relaxed">
          From a humble twelve-table bistrot with a borrowed copper range to an internationally revered culinary institution. Walk through our defining historical eras.
        </p>
      </div>

      {/* Timeline Master Container */}
      <div className="max-w-[1400px] mx-auto relative z-10">
        
        {/* Continuous Center Gold Line Spine */}
        <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[2px] bg-gradient-to-b from-gold/20 via-gold to-gold/20 shadow-[0_0_15px_#C9963F] hidden md:block" />

        {/* ====================================================================
             MILESTONE 1: 1987 — THE BEGINNING
             ==================================================================== */}
        <TimelineMilestone
          year="1987"
          title="A Borrowed Kitchen and a Dream"
          desc="Founder Maurice Beaumont opened Saveur with exactly twelve wooden tables, a secondhand gas range, and an unshakeable philosophy: that every single ingredient deserves profound respect. On opening night, we served thirty covers. Today, we welcome thirty thousand gastronomic pilgrims per year."
          quote="&quot;Cook like someone's grandmother is watching.&quot; — Maurice"
          align="left"
        >
          <div className="bg-white p-4 pb-10 shadow-[0_20px_60px_rgba(0,0,0,0.8)] -rotate-3 hover:rotate-0 transition-transform duration-300 max-w-md w-full text-ink font-mono text-xs text-center">
            <div className="relative h-72 w-full mb-3 overflow-hidden filter sepia-[0.35]">
              <Image src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800&auto=format&fit=crop" fill className="object-cover" alt="1987 Bistrot" />
            </div>
            <span>The original Grand Avenue bistrot, October 1987.</span>
          </div>
        </TimelineMilestone>

        {/* ====================================================================
             MILESTONE 2: 1992 — FIRST MICHELIN STAR
             ==================================================================== */}
        <TimelineMilestone
          year="1992"
          title="The Star That Changed Everything"
          desc="On a cool foggy Tuesday morning, our kitchen telephone rang. The Master Michelin Guide had officially awarded Saveur its first coveted star. Rather than expanding our tables or raising prices, Chef Maurice invested entirely in establishing direct partnerships with French wild truffle foragers and line fishermen."
          align="right"
        >
          <div className="bg-gradient-to-br from-[#2C1810] to-espresso border-2 border-gold p-8 rounded-lg shadow-2xl text-center max-w-md w-full relative overflow-hidden flex flex-col justify-center items-center py-12">
            <Award className="w-20 h-20 text-yellowHighlight mb-4 animate-pulse" />
            <span className="font-sans text-xs uppercase tracking-[0.25em] text-gold font-bold mb-1">Guide Michelin Est. 1992</span>
            <h4 className="font-display font-black text-2xl text-cream">Officially Starred</h4>
            <p className="font-body text-xs text-borderCustom mt-2 italic">&quot;A magnificent triumph of pure modern European craft.&quot;</p>
          </div>
        </TimelineMilestone>

        {/* Horizontal Seasonal Menu Strip: Spring 2025 */}
        <div className="w-screen relative left-1/2 -translate-x-1/2 bg-[#233120] text-[#E4F1E1] border-y-2 border-[#5A7A53] py-16 my-32 px-6 sm:px-12 shadow-2xl overflow-hidden">
          <div className="max-w-[1500px] mx-auto">
            <div className="flex flex-col sm:flex-row items-center justify-between mb-8 gap-4 border-b border-[#5A7A53]/40 pb-6">
              <h4 className="font-display font-black text-2xl sm:text-3xl tracking-wide uppercase flex items-center gap-3">
                <Sparkles className="w-6 h-6 text-[#A3C99E]" /> SPRING COLLECTION . ARCHIVE
              </h4>
              <span className="font-sans text-xs uppercase tracking-[0.2em] bg-[#5A7A53] text-white px-4 py-1.5 rounded-full font-bold">
                March – May Harvest
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { name: "Asparagus Mimosa", sub: "Wild Garlic Emulsion", img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=200&auto=format&fit=crop" },
                { name: "Morel Mushroom Crêpe", sub: "Aged Comté Glaze", img: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?q=80&w=200&auto=format&fit=crop" },
                { name: "Roast Spring Lamb", sub: "Rosemary Jus", img: "https://images.unsplash.com/photo-1558030006-450675393462?q=80&w=200&auto=format&fit=crop" },
                { name: "Wild Strawberry Soufflé", sub: "Elderflower Gelato", img: "https://images.unsplash.com/photo-1581006852262-e4307cf6283a?q=80&w=200&auto=format&fit=crop" },
              ].map((dish, idx) => (
                <div key={idx} className="flex items-center gap-4 bg-black/20 p-4 rounded border border-white/5 hover:border-white/20 transition-all">
                  <Image src={dish.img} width={60} height={60} className="rounded-full object-cover w-14 h-14 border border-[#5A7A53]" alt={dish.name} />
                  <div>
                    <h6 className="font-display font-bold text-base leading-snug">{dish.name}</h6>
                    <p className="font-sans text-xs text-[#A3C99E]">{dish.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ====================================================================
             MILESTONE 3: 1998 — THE SIGNATURE DISH BORN (Interactive Recipe)
             ==================================================================== */}
        <TimelineMilestone
          year="1998"
          title="Black Truffle Risotto: Born in Winter"
          desc="What began as an unscripted late-night staff meal during a severe Parisian blizzard instantly became our most ordered masterpiece of the century. Simmered with 7-year aged Acquerello grains and house veal stock."
          align="left"
        >
          {/* Interactive Master Excerpt Recipe Box */}
          <div
            onClick={() => setRecipeUnlocked(!recipeUnlocked)}
            className="bg-gradient-to-br from-cream to-parchment border-2 border-dashed border-sepia p-8 rounded-lg shadow-2xl text-ink max-w-lg w-full cursor-pointer hover:-translate-y-1 transition-all duration-300"
          >
            <div className="flex justify-between items-center border-b-2 border-ink pb-3 mb-4">
              <h4 className="font-display font-black text-xl text-ink flex items-center gap-2">
                {recipeUnlocked ? <Unlock className="w-5 h-5 text-red-vintage" /> : <Lock className="w-5 h-5 text-gold" />}
                1998 Master Recipe Diary
              </h4>
              <span className="font-sans text-[10px] uppercase tracking-widest bg-red-vintage text-cream px-3 py-1 rounded-full font-bold">
                {recipeUnlocked ? "Unlocked Steps" : "Click to Unveil"}
              </span>
            </div>

            <p className="font-body text-xs sm:text-sm text-sepia mb-4">
              {recipeUnlocked
                ? "★ Excerpt from Chef Maurice's original handwritten preparation ledger for our truffle risotto equilibrium:"
                : "Unlock Founder Maurice's exact handwritten preparation steps and golden kitchen equilibrium hint."}
            </p>

            {recipeUnlocked ? (
              <ul className="space-y-3 font-body text-xs sm:text-sm text-ink bg-white/60 p-5 rounded border border-borderCustom mb-4">
                <li><strong>Step 1:</strong> Toast Acquerello Arborio grains in dry copper pan until warm to the touch.</li>
                <li><strong>Step 2:</strong> Sweat finely minced local shallots in Isigny Normandy butter without coloring.</li>
                <li><strong>Step 3:</strong> Flambé with Left Bank dry Chardonnay; reduce until completely absorbed.</li>
                <li><strong>Step 4:</strong> Incorporate house veal stock ladles exactly one by one over 22 minutes.</li>
              </ul>
            ) : (
              <div className="bg-black/5 p-8 rounded border border-borderCustom text-center font-mono text-xs text-sepia my-6">
                [ 🔒 SECRETS OF THE MASTER SAUCE LOCKED — CLICK BOX TO REVEAL ]
              </div>
            )}

            <div className="font-sans text-xs font-bold text-red-vintage text-center">
              {recipeUnlocked ? "★ Golden Secret: Never add cold stock to warm grains! (Click to lock)" : "Click anywhere on this ledger to authenticate & unlock →"}
            </div>
          </div>
        </TimelineMilestone>

        {/* ====================================================================
             MILESTONE 4: 2004 — ARCHITECTURAL METAMORPHOSIS (Before/After Slider)
             ==================================================================== */}
        <TimelineMilestone
          year="2004"
          title="Architectural Metamorphosis"
          desc="After seventeen years of rigorous daily service, Saveur closed for six weeks to undergo an exquisite architectural rebirth. Designed by renowned European architects, we introduced our spectacular open Chef's Counter and climate-controlled four-thousand bottle glass wine vault while preserving our foundational 1987 stone fireplace."
          align="right"
        >
          <div className="flex flex-col items-center max-w-lg w-full">
            {/* Before / After Interactive Slider */}
            <div
              onMouseDown={() => setIsDraggingBA(true)}
              onMouseUp={() => setIsDraggingBA(false)}
              onMouseLeave={() => setIsDraggingBA(false)}
              onMouseMove={handleMouseMoveBA}
              onTouchStart={() => setIsDraggingBA(true)}
              onTouchEnd={() => setIsDraggingBA(false)}
              onTouchMove={handleTouchMoveBA}
              className="relative w-full h-80 sm:h-96 rounded-lg overflow-hidden border-2 border-gold shadow-2xl select-none cursor-ew-resize"
            >
              {/* Before 1987 Image */}
              <Image src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800&auto=format&fit=crop" fill className="object-cover filter sepia-[0.6] brightness-90" alt="1987 Before" />
              <span className="absolute bottom-4 right-4 bg-black/80 backdrop-blur-md text-white font-sans text-[10px] uppercase tracking-widest px-3 py-1 rounded-full z-10 font-bold">
                1987 Original Bistrot
              </span>

              {/* After 2004 Overlay Space */}
              <div
                style={{ width: `${sliderPosBA}%` }}
                className="absolute inset-y-0 left-0 overflow-hidden z-20 shadow-[right_0_15px_rgba(0,0,0,0.8)]"
              >
                <div className="absolute inset-y-0 left-0 w-[512px] h-full sm:w-[512px]">
                  <Image src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop" fill className="object-cover max-w-none w-[512px] sm:w-[512px]" alt="2004 After" />
                </div>
                <span className="absolute bottom-4 left-4 bg-gold text-espresso font-sans text-[10px] uppercase tracking-widest px-3 py-1 rounded-full z-30 font-extrabold whitespace-nowrap">
                  2004 Reimagined Salon
                </span>
              </div>

              {/* Central Divider Handle */}
              <div
                style={{ left: `${sliderPosBA}%` }}
                className="absolute inset-y-0 w-1 bg-yellowHighlight -translate-x-1/2 flex items-center justify-center z-30 shadow-[0_0_10px_#F5D78E]"
              >
                <div className="w-8 h-8 rounded-full bg-yellowHighlight text-espresso flex items-center justify-center font-bold text-xs shadow-lg">
                  ◀▶
                </div>
              </div>
            </div>

            <span className="font-sans text-xs uppercase tracking-[0.15em] text-yellowHighlight mt-3 font-semibold">
              ✦ Drag central gold handle left & right to inspect renovation ✦
            </span>
          </div>
        </TimelineMilestone>

        {/* ====================================================================
             MILESTONE 5: 2009 — SECOND GENERATION
             ==================================================================== */}
        <TimelineMilestone
          year="2009"
          title="The Son Joins The Line"
          desc="Following six years of classical apprenticeship at 3-Star Michelin establishments across Modena, Tokyo, and San Sebastián, Chef Marco Beaumont returned to his father's kitchen as Chef de Cuisine. Marco infused sharp new world precision and experimental fermentation while honoring the absolute sanctity of his father's master sauces."
          align="left"
        >
          <div className="bg-white p-4 pb-10 shadow-[0_20px_60px_rgba(0,0,0,0.8)] rotate-2 hover:rotate-0 transition-transform duration-300 max-w-md w-full text-ink font-mono text-xs text-center">
            <div className="relative h-72 w-full mb-3 overflow-hidden">
              <Image src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=800&auto=format&fit=crop" fill className="object-cover" alt="Father Son" />
            </div>
            <span>Chef Marco Beaumont inspecting evening stocks, 2009.</span>
          </div>
        </TimelineMilestone>

        {/* Horizontal Seasonal Menu Strip: Autumn 2025 [CURRENT] */}
        <div className="w-screen relative left-1/2 -translate-x-1/2 bg-[#4A1A10] text-[#FCEBE8] border-y-2 border-[#853323] py-16 my-32 px-6 sm:px-12 shadow-2xl overflow-hidden">
          <div className="max-w-[1500px] mx-auto">
            <div className="flex flex-col sm:flex-row items-center justify-between mb-8 gap-4 border-b border-[#853323]/60 pb-6">
              <h4 className="font-display font-black text-2xl sm:text-3xl tracking-wide uppercase flex items-center gap-3 text-cream">
                <Sparkles className="w-6 h-6 text-yellowHighlight" /> AUTUMN COLLECTION 2025 . THE LIVING PRESENT
              </h4>
              <span className="font-sans text-xs uppercase tracking-[0.2em] bg-yellowHighlight text-espresso px-5 py-2 rounded-full font-extrabold">
                CURRENT SEASON . SERVING TONIGHT
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { name: "Black Truffle Risotto", sub: "Périgord Extra Grade", img: "https://images.unsplash.com/photo-1633964913295-ceb43826e7c9?q=80&w=200&auto=format&fit=crop" },
                { name: "A5 Kagoshima Wagyu", sub: "48-Hour Bordelaise reduction", img: "https://images.unsplash.com/photo-1558030006-450675393462?q=80&w=200&auto=format&fit=crop" },
                { name: "Line-Caught Sea Bass", sub: "Saffron Champagne Velouté", img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=200&auto=format&fit=crop" },
                { name: "Wild Mushroom Tart", sub: "Chanterelle Mousse", img: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?q=80&w=200&auto=format&fit=crop" },
              ].map((dish, idx) => (
                <div key={idx} className="flex items-center gap-4 bg-black/30 p-4 rounded border border-white/10 hover:border-gold transition-all group">
                  <Image src={dish.img} width={60} height={60} className="rounded-full object-cover w-14 h-14 border border-gold group-hover:scale-110 transition-transform" alt={dish.name} />
                  <div>
                    <h6 className="font-display font-bold text-base leading-snug group-hover:text-yellowHighlight transition-colors">{dish.name}</h6>
                    <p className="font-sans text-xs text-borderCustom">{dish.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ====================================================================
             MILESTONE 6: 2015 — THE ROOFTOP BOTANICAL GARDEN
             ==================================================================== */}
        <TimelineMilestone
          year="2015"
          title="The Sub-Alpine Rooftop Farm"
          desc="We completed the installation of our four-thousand square foot sub-alpine rooftop botanical farm. Today, 100% of the micro-greens, fresh thyme, lemon verbena, and heirloom root vegetables served in our dining room are harvested directly above our guests' heads just thirty minutes prior to plating."
          align="right"
        >
          <div className="bg-white p-4 pb-10 shadow-[0_20px_60px_rgba(0,0,0,0.8)] rotate-3 hover:rotate-0 transition-transform duration-300 max-w-md w-full text-ink font-mono text-xs text-center">
            <div className="relative h-72 w-full mb-3 overflow-hidden">
              <Image src="https://images.unsplash.com/photo-1590165482129-1b8b27698780?q=80&w=800&auto=format&fit=crop" fill className="object-cover" alt="Rooftop Farm" />
            </div>
            <span>Our rooftop organic herb beds, July 2015.</span>
          </div>
        </TimelineMilestone>

        {/* ====================================================================
             MILESTONE 7: 2020 — THE YEAR WE SURVIVED (Community Solidarity)
             ==================================================================== */}
        <TimelineMilestone
          year="2020"
          title="Humanity & The Solidarity Bread"
          desc="When global events locked our dining room doors, our mission gained absolute clarity. We completely repurposed our copper ranges and master bakery to produce three thousand artisan warm meals and sourdough loaves every single week. We fed courageous Parisian first responders, nursing brigades, and local community shelters completely free of charge for six continuous months."
          quote="&quot;Restaurants are not about plates; they are about human solidarity.&quot;"
          align="left"
        >
          <div className="bg-[#2C1810] border-2 border-red-vintage p-8 rounded-lg shadow-2xl text-center max-w-md w-full relative overflow-hidden flex flex-col justify-center items-center py-12">
            <Heart className="w-16 h-16 text-red-500 mb-4 fill-current animate-bounce" />
            <h4 className="font-display font-black text-2xl text-cream">3,000 Weekly Warm Meals</h4>
            <p className="font-body text-xs text-borderCustom mt-3 leading-relaxed">
              Produced and dispatched completely free to first responders and community shelters.
            </p>
          </div>
        </TimelineMilestone>

        {/* Horizontal Seasonal Menu Strip: Winter 2025 [COMING SOON] */}
        <div className="w-screen relative left-1/2 -translate-x-1/2 bg-[#121E2B] text-[#E1EEFC] border-y-2 border-[#2B4663] py-16 my-32 px-6 sm:px-12 shadow-2xl overflow-hidden">
          <div className="max-w-[1500px] mx-auto">
            <div className="flex flex-col sm:flex-row items-center justify-between mb-8 gap-4 border-b border-[#2B4663]/60 pb-6">
              <h4 className="font-display font-black text-2xl sm:text-3xl tracking-wide uppercase flex items-center gap-3">
                <Sparkles className="w-6 h-6 text-[#8CAFD6]" /> WINTER COLLECTION 2025 . SNEAK PREVIEW
              </h4>
              <span className="font-sans text-xs uppercase tracking-[0.2em] bg-white/20 text-white px-5 py-2 rounded-full font-bold">
                Coming December . Pre-Bookings Open
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 opacity-70 hover:opacity-100 transition-opacity">
              {[
                { name: "Venison Master Medallion", sub: "Juniper Berry Emulsion", img: "https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=200&auto=format&fit=crop" },
                { name: "Smoked Caviar Potato Tart", sub: "Crème Fraîche Pearls", img: "https://images.unsplash.com/photo-1633964913295-ceb43826e7c9?q=80&w=200&auto=format&fit=crop" },
                { name: "Chestnut Mont Blanc", sub: "Aged Armagnac Gelato", img: "https://images.unsplash.com/photo-1581006852262-e4307cf6283a?q=80&w=200&auto=format&fit=crop" },
              ].map((dish, idx) => (
                <div key={idx} className="flex items-center gap-4 bg-white/5 p-4 rounded border border-white/10 hover:border-white/30 transition-all">
                  <Image src={dish.img} width={60} height={60} className="rounded-full object-cover w-14 h-14 border border-[#8CAFD6]" alt={dish.name} />
                  <div>
                    <h6 className="font-display font-bold text-base leading-snug">{dish.name}</h6>
                    <p className="font-sans text-xs text-[#8CAFD6]">{dish.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Milestone 8: 2026 Today CTA */}
        <div className="text-center my-32 max-w-3xl mx-auto space-y-6 bg-gradient-to-t from-black/40 via-transparent to-transparent p-12 rounded-2xl border border-gold/30">
          <span className="font-display text-2xl font-black text-gold">✦ 2026 TODAY ✦</span>
          <h3 className="font-display font-black text-5xl sm:text-6xl text-cream">
            And The Narrative Continues...
          </h3>
          <p className="font-body text-base sm:text-lg text-borderCustom leading-relaxed">
            We stand at the absolute zenith of our craft. Every morning our kitchen fires ignite, our master stocks bubble, and our cellar breathes. The next legendary chapter of Saveur is not written by us — it is written by you sitting at our tables.
          </p>

          <a
            href="#section-reservation"
            className="inline-flex font-sans text-xs uppercase tracking-widest bg-gold hover:bg-yellowHighlight text-espresso px-10 py-5 font-extrabold transition-all duration-300 rounded shadow-2xl hover:scale-105 gap-2 items-center"
          >
            Be Part of Our Next Chapter → Secure Your Dedicated Table
          </a>
        </div>

      </div>

    </section>
  );
};
