"use client";

import React, { useEffect, useState } from "react";
import { Volume2, VolumeX, Menu, X, Phone } from "lucide-react";
import clsx from "clsx";

interface NavbarProps {
  audioEnabled: boolean;
  onToggleAudio: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ audioEnabled, onToggleAudio }) => {
  const [activeSection, setActiveSection] = useState("newspaper");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 120;
      const sections = ["newspaper", "explorer", "kitchen", "timeline", "reservation"];

      for (const sec of sections) {
        const el = document.getElementById(`section-${sec}`);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const top = rect.top + window.scrollY;
        const bottom = top + rect.height;
        if (scrollPos >= top && scrollPos < bottom) {
          setActiveSection(sec);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isDarkTheme = activeSection === "explorer" || activeSection === "kitchen" || activeSection === "timeline";

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(`section-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <nav
        className={clsx(
          "fixed top-0 left-0 right-0 h-16 flex justify-between items-center px-8 z-[1000] transition-colors duration-500 backdrop-blur-md",
          isDarkTheme ? "bg-espresso/90 text-cream border-b border-gold/20" : "bg-parchment/90 text-ink border-b border-borderCustom"
        )}
      >
        <div
          onClick={() => scrollToSection("newspaper")}
          className="font-display text-2xl font-black tracking-wider cursor-pointer flex items-center gap-2"
        >
          <span className="text-gold">✦</span>
          SAVEUR
        </div>

        {/* Center Links */}
        <ul className="hidden md:flex gap-10 list-none">
          {[
            { id: "newspaper", label: "Menu Gazette" },
            { id: "explorer", label: "Deconstructed" },
            { id: "kitchen", label: "Live Kitchen" },
            { id: "timeline", label: "Our Legacy" },
            { id: "reservation", label: "Book Table" },
          ].map((item) => (
            <li key={item.id}>
              <button
                onClick={() => scrollToSection(item.id)}
                className={clsx(
                  "font-sans text-xs uppercase tracking-[0.25em] font-medium relative py-1 transition-colors group cursor-pointer",
                  activeSection === item.id ? "text-gold" : isDarkTheme ? "text-cream/80 hover:text-gold" : "text-ink/80 hover:text-gold"
                )}
              >
                {item.label}
                <span
                  className={clsx(
                    "absolute bottom-0 left-1/2 h-[2px] bg-gold transition-all duration-300 -translate-x-1/2",
                    activeSection === item.id ? "w-full" : "w-0 group-hover:w-full"
                  )}
                />
              </button>
            </li>
          ))}
        </ul>

        {/* Right Area */}
        <div className="flex items-center gap-6">
          <button
            onClick={onToggleAudio}
            title="Toggle Procedural Restaurant Audio Ambiance"
            className={clsx(
              "w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-300 relative group",
              audioEnabled
                ? "bg-gold border-gold text-espresso shadow-lg shadow-gold/30"
                : "border-gold text-gold hover:bg-gold hover:text-espresso"
            )}
          >
            {audioEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
            <span className="absolute -bottom-6 font-sans text-[9px] tracking-widest text-gold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              SOUND {audioEnabled ? "ON" : "OFF"}
            </span>
          </button>

          <button
            onClick={() => scrollToSection("reservation")}
            className="hidden sm:flex font-sans text-xs uppercase tracking-[0.2em] px-5 py-2.5 border border-gold text-gold hover:bg-gold hover:text-espresso font-semibold transition-all duration-300 rounded-[2px] items-center gap-2 group"
          >
            <span className="group-hover:hidden">Book a Table</span>
            <span className="hidden group-hover:inline font-mono tracking-wider">✆ +33 1 42 72 00 00</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-inherit p-2 focus:outline-none"
          >
            {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <div
        className={clsx(
          "fixed inset-0 bg-espresso text-cream z-[999] flex flex-col justify-center items-center px-8 transition-opacity duration-500 pointer-events-none",
          mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0"
        )}
      >
        <ul className="list-none flex flex-col gap-8 text-center my-auto">
          {[
            { id: "newspaper", label: "Menu Gazette" },
            { id: "explorer", label: "Deconstructed" },
            { id: "kitchen", label: "Live Kitchen" },
            { id: "timeline", label: "Our Legacy" },
            { id: "reservation", label: "Reserve Table" },
          ].map((item) => (
            <li key={item.id}>
              <button
                onClick={() => scrollToSection(item.id)}
                className="font-display italic text-4xl text-cream hover:text-gold transition-colors"
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="mb-12 text-center flex flex-col gap-4">
          <button
            onClick={() => scrollToSection("reservation")}
            className="font-sans text-xs uppercase tracking-widest bg-gold text-espresso px-8 py-4 font-bold rounded"
          >
            Book Your Experience
          </button>
          <a href="tel:+33142720000" className="font-mono text-sm text-gold flex items-center justify-center gap-2 mt-2">
            <Phone className="w-4 h-4" /> +33 1 42 72 00 00
          </a>
        </div>
      </div>
    </>
  );
};
