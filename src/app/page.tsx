"use client";

import React, { useState } from "react";
import { LandingNavbar } from "@/components/landing/LandingNavbar";
import { HeroSection } from "@/components/landing/HeroSection";
import { TrustBar } from "@/components/landing/TrustBar";
import { SecurityScoreStory } from "@/components/landing/SecurityScoreStory";
import { FeatureBentoGrid } from "@/components/landing/FeatureBentoGrid";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { BeforeAfterSection } from "@/components/landing/BeforeAfterSection";
import { AudienceSection } from "@/components/landing/AudienceSection";
import { SecurityArchitectureSection } from "@/components/landing/SecurityArchitectureSection";
import { PricingSection } from "@/components/landing/PricingSection";
import { FAQSection } from "@/components/landing/FAQSection";
import { FinalCTASection } from "@/components/landing/FinalCTASection";
import { LandingFooter } from "@/components/landing/LandingFooter";
import { LiveScanDemoModal } from "@/components/landing/LiveScanDemoModal";

export default function LandingPage() {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 flex flex-col selection:bg-cyan-500/20 selection:text-cyan-300 w-full max-w-[100vw] overflow-x-hidden">
      {/* Scroll-aware Enterprise Navigation */}
      <LandingNavbar onOpenDemo={() => setIsDemoModalOpen(true)} />

      {/* Main Structured Flow */}
      <main className="flex-1 w-full max-w-full overflow-x-hidden">
        <HeroSection onOpenDemo={() => setIsDemoModalOpen(true)} />
        <TrustBar />
        <SecurityScoreStory />
        <FeatureBentoGrid />
        <HowItWorksSection />
        <BeforeAfterSection />
        <AudienceSection />
        <SecurityArchitectureSection />
        <PricingSection />
        <FAQSection />
        <FinalCTASection onOpenDemo={() => setIsDemoModalOpen(true)} />
      </main>

      {/* Comprehensive Landing Footer */}
      <LandingFooter />

      {/* Interactive Live Security Audit Simulation Modal */}
      <LiveScanDemoModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
      />
    </div>
  );
}
