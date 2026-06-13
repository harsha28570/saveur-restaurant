"use client";

import React from "react";
import { useAudioEngine } from "@/components/AudioEngine";
import { Navbar } from "@/components/Navbar";
import { NewspaperSection } from "@/components/NewspaperSection";
import { IngredientExplorer } from "@/components/IngredientExplorer";
import { KitchenCamSection } from "@/components/KitchenCamSection";
import { RecipeTimeline } from "@/components/RecipeTimeline";
import { ReservationSection } from "@/components/ReservationSection";
import { MasterFooter } from "@/components/MasterFooter";

export default function SaveurDigitalDiningExperience() {
  const { audioEnabled, toggleAudio } = useAudioEngine();

  return (
    <main className="relative w-full bg-parchment text-ink font-body overflow-x-hidden selection:bg-gold selection:text-espresso">
      
      {/* 1. Slim Elegant Fixed Navbar */}
      <Navbar audioEnabled={audioEnabled} onToggleAudio={toggleAudio} />

      {/* 2. Section 1: The Saveur Gazette — Vintage Newspaper Menu */}
      <NewspaperSection />

      {/* 3. Section 2: Every Dish Deconstructed — 3D Explosion Explorer */}
      <IngredientExplorer />

      {/* 4. Section 3: Live from Our Kitchen — Video & Interactive Cards */}
      <KitchenCamSection />

      {/* 5. Section 4: Documenting Our 37-Year Story — Parallax Timeline */}
      <RecipeTimeline />

      {/* 6. Section 5: Choose Your Experience — Illustrated Floor Plan Booking Game */}
      <ReservationSection />

      {/* 7. The Master Footer */}
      <MasterFooter />

    </main>
  );
}
