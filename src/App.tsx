import React, { useState, useEffect, useMemo } from 'react';
import { useScrollProgress } from './hooks/useScrollProgress';
import { useIsWeakDevice } from './hooks/useIsWeakDevice';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useLenis } from './hooks/useLenis';
import { SceneRoot } from './components/scene/SceneRoot';
import { Preloader } from './components/sections/Preloader';
import { Cursor } from './components/ui/Cursor';
import { NoiseOverlay } from './components/ui/NoiseOverlay';
import { Navbar } from './components/sections/Navbar';
import { Hero } from './components/sections/Hero';
import { Statement } from './components/sections/Statement';
import { WhatWeDo } from './components/sections/WhatWeDo';
import { LiveMonitoring } from './components/sections/LiveMonitoring';
import { ModelConstruction } from './components/sections/ModelConstruction';
import { WhatIf } from './components/sections/WhatIf';
import { Replay } from './components/sections/Replay';
import { Gallery } from './components/sections/Gallery';
import { HowItWorks } from './components/sections/HowItWorks';
import { UseCases } from './components/sections/UseCases';
import { Marquee } from './components/ui/Marquee';
import { FAQ } from './components/sections/FAQ';
import { FinalCTA } from './components/sections/FinalCTA';
import { Footer } from './components/sections/Footer';
import { MachineData } from './data/content';

export default function App() {
  // Always lock dark mode on document element
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  const [activeMachineId, setActiveMachineId] = useState<string | null>(null);
  const [simulatedAlertId, setSimulatedAlertId] = useState<string | null>(null);

  // What-If Simulation Interactive Parameters
  const [conveyorSpeed, setConveyorSpeed] = useState<number>(1.0);
  const [workers, setWorkers] = useState<number>(6);
  const [downtime, setDowntime] = useState<number>(2);

  // Device, Motion, & Scroll Heuristics
  const scrollProgress = useScrollProgress();
  const isWeak = useIsWeakDevice();
  const reducedMotion = useReducedMotion();
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  // Enable Awwwards-standard Lenis inertial scrolling
  useLenis(!reducedMotion);

  useEffect(() => {
    setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
  }, []);

  // Compute Twin Morph (Wireframe -> Solid Digital)
  // Hero starts solid and alive with active scan & human engineers; statement section morphs into blueprint
  const wireframeProgress = useMemo(() => {
    if (scrollProgress < 0.05) return 0.0;
    if (scrollProgress >= 0.05 && scrollProgress <= 0.22) {
      return (scrollProgress - 0.05) / 0.17;
    }
    return 0.0;
  }, [scrollProgress]);

  // Scroll-driven atmospheric contrast veil
  // Hero (scrollProgress < 0.04): 3D scene is 100% crystal-clear on right, text shielded on left
  // Scrolled down (scrollProgress >= 0.04): Smooth atmospheric dark scrim fades in to 90% opacity with subtle diffusion
  // so all text, numbers, metrics, and diagrams are 100% crisp and legible while preserving subtle 3D spatial depth
  const contentScrimOpacity = useMemo(() => {
    if (scrollProgress < 0.04) return 0;
    if (scrollProgress < 0.14) {
      return ((scrollProgress - 0.04) / 0.10) * 0.90;
    }
    return 0.90;
  }, [scrollProgress]);

  return (
    <div className="relative min-h-screen bg-[#0A0B0D] text-[#F2F2EE] font-body selection:bg-[#B6FF3B] selection:text-[#0A0B0D] antialiased overflow-x-hidden">
      {/* Organic Studio Grain Layer */}
      <NoiseOverlay />

      {/* Lusion-Grade Custom Precision Cursor */}
      {!isTouchDevice && !reducedMotion && <Cursor />}

      {/* Full-Screen Minimal Preloader with 0-100 Counter */}
      <Preloader />

      {/* ONE Persistent Fixed Canvas behind the page content */}
      <SceneRoot
        scrollProgress={scrollProgress}
        activeMachineId={activeMachineId}
        onSelectMachine={(machine: MachineData | null) => setActiveMachineId(machine ? machine.id : null)}
        conveyorSpeed={conveyorSpeed}
        wireframeProgress={wireframeProgress}
        isWeak={isWeak}
        isTouchDevice={isTouchDevice}
        reducedMotion={reducedMotion}
        theme="dark"
        simulatedAlertId={simulatedAlertId}
      />

      {/* Hero-Only Directional Contrast Veil: Shields text on left while keeping right-side 3D factory crystal clear */}
      <div
        className="fixed inset-0 pointer-events-none z-[1] bg-gradient-to-r from-[#0A0B0D]/95 via-[#0A0B0D]/40 to-transparent transition-opacity duration-300"
        style={{ opacity: 1 - contentScrimOpacity }}
      />
      <div
        className="fixed inset-0 pointer-events-none z-[1] bg-[radial-gradient(circle_at_75%_50%,_transparent_0%,_#0A0B0D_95%)] transition-opacity duration-300"
        style={{ opacity: (1 - contentScrimOpacity) * 0.25 }}
      />

      {/* Dynamic Content Background Scrim: Smoothly darkens into an ultra-clean architectural studio backdrop when scrolled past Hero */}
      <div
        className="fixed inset-0 pointer-events-none z-[1] bg-[#0A0B0D] transition-opacity duration-500 ease-out"
        style={{ opacity: contentScrimOpacity }}
      />
      <div
        className="fixed inset-0 pointer-events-none z-[1] backdrop-blur-[3px] transition-opacity duration-500 ease-out"
        style={{ opacity: contentScrimOpacity > 0.1 ? Math.min(1, (contentScrimOpacity - 0.1) / 0.5) : 0 }}
      />
      <div
        className="fixed inset-0 pointer-events-none z-[1] bg-[radial-gradient(ellipse_at_top,_rgba(18,24,38,0.5)_0%,_rgba(10,11,13,0.95)_70%)] transition-opacity duration-500"
        style={{ opacity: contentScrimOpacity }}
      />

      {/* Minimal Brand Navigation */}
      <Navbar />

      {/* Main Narrative Flow */}
      {/* responsive fix: overflow-x-clip preserves desktop lg:sticky while preventing horizontal scroll */}
      <main className="relative z-10 w-full overflow-x-clip">
        {/* Section 001: Grand Hero */}
        <Hero />

        {/* Section 002: Word-by-Word Statement & Morph */}
        <Statement morphProgress={1 - wireframeProgress} />

        {/* Section 003: Numbered Capabilities Rows */}
        <WhatWeDo onHoverCapability={setActiveMachineId} />

        {/* Section 004: Live Monitoring & Instant Breakdown Alerts */}
        <LiveMonitoring
          activeMachineId={activeMachineId}
          onHoverMachine={setActiveMachineId}
          onSelectMachine={(m) => setActiveMachineId(m ? m.id : null)}
          simulatedAlertId={simulatedAlertId}
          onToggleSimulatedAlert={setSimulatedAlertId}
        />

        {/* Section 005: Spatial Engineering & Model Construction by Humans */}
        <ModelConstruction />

        {/* Section 006: Interactive What-If Sandbox */}
        <WhatIf
          conveyorSpeed={conveyorSpeed}
          onConveyorSpeedChange={setConveyorSpeed}
          workers={workers}
          onWorkersChange={setWorkers}
          downtime={downtime}
          onDowntimeChange={setDowntime}
        />

        {/* Section 007: Forensic Replay Scrubber */}
        <Replay />

        {/* Section 008: Horizontal Simulation Clips Gallery */}
        <Gallery />

        {/* Section 009: Deployment Pipeline */}
        <HowItWorks />

        {/* Section 010: Domain Versatility List */}
        <UseCases />

        {/* Section: Infinite Scrolling Marquee Strip */}
        <Marquee />

        {/* Section 011: Technical FAQ Accordion */}
        <FAQ />

        {/* Section 012: Full-Screen Final CTA */}
        <FinalCTA />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}