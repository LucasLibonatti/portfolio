import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Building2, GraduationCap } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';

export function Experience() {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const [progressPct, setProgressPct] = useState(0);

  useEffect(() => {
    const timelineEl = timelineRef.current;
    if (!timelineEl) return;

    let targetPct = 0;
    let currentPct = 0;
    let rafId = 0;
    let running = false;

    const tick = () => {
      const diff = targetPct - currentPct;
      if (Math.abs(diff) > 0.08) {
        currentPct += diff * 0.12;
        setProgressPct(currentPct);
        rafId = requestAnimationFrame(tick);
      } else {
        currentPct = targetPct;
        setProgressPct(currentPct);
        running = false;
      }
    };

    const updateTarget = () => {
      const rect = timelineEl.getBoundingClientRect();
      const startOffset = window.innerHeight * 0.55;
      const scrollDistance = startOffset - rect.top;
      const pct = (scrollDistance / Math.max(rect.height, 1)) * 100;
      targetPct = Math.max(0, Math.min(100, pct));
      if (!running) {
        running = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    window.addEventListener('scroll', updateTarget, { passive: true });
    window.addEventListener('resize', updateTarget, { passive: true });
    updateTarget();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateTarget);
      window.removeEventListener('resize', updateTarget);
    };
  }, []);

  return (
    <section className="projects-section" id="experience">
      <motion.h2
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7 }}
        className="section-title"
      >
        Jornada Profissional - <span className="purple-text">EXPERIÊNCIA!</span>
      </motion.h2>

      <div className="timeline" ref={timelineRef}>
        <div className="timeline-line">
          <div className="timeline-progress" style={{ height: `${progressPct.toFixed(2)}%` }} />
        </div>

        {EXPERIENCES.map((item, idx) => {
          const isLeft = item.side === 'left';
          const threshold = ((idx + 0.35) / EXPERIENCES.length) * 100;
          const dotActive = progressPct >= threshold;

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className={`timeline-item ${item.side}`}
            >
              <div className="timeline-number">{item.number}</div>
              <div className="timeline-date">{item.period}</div>
              <div className={`timeline-dot ${dotActive ? 'active' : ''}`} />

              <div className="timeline-content">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider bg-purple-500/20 text-purple-300 border border-purple-500/35 mb-4">
                  <span>{item.badge}</span>
                </div>

                <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center mb-4 text-purple-300">
                  {item.id === 'cruzeiro-do-sul' ? (
                    <GraduationCap className="w-6 h-6" />
                  ) : (
                    <Building2 className="w-6 h-6" />
                  )}
                </div>

                <h3 className="text-[1.35rem] md:text-[1.5rem] font-extrabold text-white mb-1 drop-shadow-[0_0_10px_rgba(168,85,247,0.4)]">
                  {item.role}
                </h3>
                <p className="text-xs md:text-sm font-medium text-purple-200/80 mb-4">
                  {item.company}
                </p>

                <ul className="text-left space-y-3 text-[0.95rem] leading-relaxed text-gray-300">
                  {item.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex gap-2">
                      <span className="text-purple-400 font-bold">•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
