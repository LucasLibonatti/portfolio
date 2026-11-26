import { useEffect, useMemo, useState } from 'react';

interface PreloaderProps {
  onComplete: () => void;
}

const TAGLINE_WORDS = ['IDEALIZAR.', 'PROJETAR.', 'DESENVOLVER.', 'INOVAR.'];

export function Preloader({ onComplete }: PreloaderProps) {
  const [percent, setPercent] = useState(0);
  const [loaded, setLoaded] = useState(false);

  const particles = useMemo(
    () =>
      Array.from({ length: 40 }, (_, i) => ({
        id: i,
        left: `${(i * 37) % 100}%`,
        bottom: `${-5 - (i % 15)}%`,
        size: 2 + (i % 4),
        duration: `${1.8 + (i % 6) * 0.3}s`,
        delay: `${(i % 5) * 0.14}s`,
      })),
    []
  );

  useEffect(() => {
    if (sessionStorage.getItem('luska_portfolio_visited')) {
      setLoaded(true);
      onComplete();
      return;
    }

    document.body.classList.add('preloader-active');
    const duration = 2000;
    const start = performance.now();
    let rafId = 0;

    const finish = () => {
      sessionStorage.setItem('luska_portfolio_visited', 'true');
      document.body.classList.remove('preloader-active');
      setLoaded(true);
      onComplete();
    };

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setPercent(Math.round(eased * 100));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(finish, 220);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.classList.remove('preloader-active');
    };
  }, [onComplete]);

  const handleSkip = () => {
    sessionStorage.setItem('luska_portfolio_visited', 'true');
    document.body.classList.remove('preloader-active');
    setLoaded(true);
    onComplete();
  };

  return (
    <div
      className={`preloader ${loaded ? 'loaded' : ''}`}
      onClick={handleSkip}
      role="status"
      aria-label="Carregando portfólio"
    >
      <div className="preloader-particles" aria-hidden="true">
        {particles.map((p) => (
          <span
            key={p.id}
            className="preloader-particle"
            style={{
              left: p.left,
              bottom: p.bottom,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDuration: p.duration,
              animationDelay: p.delay,
            }}
          />
        ))}
      </div>

      <div className="preloader-brand">
        <div className="preloader-brand-main">
          <span className="text-white">Lucas</span>
          <span className="preloader-brand-accent">LIBONATTI</span>
        </div>
        <div className="preloader-brand-subtitle">
          <span className="subtitle-line" />
          <span>PORTFÓLIO PESSOAL</span>
          <span className="subtitle-line" />
        </div>
      </div>

      <div className="preloader-sleek-track">
        <div className="preloader-sleek-fill" style={{ width: `${percent}%` }} />
      </div>

      <div className="preloader-tagline">
        {TAGLINE_WORDS.map((word, idx) => (
          <span
            key={word}
            className="tagline-word"
            style={{ '--w': idx } as React.CSSProperties}
          >
            {word}
          </span>
        ))}
      </div>
    </div>
  );
}
