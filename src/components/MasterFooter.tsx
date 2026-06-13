"use client";

import React from "react";
import { Award, Compass } from "lucide-react";

export const MasterFooter: React.FC = () => {
  return (
    <footer className="bg-espresso text-cream pt-24 pb-12 px-6 sm:px-12 border-t-2 border-gold relative z-30 font-body">
      
      {/* Top Ornamental Rule */}
      <div className="flex items-center justify-center mb-16 font-sans text-sm tracking-[0.4em] font-extrabold text-gold uppercase gap-6">
        <div className="flex-grow h-[1px] bg-gold/40" />
        <span className="px-6 text-center">✦ SAVEUR RESTAURANT . PARIS . EST 1987 ✦</span>
        <div className="flex-grow h-[1px] bg-gold/40" />
      </div>

      {/* 3 Main Columns */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 max-w-[1500px] mx-auto mb-20">
        
        {/* Col 1: About */}
        <div className="md:col-span-4 space-y-4 pr-4">
          <h4 className="font-display font-black text-3xl tracking-widest text-gold">
            SAVEUR
          </h4>
          <p className="font-body text-sm sm:text-base text-borderCustom leading-relaxed">
            123 Grand Avenue, 75003 Paris, France.<br />
            An extraordinary culinary documentary told through seasonal single-origin ingredients, sharp modern craft, and unmatched old world soul.
          </p>

          <div className="flex items-center gap-3 pt-2 text-yellowHighlight font-sans text-xs uppercase tracking-widest font-bold">
            <Award className="w-5 h-5 text-gold flex-shrink-0" />
            <span>Michelin Guide Recognized . Upscale Casual</span>
          </div>
        </div>

        {/* Col 2: Find Us & Typewriter Hours */}
        <div className="md:col-span-4 space-y-4">
          <h5 className="font-sans text-xs uppercase tracking-[0.2em] font-extrabold text-yellowHighlight">
            Find Our Tables . Service Hours
          </h5>
          
          <div className="font-mono text-xs sm:text-sm text-borderCustom leading-relaxed space-y-1">
            <p>Typewriter Tele: +33 1 42 72 00 00</p>
            <p>Electronic Mail: concierge@saveur.restaurant</p>
          </div>

          <div className="border-t border-gold/20 pt-4 mt-4 font-sans text-xs sm:text-sm text-cream leading-relaxed space-y-1">
            <p><strong>MONDAY</strong> — Subterranean Cellar Rest (Closed)</p>
            <p><strong>TUESDAY – SUNDAY</strong> — Service 6:00 PM – 11:00 PM</p>
            <p className="font-mono text-[11px] text-borderCustom/80 pt-1">
              (Kitchen brigade accepts final tasting orders at exactly 10:30 PM)
            </p>
          </div>
        </div>

        {/* Col 3: Quick Links & Socials */}
        <div className="md:col-span-4 space-y-4">
          <h5 className="font-sans text-xs uppercase tracking-[0.2em] font-extrabold text-yellowHighlight">
            Gastronomic Index . Quick Links
          </h5>

          <ul className="grid grid-cols-2 gap-3 font-sans text-xs uppercase tracking-widest font-bold">
            {[
              { label: "Menu Gazette", target: "#section-newspaper" },
              { label: "Table Booking", target: "#section-reservation" },
              { label: "Private Salons", target: "#section-reservation" },
              { label: "Masterclasses", target: "#section-newspaper" },
              { label: "Gift Cards", target: "#section-newspaper" },
              { label: "Press Awards", target: "#section-timeline" },
            ].map((link, idx) => (
              <li key={idx}>
                <a href={link.target} className="text-borderCustom hover:text-gold transition-colors">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="border-t border-gold/20 pt-6 mt-6 flex items-center justify-between">
            <div className="flex items-center gap-5">
              <a href="#" title="Instagram" className="text-gold hover:text-cream hover:-translate-y-0.5 transition-all">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 1.76-6.98 6.979-.058 1.281-.072 1.689-.072 4.948 0 3.259.014 3.668.072 4.948.2 5.221 2.622 6.779 6.98 6.979 1.28.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-1.771 6.979-6.979.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-5.24-2.626-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a href="#" title="Facebook" className="text-gold hover:text-cream hover:-translate-y-0.5 transition-all">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
                </svg>
              </a>
              <a href="#" title="TripAdvisor" className="text-gold hover:text-cream hover:-translate-y-0.5 transition-all">
                <Compass className="w-4 h-4" />
              </a>
            </div>

            <a href="#" className="font-mono text-xs text-yellowHighlight font-bold hover:underline">
              @saveur.restaurant
            </a>
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 pt-8 flex flex-col items-center gap-4 font-mono text-xs text-gray-400">
        <div className="flex flex-wrap justify-center gap-6">
          <a href="#" className="hover:text-cream transition-colors">Privacy & Cookie Charter</a>
          <span>|</span>
          <a href="#" className="hover:text-cream transition-colors">Terms of Culinary Service</a>
          <span>|</span>
          <a href="#" className="hover:text-cream transition-colors">Digital Accessibility Index</a>
        </div>

        {/* Illustrated Vine Fork Knife Stamp */}
        <div className="text-gold text-lg tracking-[0.5em] my-1">✦ 🌿 🍴 🌿 ✦</div>

        <p className="text-center">© 2026 Saveur Restaurant System — Built with absolute craft — All Rights Reserved</p>
      </div>

    </footer>
  );
};
