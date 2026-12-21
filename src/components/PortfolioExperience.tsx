"use client";

import React, { useState } from "react";
import { Preloader } from "@/components/layout/Preloader";
import { Navbar } from "@/components/layout/Navbar";
import { ScrollProgressPill } from "@/components/layout/ScrollProgressPill";
import { HeroSection } from "@/components/sections/HeroSection";
import { InteractiveCorridor } from "@/components/corridor/InteractiveCorridor";
import {
  AbilityCardModal,
  AbilityCardShowcase,
} from "@/components/sections/AbilityCardModal";
import { CareerTimeline } from "@/components/sections/CareerTimeline";
import { TechLaboratory } from "@/components/sections/TechLaboratory";
import {
  ContactModal,
  ContactSection,
} from "@/components/sections/ContactWizard";
import { Footer } from "@/components/layout/Footer";

export function PortfolioExperience() {
  const [abilityModalOpen, setAbilityModalOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);

  return (
    <>
      <Preloader />
      <Navbar onOpenContact={() => setContactModalOpen(true)} />
      <ScrollProgressPill />

      <main id="main-content">
        <HeroSection onOpenAbilityCard={() => setAbilityModalOpen(true)} />
        <InteractiveCorridor />
        <AbilityCardShowcase onOpenModal={() => setAbilityModalOpen(true)} />
        <CareerTimeline />
        <TechLaboratory />
        <ContactSection />
      </main>

      <Footer onOpenContact={() => setContactModalOpen(true)} />

      <AbilityCardModal
        open={abilityModalOpen}
        onClose={() => setAbilityModalOpen(false)}
      />
      <ContactModal
        open={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
      />
    </>
  );
}
