"use client";

import React, { useState } from "react";
import Image from "next/image";
import { X, CheckCircle2, Flame, Calendar, Mail, Compass } from "lucide-react";
import confetti from "canvas-confetti";
import clsx from "clsx";

interface TableGameInfo {
  id: string;
  code: string;
  name: string;
  seats: string;
  tags: string[];
  desc: string;
  povImg: string;
  status: "available" | "limited" | "reserved";
  duration: string;
  courses: string;
  bestFor: string;
  posX: number;
  posY: number;
}

const tablesGameDb: Record<string, TableGameInfo> = {
  "table-window": {
    id: "table-window",
    code: "T1",
    name: "The Window Table",
    seats: "2 Guests",
    tags: ["Romantic", "Street View", "Natural Light"],
    desc: "Arguably our most requested table for luncheons and early evening dining. Positioned directly by our classic arched window, offering beautiful natural light and a charming view of Parisian life strolling by on Grand Avenue.",
    povImg: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop",
    status: "available",
    duration: "2.0 Hours",
    courses: "4 or 7 Course Tasting",
    bestFor: "Anniversaries & Intimate Conversations",
    posX: 68,
    posY: 20,
  },
  "table-corner-booth": {
    id: "table-corner-booth",
    code: "T2 BOOTH",
    name: "The Corner Booth",
    seats: "4 Guests",
    tags: ["Private", "Cozy", "Plush Leather"],
    desc: "Tucked deep into the western corner of our dining room. Features deep sepia leather banquettes and acoustic privacy that makes it the premier choice for double dates, high-level discussions, and memorable family milestones.",
    povImg: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=1200&auto=format&fit=crop",
    status: "available",
    duration: "2.5 Hours",
    courses: "All Menus Available",
    bestFor: "Celebrations & Discreet Business",
    posX: 18,
    posY: 22,
  },
  "table-fireplace": {
    id: "table-fireplace",
    code: "T3",
    name: "The Fireplace Hearth",
    seats: "2 Guests",
    tags: ["Most Romantic", "Warm Glow", "Iconic . Est 1987"],
    desc: "Arguably our most intimate table. Positioned exactly two feet from our original stone hearth, installed by Founder Maurice in 1987. The dancing amber light, soft crackle, and candlelight make this the table where marriage proposals happen (we have celebrated 47 so far).",
    povImg: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop",
    status: "available",
    duration: "3.0 Hours",
    courses: "7 or 12 Course Journey",
    bestFor: "Marriage Proposals & Ultimate Date Nights",
    posX: 82,
    posY: 52,
  },
  "table-garden": {
    id: "table-garden",
    code: "T4 GARDEN",
    name: "The Garden View Table",
    seats: "6 Guests",
    tags: ["Botanical", "Glass Wall", "Tranquil"],
    desc: "Overlooking our lush internal botanical courtyard. Flanked by illuminated jasmine vines and miniature olive trees. An extraordinarily uplifting setting for dinner parties who appreciate the harmony of nature and craft.",
    povImg: "https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?q=80&w=1200&auto=format&fit=crop",
    status: "available",
    duration: "2.5 Hours",
    courses: "Seasonal Tasting",
    bestFor: "Elegant Groups & Birthday Soirées",
    posX: 25,
    posY: 72,
  },
  "table-chef-counter": {
    id: "table-chef-counter",
    code: "T5 FRONT",
    name: "The Chef's Counter",
    seats: "4 Guests",
    tags: ["Front Row", "Culinary Theater", "Interactive"],
    desc: "For true gastronomes. Sit exactly across from our gleaming copper plating station. Watch Chef Marco Beaumont and his brigade execute tweezers-precise plating, flames, and delicate sauces. Includes direct conversation and unscripted bonus bites.",
    povImg: "https://images.unsplash.com/photo-1578474846511-04ba529f0b88?q=80&w=1200&auto=format&fit=crop",
    status: "limited",
    duration: "3.0 Hours",
    courses: "12 Course Unscripted Omakase",
    bestFor: "Diehard Foodies & Solo Connoisseurs",
    posX: 15,
    posY: 45,
  },
  "table-center-stage": {
    id: "table-center-stage",
    code: "T6 MAIN",
    name: "The Center Stage Table",
    seats: "8 Guests",
    tags: ["Grand", "Magnificent", "Main Table"],
    desc: "Positioned proudly under our vintage 1987 crystal chandelier. A spectacular, round aged mahogany table designed to create flawless sightlines for every single guest. You are the beating heart of the restaurant.",
    povImg: "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?q=80&w=1200&auto=format&fit=crop",
    status: "reserved",
    duration: "3.0 Hours",
    courses: "Grand Feast",
    bestFor: "VIP Gatherings & Galas",
    posX: 50,
    posY: 52,
  },
  "table-alcove": {
    id: "table-alcove",
    code: "T7",
    name: "The Intimate Alcove",
    seats: "2 Guests",
    tags: ["Velvet Curtains", "Recessed", "Ultra Private"],
    desc: "A hidden jewel. Recessed into an architectural stone alcove with drawn velvet portières. Perfect for those who wish to dine completely undisturbed from the outside world.",
    povImg: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=1200&auto=format&fit=crop",
    status: "available",
    duration: "2.5 Hours",
    courses: "7 Course Tasting",
    bestFor: "Secret Escapes & Lovers",
    posX: 72,
    posY: 78,
  },
  "table-wine-room": {
    id: "table-wine-room",
    code: "T8 WINE",
    name: "The Private Wine Vault",
    seats: "10 Guests",
    tags: ["Private Dining", "Surrounded by Grand Crus", "Sommelier Dedicated"],
    desc: "Step inside our climate-controlled master cellar. Dine surrounded by four thousand bottles of rare European vintages. Includes a private sommelier dedicated exclusively to your table for the entire evening.",
    povImg: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?q=80&w=1200&auto=format&fit=crop",
    status: "limited",
    duration: "3.5 Hours",
    courses: "Cellar Master Pairing Menu",
    bestFor: "Executive Board Dinners & Rehearsals",
    posX: 85,
    posY: 85,
  },
};

export const ReservationSection: React.FC = () => {
  const [activeTableModal, setActiveTableModal] = useState<TableGameInfo | null>(null);
  const [selectedDate, setSelectedDate] = useState("Saturday, March 22, 2026");
  const [selectedTime, setSelectedTime] = useState("7:30 PM");
  const [specialNotes, setSpecialNotes] = useState("");
  const [confirmedReceipt, setConfirmedReceipt] = useState<{ num: string; table: TableGameInfo; date: string; time: string; notes: string } | null>(null);
  const [confirmedTables, setConfirmedTables] = useState<string[]>([]);

  const openTablePreview = (table: TableGameInfo) => {
    if (table.status === "reserved" || confirmedTables.includes(table.id)) {
      alert(`❌ We apologize. "${table.name}" has already been completely booked and laid for a private gathering tonight. Please select another extraordinary available setting.`);
      return;
    }
    setActiveTableModal(table);
  };

  const handleConfirmReservation = () => {
    if (!activeTableModal) return;

    const receiptNum = `SVR-${Math.floor(1000 + Math.random() * 9000)}`;

    setConfirmedReceipt({
      num: receiptNum,
      table: activeTableModal,
      date: selectedDate,
      time: selectedTime,
      notes: specialNotes || "None requested",
    });

    setConfirmedTables([...confirmedTables, activeTableModal.id]);
    setActiveTableModal(null);

    // Trigger Celebratory Confetti Burst
    try {
      confetti({
        particleCount: 160,
        spread: 90,
        origin: { y: 0.6 },
        colors: ["#C9963F", "#FFF8EE", "#8B1A1A", "#F5D78E"],
      });
    } catch {}
  };

  return (
    <section id="section-reservation" className="min-h-screen py-28 px-6 sm:px-12 bg-cream text-ink relative z-20">
      
      {/* Intro Header */}
      <div className="text-center max-w-4xl mx-auto mb-16">
        <span className="font-sans text-xs uppercase tracking-[0.25em] text-red-vintage font-bold block mb-2">
          Interactive Table Selection Game
        </span>
        <h2 className="font-display text-5xl sm:text-7xl italic font-black mb-4 text-ink">
          Choose Your Table
        </h2>
        <p className="font-body text-base sm:text-lg text-sepia leading-relaxed">
          Instead of a monotonous form, click directly on our illustrated restaurant floor plan below. Every single table at Saveur has its own distinct personality, view, and romance. Find yours and secure your exact seating.
        </p>
      </div>

      {/* Legend Bar */}
      <div className="flex flex-wrap justify-center items-center gap-6 sm:gap-10 font-sans text-xs uppercase tracking-wider font-bold bg-parchment/80 border border-borderCustom px-6 py-3 rounded-full w-fit mx-auto mb-12 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="w-3.5 h-3.5 rounded-full bg-green-600 shadow-[0_0_8px_#16A34A]" />
          <span>Available Table (Click to Book POV)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3.5 h-3.5 rounded-full bg-amber-500" />
          <span>Limited Availability</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3.5 h-3.5 rounded-full bg-red-600" />
          <span>Completely Booked / Private</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3.5 h-3.5 rounded-full bg-gold" />
          <span>⭐ Premium Proposal Setting</span>
        </div>
      </div>

      {/* Illustrated Restaurant Floor Plan Map Wrapper */}
      <div className="max-w-[1250px] h-[720px] mx-auto bg-parchment border-4 border-sepia rounded-xl shadow-[0_25px_70px_rgba(0,0,0,0.3),_inset_0_0_40px_rgba(107,76,42,0.15)] p-8 relative overflow-hidden flex flex-col justify-between select-none">
        
        {/* Architectural Blueprint Stamp */}
        <div className="absolute top-6 left-6 border-2 border-sepia px-4 py-2 font-mono text-xs font-bold text-sepia bg-cream/90 tracking-widest z-10 pointer-events-none">
          SAVEUR MASTER DINING SALON<br />
          GROUND FLOOR . EST 1987<br />
          SCALE: 1:100 . PARIS
        </div>

        {/* Compass Rose Ornament */}
        <div className="absolute top-6 right-6 text-sepia flex items-center gap-1 font-mono text-xs font-bold z-10 pointer-events-none opacity-80">
          <Compass className="w-10 h-10 animate-spin" style={{ animationDuration: '30s' }} />
          <span>N / PARIS</span>
        </div>

        {/* Structural Map Overlays */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 border border-dashed border-sepia/50 bg-black/5 px-8 py-2 font-sans text-xs uppercase tracking-widest text-sepia font-extrabold pointer-events-none z-10">
          Hostess Reception . Main Entrance ↓
        </div>

        <div className="absolute top-6 left-72 sm:left-80 border-2 border-gold bg-gold/10 px-10 py-6 font-display font-black text-sm uppercase tracking-widest text-sepia flex items-center gap-2 z-10 pointer-events-none">
          <Flame className="w-5 h-5 text-red-vintage" />
          <span>🧑‍🍳 OPEN COPPER KITCHEN BRIGADE (ACTIVE FIRE)</span>
        </div>

        <div className="absolute top-6 right-36 border border-sepia/30 bg-sepia/5 px-8 py-4 font-display font-bold text-xs uppercase tracking-widest text-sepia z-10 pointer-events-none">
          ✦ Cocktail & Cognac Bar ✦
        </div>

        <div className="absolute top-[45%] right-8 writing-mode-vertical border border-red-vintage/30 bg-red-vintage/10 px-3 py-10 font-sans text-xs font-bold tracking-widest text-red-vintage z-10 pointer-events-none">
          🔥 Foundational 1987 Stone Hearth
        </div>

        <div className="absolute top-0 inset-x-96 h-3 bg-yellowHighlight/50 border-b border-gold/40 z-10 pointer-events-none flex items-center justify-center">
          <span className="font-sans text-[8px] uppercase tracking-widest text-sepia font-bold">Arched Sunlight Street Windows</span>
        </div>

        {/* ====================================================================
             INTERACTIVE TABLE MAP PLACEMENTS
             ==================================================================== */}
        {Object.values(tablesGameDb).map((table) => {
          const isBooked = table.status === "reserved" || confirmedTables.includes(table.id);
          const isPremium = table.id === "table-fireplace";

          return (
            <div
              key={table.id}
              onClick={() => openTablePreview(table)}
              style={{ left: `${table.posX}%`, top: `${table.posY}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center cursor-pointer group z-20 transition-transform duration-300 hover:scale-125"
            >
              {/* Main Table Shape */}
              <div
                className={clsx(
                  "flex items-center justify-center font-display font-black text-xs px-4 py-3 rounded-lg shadow-lg relative border-2 transition-all",
                  isBooked
                    ? "bg-gray-200 border-red-600 text-gray-500 cursor-not-allowed"
                    : table.status === "limited"
                    ? "bg-cream border-amber-500 text-ink group-hover:bg-amber-100"
                    : "bg-cream border-green-600 text-ink group-hover:bg-green-100",
                  isPremium && "border-red-vintage bg-red-50"
                )}
              >
                {table.code}

                {/* Lit Candle Indicator on Premium / Available */}
                {!isBooked && (
                  <div
                    className={clsx(
                      "absolute -top-2 -right-2 w-4 h-4 rounded-full border border-gold shadow-md",
                      isPremium ? "bg-red-vintage shadow-[0_0_12px_#8B1A1A] animate-ping" : "bg-yellowHighlight shadow-[0_0_10px_#F5D78E]"
                    )}
                  />
                )}
              </div>

              {/* Little Floating Summary Tooltip */}
              <div className="absolute bottom-full mb-2 bg-espresso text-cream p-3 rounded shadow-2xl border border-gold font-sans text-xs text-center w-48 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-200 z-50">
                <h6 className="font-display font-black text-sm text-yellowHighlight mb-0.5">{table.name}</h6>
                <p className="text-[11px] text-gray-300 mb-1">Seats: {table.seats}</p>
                <span className="text-[10px] text-gold font-bold uppercase tracking-wider block">★ {table.tags[0]}</span>
              </div>

              {/* Reserved Placard Overlay */}
              {isBooked && (
                <div className="absolute font-sans text-[9px] font-black uppercase bg-red-600 text-white px-2 py-0.5 rounded tracking-widest -rotate-12 shadow">
                  Booked
                </div>
              )}
            </div>
          );
        })}

      </div>

      {/* ======================================================================
           SPLIT SCREEN TABLE EXPERIENCE MODAL
           ====================================================================== */}
      {activeTableModal && (
        <div className="fixed inset-0 z-[999999] bg-espresso/90 backdrop-blur-md flex items-center justify-center p-6 animate-in fade-in">
          <div className="bg-cream border-2 border-gold max-w-6xl w-full h-[650px] rounded-xl shadow-2xl overflow-hidden flex flex-col md:flex-row relative">
            <button
              onClick={() => setActiveTableModal(null)}
              className="absolute top-6 right-6 bg-white text-ink hover:text-gold w-10 h-10 rounded-full flex items-center justify-center border border-borderCustom z-50 shadow-md transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left 3D POV Ambiance View */}
            <div className="relative md:w-1/2 h-64 md:h-full bg-espresso overflow-hidden flex flex-col justify-end">
              <Image src={activeTableModal.povImg} fill className="object-cover" alt={activeTableModal.name} />
              
              <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/30 to-transparent z-10" />

              <div className="relative z-20 p-8 sm:p-12 text-white">
                <span className="font-sans text-xs uppercase tracking-[0.25em] text-yellowHighlight font-bold block mb-1">
                  Sitting POV Experience
                </span>
                <h3 className="font-display font-black text-4xl mb-2 text-cream">
                  {activeTableModal.name}
                </h3>
                <p className="font-body text-sm italic text-borderCustom leading-snug">
                  What you will experience sitting at this exact table.
                </p>
              </div>
            </div>

            {/* Right Form Info */}
            <div className="md:w-1/2 p-8 sm:p-12 flex flex-col justify-between overflow-y-auto text-ink">
              <div>
                {/* Experience Tag Badges */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {activeTableModal.tags.map((t, idx) => (
                    <span key={idx} className="font-sans text-[10px] uppercase tracking-widest bg-gold text-espresso px-3 py-1 rounded-full font-bold">
                      {t}
                    </span>
                  ))}
                </div>

                <h2 className="font-display font-black text-3xl mb-3 text-ink">
                  {activeTableModal.name}
                </h2>

                <p className="font-body text-sm italic text-sepia leading-relaxed mb-6 bg-parchment p-4 border-l-4 border-gold rounded">
                  {activeTableModal.desc}
                </p>

                <div className="flex justify-between items-center py-3 border-y border-borderCustom mb-6 font-sans text-xs">
                  <div>
                    <strong className="block text-red-vintage uppercase tracking-widest text-[10px]">Capacity</strong>
                    <span className="font-bold text-sm">{activeTableModal.seats}</span>
                  </div>
                  <div>
                    <strong className="block text-red-vintage uppercase tracking-widest text-[10px]">Average Duration</strong>
                    <span className="font-bold text-sm">{activeTableModal.duration}</span>
                  </div>
                  <div>
                    <strong className="block text-red-vintage uppercase tracking-widest text-[10px]">Course Options</strong>
                    <span className="font-bold text-sm">{activeTableModal.courses}</span>
                  </div>
                </div>

                {/* Date Picker Section */}
                <div className="mb-6 font-sans">
                  <label className="block text-xs uppercase tracking-widest font-bold text-ink mb-2">
                    Select Reservation Date
                  </label>
                  
                  <div className="flex items-center justify-between bg-parchment border border-borderCustom px-4 py-2.5 rounded font-semibold text-xs mb-3">
                    <span className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-sepia" /> MARCH 2026 . TASTING SEASON
                    </span>
                    <span className="text-gold font-bold uppercase tracking-widest">Open</span>
                  </div>

                  <div className="grid grid-cols-7 gap-1 text-center font-sans text-xs font-semibold">
                    {["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"].map((d, i) => (
                      <div key={i} className="text-sepia font-bold text-[10px] pb-1">{d}</div>
                    ))}
                    {[16, 17].map((d) => (
                      <div key={d} className="py-2 bg-gray-200 text-gray-400 rounded cursor-not-allowed line-through">{d}</div>
                    ))}
                    {[18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29].map((d) => {
                      const dateStr = `Saturday, March ${d}, 2026`;
                      const isSel = selectedDate === dateStr;
                      return (
                        <div
                          key={d}
                          onClick={() => setSelectedDate(dateStr)}
                          className={clsx(
                            "py-2 rounded cursor-pointer transition-all border",
                            isSel
                              ? "bg-gold text-white font-extrabold border-gold shadow-md"
                              : "hover:bg-parchment hover:border-gold border-transparent"
                          )}
                        >
                          {d}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Time Slots Selector */}
                <div className="mb-6 font-sans">
                  <label className="block text-xs uppercase tracking-widest font-bold text-ink mb-2">
                    Select Arrival Window
                  </label>

                  <div className="flex flex-wrap gap-2.5">
                    {["6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:30 PM", "9:15 PM"].map((t) => (
                      <button
                        key={t}
                        onClick={() => setSelectedTime(t)}
                        className={clsx(
                          "font-mono text-xs px-4 py-2 rounded-full border font-bold transition-all cursor-pointer",
                          selectedTime === t
                            ? "bg-gold text-cream border-gold shadow-md"
                            : "bg-parchment text-ink border-borderCustom hover:border-gold"
                        )}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Special Concierge Requirements */}
                <div className="mb-6 font-sans">
                  <label className="block text-xs uppercase tracking-widest font-bold text-ink mb-2">
                    Special Concierge Requests
                  </label>
                  <textarea
                    value={specialNotes}
                    onChange={(e) => setSpecialNotes(e.target.value)}
                    rows={2}
                    className="w-full p-3 bg-parchment border border-borderCustom rounded font-body text-xs sm:text-sm text-ink resize-none focus:outline-none focus:border-gold"
                    placeholder="Special anniversary, marriage proposal, or dietary constraints? Let our Cellar Concierge know."
                  />
                </div>
              </div>

              <button
                onClick={handleConfirmReservation}
                className="w-full font-display font-extrabold text-lg uppercase tracking-wider bg-gold hover:bg-ink text-cream py-4 rounded transition-all shadow-xl hover:-translate-y-0.5 cursor-pointer"
              >
                Confirm Experience at {activeTableModal.name} →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================================
           PRINTED CONFIRMATION RESTAURANT TICKET / RECEIPT SCREEN
           ====================================================================== */}
      {confirmedReceipt && (
        <div className="fixed inset-0 z-[9999999] bg-espresso/95 backdrop-blur-lg flex items-center justify-center p-6 animate-in fade-in">
          <div className="bg-[#FAF4E8] border-2 border-ink max-w-lg w-full p-10 font-mono text-ink relative shadow-2xl bg-[radial-gradient(#D4B896_0.8px,_transparent_0.8px)] bg-[size:16px_16px]">
            <button
              onClick={() => setConfirmedReceipt(null)}
              className="absolute top-6 right-6 text-ink hover:text-red-vintage transition-colors cursor-pointer"
            >
              <X className="w-7 h-7" />
            </button>

            {/* Ticket Header */}
            <div className="text-center border-b-2 border-dashed border-ink pb-6 mb-6">
              <h3 className="font-display font-black text-4xl tracking-widest text-ink mb-1">✦ SAVEUR ✦</h3>
              <p className="font-sans text-xs uppercase tracking-[0.25em] font-bold text-red-vintage">
                RESERVATION CONFIRMED . DIGITAL TICKET
              </p>
            </div>

            {/* Ticket Body Rows */}
            <div className="space-y-3 font-mono text-sm sm:text-base border-b border-dashed border-ink pb-6 mb-6">
              <div className="flex justify-between items-baseline">
                <span className="font-bold text-sepia">Confirmation #:</span>
                <span className="font-extrabold text-red-vintage text-lg">{confirmedReceipt.num}</span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="font-bold text-sepia">Dedicated Table:</span>
                <span className="font-extrabold">{confirmedReceipt.table.name}</span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="font-bold text-sepia">Reserved Date:</span>
                <span>{confirmedReceipt.date}</span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="font-bold text-sepia">Arrival Time:</span>
                <span>{confirmedReceipt.time}</span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="font-bold text-sepia">Party Capacity:</span>
                <span>{confirmedReceipt.table.seats}</span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="font-bold text-sepia">Host Concierge:</span>
                <span>Antoine Laurent</span>
              </div>
              <div className="flex justify-between items-baseline pt-2">
                <span className="font-bold text-sepia">Concierge Notes:</span>
                <span className="italic text-xs">{confirmedReceipt.notes}</span>
              </div>
            </div>

            {/* Beautiful Editorial Greeting */}
            <div className="font-body text-xs sm:text-sm italic text-center text-charcoal leading-relaxed mb-8 px-2">
              &quot;We look forward with immense pleasure to welcoming you. A flawless table has been laid. The hearth is warm. The vintage wine is breathing.&quot;<br /><br />
              <strong className="font-sans not-italic uppercase tracking-widest font-extrabold text-xs text-red-vintage">— The Saveur Master Brigade</strong>
            </div>

            {/* Ticket Actions */}
            <div className="flex flex-col gap-3 font-sans">
              <button
                onClick={() => alert("📅 Immaculate! Your Saveur Dining Experience has been successfully added to your device Calendar.")}
                className="w-full py-3.5 border border-ink text-ink hover:bg-ink hover:text-cream font-bold text-xs uppercase tracking-[0.2em] transition-colors flex items-center justify-center gap-2 cursor-pointer rounded-[2px]"
              >
                <Calendar className="w-4 h-4" /> Add Experience to Calendar
              </button>

              <button
                onClick={() => alert("✉️ Pristine! A fully formatted digital ticket receipt has been dispatched to your private email address.")}
                className="w-full py-3.5 border border-ink text-ink hover:bg-ink hover:text-cream font-bold text-xs uppercase tracking-[0.2em] transition-colors flex items-center justify-center gap-2 cursor-pointer rounded-[2px]"
              >
                <Mail className="w-4 h-4" /> Dispatch Ticket to Email
              </button>

              <button
                onClick={() => setConfirmedReceipt(null)}
                className="w-full py-3.5 bg-ink text-cream hover:bg-red-vintage font-black text-xs uppercase tracking-[0.2em] transition-colors flex items-center justify-center gap-2 cursor-pointer rounded-[2px]"
              >
                <CheckCircle2 className="w-4 h-4 text-gold" /> Return to Menu Gazette
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};
