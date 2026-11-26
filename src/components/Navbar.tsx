import { useEffect, useRef, useState } from 'react';
import {
  Award,
  Briefcase,
  Code2,
  Globe,
  Home,
  Layers,
  Mail,
  User,
} from 'lucide-react';
import { NAV_ITEMS } from '../data/portfolioData';

const NAV_ICONS: Record<(typeof NAV_ITEMS)[number]['id'], typeof Home> = {
  home: Home,
  about: User,
  experience: Briefcase,
  projects: Code2,
  skills: Layers,
  certifications: Award,
  profiles: Globe,
  contact: Mail,
};

export function Navbar() {
  const [visible, setVisible] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [indicatorStyle, setIndicatorStyle] = useState<{ left: number; width: number }>({
    left: 10,
    width: 56,
  });

  const pillRef = useRef<HTMLDivElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById('home');
      const heroHeight = hero?.offsetHeight || window.innerHeight;
      if (window.scrollY > heroHeight * 0.4) {
        setVisible(true);
      } else if (window.scrollY < heroHeight * 0.25) {
        setVisible(false);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-30% 0px -60% 0px', threshold: 0 }
    );

    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updateIndicator = () => {
      const activeEl = linkRefs.current[activeSection];
      const pillEl = pillRef.current;
      if (!activeEl || !pillEl) return;

      const pillRect = pillEl.getBoundingClientRect();
      const linkRect = activeEl.getBoundingClientRect();
      setIndicatorStyle({
        left: linkRect.left - pillRect.left,
        width: linkRect.width,
      });
    };

    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [activeSection, visible]);

  return (
    <nav className={`site-nav ${visible ? 'nav-visible' : ''}`} aria-label="Navegação principal">
      <div className="nav-pill" ref={pillRef}>
        <span
          className="nav-indicator"
          style={{ left: `${indicatorStyle.left}px`, width: `${indicatorStyle.width}px` }}
          aria-hidden="true"
        />
        {NAV_ITEMS.map(({ id, label }) => {
          const Icon = NAV_ICONS[id];
          const isActive = activeSection === id;
          return (
            <a
              key={id}
              href={`#${id}`}
              ref={(el) => {
                linkRefs.current[id] = el;
              }}
              className={`nav-link ${isActive ? 'active' : ''}`}
            >
              <Icon className="nav-icon w-4 h-4" />
              <span className="nav-label">{label}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
