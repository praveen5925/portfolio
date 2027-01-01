import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle2 } from 'lucide-react';
import { NAV_ITEMS, PROJECTS } from './data/portfolio';
import { TopBar } from './components/TopBar';
import { BottomDock } from './components/BottomDock';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { HomeView } from './views/HomeView';
import { SummaryView } from './views/SummaryView';
import { ProjectsView } from './views/ProjectsView';
import { SkillsEducationView } from './views/SkillsEducationView';
import { LinksView } from './views/LinksView';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [toast, setToast] = useState(null);
  const pageRef = useRef(null);
  const progressBarRef = useRef(null);
  const spotlightRef = useRef(null);
  const toastTimerRef = useRef(null);

  const showToast = useCallback((message) => {
    setToast(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 3200);
  }, []);

  const scrollToSection = useCallback((sectionId) => {
    setSelectedProjectId(null);
    const el = document.getElementById(sectionId);
    if (!el) return;
    setActiveSection(sectionId);
    if (window.location.hash !== `#${sectionId}`) {
      window.history.replaceState(null, '', `#${sectionId}`);
    }
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      // 1. Scroll-spy updating floating bottom dock active pill
      NAV_ITEMS.forEach((item) => {
        const sectionEl = document.getElementById(item.id);
        if (!sectionEl) return;
        ScrollTrigger.create({
          trigger: sectionEl,
          start: 'top 52%',
          end: 'bottom 48%',
          onEnter: () => setActiveSection(item.id),
          onEnterBack: () => setActiveSection(item.id),
        });
      });

      // 2. Animations (disabled automatically for prefers-reduced-motion)
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Top hairline scroll progress bar
        if (progressBarRef.current) {
          gsap.to(progressBarRef.current, {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: root,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.2,
            },
          });
        }

        // Ambient spotlight gentle drift across the whole page
        if (spotlightRef.current) {
          gsap.to(spotlightRef.current, {
            yPercent: 18,
            xPercent: -6,
            ease: 'none',
            scrollTrigger: {
              trigger: root,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.6,
            },
          });
        }

        // Hero entrance choreography
        const heroItems = root.querySelectorAll('[data-hero-anim]');
        if (heroItems.length) {
          gsap.fromTo(
            heroItems,
            { opacity: 0, y: 26 },
            {
              opacity: 1,
              y: 0,
              duration: 0.78,
              stagger: 0.09,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            }
          );
        }

        const heroVisual = root.querySelector('[data-hero-visual]');
        if (heroVisual) {
          gsap.fromTo(
            heroVisual,
            { opacity: 0, scale: 0.96, y: 18 },
            {
              opacity: 1,
              scale: 1,
              y: 0,
              duration: 1.0,
              delay: 0.12,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            }
          );

          // Subtle scrubbed portrait parallax as user scrolls out of #home
          gsap.to(heroVisual, {
            y: 52,
            ease: 'none',
            scrollTrigger: {
              trigger: '#home',
              start: 'top top',
              end: 'bottom top',
              scrub: 0.5,
            },
          });
        }

        // Section-by-section reveal animations
        root.querySelectorAll('[data-reveal]').forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0, y: 28 },
            {
              opacity: 1,
              y: 0,
              duration: 0.72,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: el,
                start: 'top 86%',
                once: true,
              },
            }
          );
        });

        // Staggered card / icon / link group reveals
        root.querySelectorAll('[data-stagger-group]').forEach((group) => {
          const children = group.querySelectorAll('[data-stagger-item]');
          if (!children.length) return;
          gsap.fromTo(
            children,
            { opacity: 0, y: 24, scale: 0.97 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.6,
              stagger: 0.055,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: group,
                start: 'top 85%',
                once: true,
              },
            }
          );
        });
      });
    }, root);

    // Ensure ScrollTrigger recalculates once web fonts & layout settle
    const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 300);

    return () => {
      clearTimeout(refreshTimer);
      mm.revert();
      ctx.revert();
    };
  }, []);

  const selectedProject = selectedProjectId
    ? PROJECTS.find((p) => p.id === selectedProjectId) || null
    : null;

  return (
    <div ref={pageRef} className="page-shell" data-active-section={activeSection}>
      <div className="scroll-progress-track" aria-hidden="true">
        <div ref={progressBarRef} className="scroll-progress-bar" />
      </div>

      <div className="ambient-backdrop" aria-hidden="true">
        <div ref={spotlightRef} className="ambient-spotlight" />
      </div>

      <TopBar
        onDownloadCV={() => showToast('Downloading Praveen_Sahu_Resume.pdf')}
      />

      <main className="page-sections">
        <HomeView onNavigate={scrollToSection} onNotify={showToast} />
        <SummaryView onNavigate={scrollToSection} />
        <ProjectsView onOpenProject={(id) => setSelectedProjectId(id)} />
        <SkillsEducationView />
        <LinksView onNotify={showToast} onScrollTop={() => scrollToSection('home')} />
      </main>

      <BottomDock activeSection={activeSection} onNavigate={scrollToSection} />

      {selectedProject && (
        <ProjectDetailModal
          project={selectedProject}
          onClose={() => setSelectedProjectId(null)}
          onOpenProject={(id) => setSelectedProjectId(id)}
        />
      )}

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          <CheckCircle2 size={15} color="var(--accent-primary)" aria-hidden="true" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
