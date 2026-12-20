import React, { useEffect, useRef, useState } from 'react';
import { CoffeeWaveBackground } from './components/CoffeeWaveBackground';
import { RollingCinnamonBun } from './components/RollingCinnamonBun';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ManifestoSection } from './components/ManifestoSection';
import { MenuSection } from './components/MenuSection';
import { BakeryPairingSection } from './components/BakeryPairingSection';
import { LocationSection } from './components/LocationSection';
import { ItemDetailModal } from './components/ItemDetailModal';
import { MenuItem } from './data/menu';

export default function App() {
  const [lang, setLang] = useState<'en' | 'ar'>('en');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  const scrollProgressRef = useRef(0);
  const scrollVelocityRef = useRef(0);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title =
      lang === 'ar'
        ? 'LATTE™ — اركب الموجة | فندق فطرس، كربلاء'
        : 'LATTE™ — Ride The Wave | Hotel Fotros, Karbala';
  }, [lang]);

  useEffect(() => {
    let lastY = window.scrollY;
    let rafId = 0;

    const updateScroll = () => {
      const y = window.scrollY;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollProgressRef.current = Math.max(0, Math.min(1, y / maxScroll));
      const rawVel = y - lastY;
      scrollVelocityRef.current = scrollVelocityRef.current * 0.82 + rawVel * 0.18;
      lastY = y;
      rafId = requestAnimationFrame(updateScroll);
    };

    rafId = requestAnimationFrame(updateScroll);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#F7F3EC] text-[#190E08]">
      {/* Layer z-0: Subtle Architectural Coffee-Wave Contours */}
      <CoffeeWaveBackground
        scrollProgressRef={scrollProgressRef}
        scrollVelocityRef={scrollVelocityRef}
      />

      {/* Layer z-[1]: Slow-Spinning Background Cinnamon Roll
          Visible ONLY behind light/white sections (z-10, transparent paper);
          completely hidden behind opaque dark-brown sections (z-20). */}
      <RollingCinnamonBun lang={lang} />

      {/* Layer z-40: Quiet Navigation Masthead */}
      <Navbar
        lang={lang}
        onToggleLang={() => setLang((l) => (l === 'en' ? 'ar' : 'en'))}
      />

      {/* Sections participate directly in root stacking context so z-20 brown sections
          cleanly mask the z-[1] cinnamon roll while z-10 light sections reveal it behind text */}
      <main>
        <Hero lang={lang} />
        <ManifestoSection lang={lang} />
        <MenuSection lang={lang} onSelectItem={setSelectedItem} />
        <BakeryPairingSection lang={lang} />
      </main>

      {/* Opaque Dark-Roast Footer (z-20) — cleanly masks the background cinnamon roll */}
      <LocationSection lang={lang} />

      {/* Read-Only Specimen Detail View */}
      <ItemDetailModal
        lang={lang}
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
      />
    </div>
  );
}
