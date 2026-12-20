import React, { useEffect, useRef } from 'react';

interface RollingCinnamonBunProps {
  lang: 'en' | 'ar';
}

/**
 * Background Scroll-Driven Rolling Cinnamon Roll (z-[1])
 *
 * Lives strictly BEHIND all light-section typography and menu elements:
 *  - Starts behind the Hero "LATTE / Coffee isn't just a drink" light area
 *  - Spins smoothly & slowly in direct response to scroll (forward scrolling down,
 *    reversing cleanly when scrolling back up) while drifting slowly down and across
 *  - Completely hidden behind opaque dark-brown sections (z-20 Manifesto & Location)
 *    and reappears seamlessly behind the white/cream Menu & Bakery sections.
 */
export const RollingCinnamonBun: React.FC<RollingCinnamonBunProps> = ({ lang }) => {
  const bunRef = useRef<HTMLImageElement | null>(null);
  const langRef = useRef(lang);
  langRef.current = lang;

  useEffect(() => {
    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const onResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    let smoothScrollY = window.scrollY;

    const tick = () => {
      const targetScrollY = window.scrollY;
      // Snappy yet silky follow so the opening spin reacts right away to scroll and scroll-back
      smoothScrollY += (targetScrollY - smoothScrollY) * 0.115;

      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = Math.max(0, Math.min(1, smoothScrollY / maxScroll));

      // Generous editorial backdrop scale so its flaky spiral edges clearly show behind text & grids
      const size = Math.max(260, Math.min(width * 0.34, 460));
      const isRtl = langRef.current === 'ar';

      // Start right behind the Hero text side ("LATTE / Coffee isn't just a drink"):
      // In LTR left side (24% of viewport width), in RTL mirrored right side (76% of viewport width).
      // As you scroll down the long page, it drifts slowly and deliberately with a clean diagonal wave.
      const baseNormalizedX =
        0.24 +
        progress * 0.42 +
        Math.sin(progress * Math.PI * 1.65) * 0.14;
      const normX = isRtl ? 1 - baseNormalizedX : baseNormalizedX;
      const x = normX * width;

      // Begins comfortably near the upper-middle behind Hero text (34%),
      // then descends slowly down the viewport as you travel through the page (to 66%)
      const y = height * (0.34 + progress * 0.32);

      // Faster, unmistakable spin right at the beginning as you swipe out of the Hero,
      // easing smoothly into a steady roll down the rest of the page (and cleanly reversing on scroll up!)
      const dirSign = isRtl ? -1 : 1;
      const openingBurst = 4.6 * (1 - Math.exp(-Math.max(0, smoothScrollY) / 460));
      const steadyRoll = smoothScrollY * 0.00145;
      const angleRad = (openingBurst + steadyRoll) * dirSign;

      if (bunRef.current) {
        bunRef.current.style.width = `${size}px`;
        bunRef.current.style.height = `${size}px`;
        bunRef.current.style.transform = `translate3d(${x - size / 2}px, ${
          y - size / 2
        }px, 0) rotate(${angleRad}rad)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden select-none"
    >
      <img
        ref={bunRef}
        src="/assets/photos/real-rolling-bun.png"
        alt=""
        draggable={false}
        className="absolute top-0 left-0 rounded-full object-contain opacity-[0.34] will-change-transform"
      />
    </div>
  );
};
