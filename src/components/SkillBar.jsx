import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function SkillBar({ label, percent, detail, delay = 0 }) {
  const fillRef = useRef(null);
  const rowRef = useRef(null);

  useEffect(() => {
    const el = fillRef.current;
    const triggerEl = rowRef.current;
    if (!el || !triggerEl) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set(el, { width: `${percent}%` });
    });

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        el,
        { width: '0%' },
        {
          width: `${percent}%`,
          duration: 0.95,
          delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: triggerEl,
            start: 'top 90%',
            once: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, [percent, delay]);

  return (
    <div ref={rowRef} className="skill-bar-row">
      <span className="skill-bar-label">{label}</span>
      <div
        className="skill-bar-track"
        role="progressbar"
        aria-label={label}
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div ref={fillRef} className="skill-bar-fill" />
      </div>
      {detail && <span className="skill-bar-caption">{detail}</span>}
    </div>
  );
}
