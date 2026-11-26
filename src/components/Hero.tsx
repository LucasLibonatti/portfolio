import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Brain, Code2, FileText, Lightbulb, Linkedin, Trophy } from 'lucide-react';
import { HERO_WORDS } from '../data/portfolioData';

interface HeroProps {
  ready: boolean;
  onOpenResume: () => void;
}

export function Hero({ ready, onOpenResume }: HeroProps) {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState(HERO_WORDS[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = HERO_WORDS[wordIndex];
    let timeout = isDeleting ? 55 : 95;

    if (!isDeleting && displayedText === currentWord) {
      timeout = 1500;
    } else if (isDeleting && displayedText === '') {
      timeout = 350;
    }

    const timer = setTimeout(() => {
      if (!isDeleting && displayedText === currentWord) {
        setIsDeleting(true);
      } else if (isDeleting && displayedText === '') {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % HERO_WORDS.length);
      } else if (isDeleting) {
        setDisplayedText(currentWord.slice(0, displayedText.length - 1));
      } else {
        setDisplayedText(currentWord.slice(0, displayedText.length + 1));
      }
    }, timeout);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, wordIndex]);

  return (
    <main className="hero" id="home">
      {/* Floating Corner Badges */}
      <motion.div
        initial={{ opacity: 0, x: -40, y: -40 }}
        animate={ready ? { opacity: 1, x: 0, y: 0 } : {}}
        transition={{ duration: 1.1, ease: 'easeOut' }}
        className="floating-icon top-[20%] left-[9%] text-[#4ade80]"
        aria-hidden="true"
      >
        <Code2 className="w-5 h-5" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 40, y: -40 }}
        animate={ready ? { opacity: 1, x: 0, y: 0 } : {}}
        transition={{ duration: 1.1, ease: 'easeOut' }}
        className="floating-icon top-[20%] right-[9%] text-[#fc8eac]"
        aria-hidden="true"
      >
        <Brain className="w-5 h-5" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: -40, y: 40 }}
        animate={ready ? { opacity: 1, x: 0, y: 0 } : {}}
        transition={{ duration: 1.1, ease: 'easeOut' }}
        className="floating-icon bottom-[20%] left-[9%] text-[#38bdf8]"
        aria-hidden="true"
      >
        <Trophy className="w-5 h-5" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 40, y: 40 }}
        animate={ready ? { opacity: 1, x: 0, y: 0 } : {}}
        transition={{ duration: 1.1, ease: 'easeOut' }}
        className="floating-icon bottom-[20%] right-[9%] text-[#fbbf24]"
        aria-hidden="true"
      >
        <Lightbulb className="w-5 h-5" />
      </motion.div>

      <div className="content-wrapper">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="sub-title"
        >
          Opa! Você chegou ao portfólio pessoal do
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={ready ? { opacity: 1, scale: 1, y: 0 } : {}}
          transition={{ duration: 0.85, delay: 0.25 }}
          className="main-title"
        >
          <span className="sr-only">Lucas Alexander Libonatti (Luska) - Desenvolvedor Full-Stack &amp; IA</span>
          <span className="purple-text" aria-hidden="true">
            {displayedText}
            <span className="inline-block w-[3px] h-[0.85em] bg-[#a855f7] ml-2 align-middle animate-pulse" />
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="year"
        >
          Lucas Alexander Libonatti (Luska) | Ciência da Computação · 4º Semestre
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="flex flex-wrap items-center justify-center gap-5"
        >
          <a
            href="https://www.linkedin.com/in/lucas-libonatti/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-resume"
          >
            <Linkedin className="w-4 h-4" />
            <span>Vamos Conectar</span>
          </a>
          <button type="button" onClick={onOpenResume} className="btn-resume">
            <FileText className="w-4 h-4" />
            <span>Ver Currículo</span>
          </button>
        </motion.div>
      </div>
    </main>
  );
}
