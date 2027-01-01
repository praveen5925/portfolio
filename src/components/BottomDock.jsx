import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Home, FileText, FolderKanban, Sparkles, Link2 } from 'lucide-react';
import { NAV_ITEMS } from '../data/portfolio';

const ICONS = {
  home: Home,
  summary: FileText,
  projects: FolderKanban,
  skills: Sparkles,
  links: Link2,
};

export function BottomDock({ activeSection, onNavigate }) {
  const dockRef = useRef(null);
  const indicatorRef = useRef(null);
  const itemRefs = useRef({});
  const hasMountedRef = useRef(false);

  useEffect(() => {
    const syncIndicator = (instant = false) => {
      const dockEl = dockRef.current;
      const indicatorEl = indicatorRef.current;
      const activeEl = itemRefs.current[activeSection];
      if (!dockEl || !indicatorEl || !activeEl) return;

      const x = activeEl.offsetLeft;
      const width = activeEl.offsetWidth;
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (instant || reduceMotion) {
        gsap.set(indicatorEl, { x, width, opacity: 1 });
      } else {
        gsap.to(indicatorEl, {
          x,
          width,
          opacity: 1,
          duration: 0.45,
          ease: 'power3.out',
          overwrite: true,
        });
      }
    };

    const rafId = requestAnimationFrame(() => {
      syncIndicator(!hasMountedRef.current);
      hasMountedRef.current = true;
    });

    const handleResize = () => syncIndicator(true);
    window.addEventListener('resize', handleResize);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, [activeSection]);

  return (
    <div className="bottom-dock-wrap">
      <nav ref={dockRef} className="bottom-dock" aria-label="Portfolio sections">
        <span ref={indicatorRef} className="dock-indicator" aria-hidden="true" style={{ opacity: 0 }} />
        {NAV_ITEMS.map((item) => {
          const Icon = ICONS[item.id];
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              id={`dock-nav-${item.id}`}
              ref={(el) => {
                itemRefs.current[item.id] = el;
              }}
              type="button"
              className="dock-item"
              aria-current={isActive ? 'true' : undefined}
              onClick={() => onNavigate(item.id)}
            >
              <Icon size={15} strokeWidth={isActive ? 2.2 : 1.9} aria-hidden="true" />
              <span className="dock-label">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
