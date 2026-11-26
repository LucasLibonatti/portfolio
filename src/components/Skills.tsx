import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Cpu, Database, Flame, Globe, Sparkles } from 'lucide-react';
import { SKILL_CATEGORIES, SKILLS, type SkillCategory, type SkillItem } from '../data/portfolioData';

function SkillIcon({ skill }: { skill: SkillItem }) {
  if (skill.deviconClass) {
    return <i className={`${skill.deviconClass} text-[2.2rem] mb-2.5`} aria-hidden="true" />;
  }

  const iconClass = 'w-9 h-9 mb-2.5 text-purple-300';
  switch (skill.iconKey) {
    case 'hono':
      return <Flame className="w-9 h-9 mb-2.5 text-orange-400" />;
    case 'groq':
      return <Cpu className="w-9 h-9 mb-2.5 text-amber-400" />;
    case 'huggingface':
      return <Sparkles className="w-9 h-9 mb-2.5 text-yellow-400" />;
    case 'neon':
      return <Database className="w-9 h-9 mb-2.5 text-emerald-400" />;
    case 'obsidian':
      return <BookOpen className="w-9 h-9 mb-2.5 text-purple-400" />;
    case 'rest':
    default:
      return <Globe className={iconClass} />;
  }
}

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('Todas');

  const visibleSkills =
    activeCategory === 'Todas'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeCategory);

  return (
    <section className="py-20 px-5 text-center relative z-[2]" id="skills">
      <motion.h2
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7 }}
        className="section-title"
      >
        Habilidades Técnicas - <span className="purple-text">CORE STACK!</span>
      </motion.h2>

      <div className="flex flex-wrap justify-center gap-3 mb-12" role="tablist" aria-label="Filtrar habilidades">
        {SKILL_CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={activeCategory === category}
            onClick={() => setActiveCategory(category)}
            className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
          >
            {category}
          </button>
        ))}
      </div>

      <motion.div layout className="skill-grid">
        <AnimatePresence mode="popLayout">
          {visibleSkills.map((skill) => (
            <motion.div
              key={skill.name}
              layout
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.28 }}
              className="skill-card"
            >
              <SkillIcon skill={skill} />
              <span className="text-[0.86rem] font-semibold tracking-wide text-center text-white/90">
                {skill.name}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
