import { useState, Suspense, lazy } from "react";

import SmoothScroll     from "./components/SmoothScroll";
import CustomCursor     from "./components/CustomCursor";
import Loader           from "./components/Loader";
import Navbar           from "./components/Navbar";
import Hero             from "./components/Hero";
import MarqueeTicker    from "./components/MarqueeTicker";
import FeatureSection   from "./components/FeatureSection";
import StatsStrip       from "./components/StatsStrip";
import WorkSection      from "./components/WorkSection";
import ManifestoSection from "./components/ManifestoSection";
import ContactSection   from "./components/ContactSection";

// Lazy-load Three.js so it doesn't block the Loader from rendering
const Scene = lazy(() => import("./components/Scene"));

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="relative min-h-screen bg-[#020205] text-white overflow-x-hidden">

      {/* ── Loader — self-manages its own exit animation ── */}
      {loading && (
        <Loader onComplete={() => setLoading(false)} />
      )}

      {/* ── Main experience ── */}
      {!loading && (
        <>
          {/* Always-on-top physics cursor */}
          <CustomCursor />

          {/* Fixed 3D environment — lazy so loader renders first */}
          <Suspense fallback={null}>
            <Scene />
          </Suspense>

          {/* Fixed HUD overlay nav */}
          <Navbar />

          {/* Scrollable content */}
          <SmoothScroll>
            <main className="relative z-10">
              <Hero />
              <MarqueeTicker />
              <FeatureSection />
              <StatsStrip />
              <WorkSection />
              <ManifestoSection />
              <ContactSection />
            </main>
          </SmoothScroll>
        </>
      )}

    </div>
  );
}
