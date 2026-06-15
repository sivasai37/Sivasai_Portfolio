'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only apply on screens with pointer capability (non-touch)
    if (window.matchMedia('(hover: none)').matches) return;

    const cursor = cursorRef.current;
    const ring = ringRef.current;
    if (!cursor || !ring) return;

    document.body.style.cursor = 'none';

    // Set initial position out of view
    gsap.set(cursor, { xPercent: -50, yPercent: -50, x: -100, y: -100 });
    gsap.set(ring, { xPercent: -50, yPercent: -50, x: -100, y: -100 });

    const cursorSetterX = gsap.quickSetter(cursor, 'x', 'px');
    const cursorSetterY = gsap.quickSetter(cursor, 'y', 'px');

    const ringSetterX = gsap.quickSetter(ring, 'x', 'px');
    const ringSetterY = gsap.quickSetter(ring, 'y', 'px');

    const mouse = { x: -100, y: -100 };
    const ringPos = { x: -100, y: -100 };

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      cursorSetterX(mouse.x);
      cursorSetterY(mouse.y);
    };

    window.addEventListener('mousemove', onMouseMove);

    const ticker = () => {
      const dt = 1.0 - Math.pow(0.85, gsap.ticker.deltaRatio());
      ringPos.x += (mouse.x - ringPos.x) * dt;
      ringPos.y += (mouse.y - ringPos.y) * dt;
      ringSetterX(ringPos.x);
      ringSetterY(ringPos.y);
    };

    gsap.ticker.add(ticker);

    const onMouseEnterLink = () => {
      gsap.to(cursor, { scale: 0.5, duration: 0.2 });
      gsap.to(ring, { scale: 1.5, borderColor: '#8b5cf6', borderWidth: '2px', duration: 0.2 });
    };

    const onMouseLeaveLink = () => {
      gsap.to(cursor, { scale: 1, duration: 0.2 });
      gsap.to(ring, { scale: 1, borderColor: 'rgba(99, 102, 241, 0.5)', borderWidth: '1px', duration: 0.2 });
    };

    const addHoverListeners = () => {
      const interactiveElements = document.querySelectorAll('a, button, [role="button"], input, textarea, .interactive-item');
      interactiveElements.forEach((el) => {
        el.removeEventListener('mouseenter', onMouseEnterLink);
        el.removeEventListener('mouseleave', onMouseLeaveLink);
        el.addEventListener('mouseenter', onMouseEnterLink);
        el.addEventListener('mouseleave', onMouseLeaveLink);
      });
    };

    addHoverListeners();

    const observer = new MutationObserver(() => {
      addHoverListeners();
    });

    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      gsap.ticker.remove(ticker);
      observer.disconnect();
      document.body.style.cursor = 'auto';
    };
  }, []);

  return (
    <>
      <div ref={cursorRef} className="custom-cursor pointer-events-none hidden md:block" />
      <div ref={ringRef} className="custom-cursor-ring pointer-events-none hidden md:block" />
    </>
  );
}
