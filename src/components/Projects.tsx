import { motion } from 'framer-motion';
import { ArrowUpRight, Eye, Github, Lock, Mic, Video } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';

function CustomMockupCanvas({ type }: { type: ProjectItem['customPreview'] }) {
  if (type === 'lexia') {
    return (
      <div className="w-full h-full bg-[#090d14] p-4 flex flex-col justify-between text-left select-none">
        <div className="flex items-center justify-between text-[11px]">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 font-semibold">
            WhatsApp · DataJud CNJ
          </span>
          <span className="text-amber-300 font-mono font-semibold">70% · Multi-Tenant</span>
        </div>
        <div className="space-y-1.5 my-2 text-[10px]">
          <div className="bg-white/5 border border-white/10 rounded-lg px-2.5 py-1.5 text-gray-300 w-fit">
            Processo: 1004521-88.2023.8.26.0100
          </div>
          <div className="bg-emerald-500/15 border border-emerald-400/30 rounded-lg px-2.5 py-1.5 text-emerald-100 ml-auto max-w-[88%]">
            Status: Conclusos para decisão — já está na mesa do juiz aguardando análise.
          </div>
        </div>
        <div className="text-[10px] text-gray-400 flex justify-between">
          <span>Parser Módulo 97 · LGPD</span>
          <span>24 testes Vitest</span>
        </div>
      </div>
    );
  }

  if (type !== 'entrevistai') return null;

  return (
    <div className="w-full h-full bg-[#090d16] p-4 flex flex-col justify-between text-left select-none">
      <div className="flex items-center justify-between text-[11px] text-purple-300/90">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-purple-500/20 border border-purple-400/40 text-purple-200 font-semibold">
          <Video className="w-3 h-3" /> Google Meet IA · Avatar 3D
        </span>
        <span className="text-emerald-400 font-mono font-semibold">100% · Produção</span>
      </div>

      <div className="grid grid-cols-2 gap-2.5 my-2 flex-1">
        <div className="rounded-lg bg-[#121829] border border-white/10 flex flex-col items-center justify-center p-2">
          <div className="w-9 h-9 rounded-full bg-purple-500/25 border border-purple-400/50 flex items-center justify-center text-purple-200 font-bold text-xs mb-1">
            IA
          </div>
          <span className="text-[10px] text-gray-300">Tech Recruiter / Sênior</span>
        </div>
        <div className="rounded-lg bg-[#121829] border border-white/10 flex flex-col items-center justify-center p-2">
          <div className="w-9 h-9 rounded-full bg-sky-500/20 border border-sky-400/40 flex items-center justify-center text-sky-200 mb-1">
            <Mic className="w-4 h-4" />
          </div>
          <span className="text-[10px] text-gray-300">Whisper STT + Lip-Sync</span>
        </div>
      </div>

      <div className="h-2 rounded-full bg-white/10 overflow-hidden flex">
        <div className="w-[45%] bg-emerald-400" />
        <div className="w-[30%] bg-sky-400" />
        <div className="w-[15%] bg-amber-400" />
        <div className="w-[10%] bg-rose-500" />
      </div>
    </div>
  );
}

export function Projects() {
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <section className="projects-section max-w-[1340px]" id="projects">
      <motion.h2
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7 }}
        className="section-title"
      >
        Projetos em Destaque - <span className="purple-text">O QUE CONSTRUÍ!</span>
      </motion.h2>

      <div className="experience-grid">
        {PROJECTS.map((project, idx) => {
          const targetHref = project.liveUrl ?? project.githubUrl ?? '#contact';
          const isExternal = targetHref.startsWith('http');

          return (
            <motion.div
              key={project.id}
              onMouseMove={handleMouseMove}
              initial={{ opacity: 0, y: 45, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: idx * 0.08 }}
              className="experience-card"
            >
              {/* Header row */}
              <div className="flex items-center justify-between gap-2.5 w-full mb-1">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold text-purple-200 bg-purple-500/12 border border-purple-500/30 shadow-[0_0_10px_rgba(168,85,247,0.12)] truncate">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#a855f7] shadow-[0_0_8px_#a855f7] shrink-0" />
                  <span className="truncate">{project.category}</span>
                </div>
                <span className="font-['VALORANT','Inter',sans-serif] text-[#a855f7] text-xs tracking-wider px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 shrink-0">
                  {project.dateTag}
                </span>
              </div>

              {/* Browser Mockup Frame */}
              <a
                href={targetHref}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                className="project-mockup"
                aria-label={`Abrir ${project.title}`}
              >
                <div className="flex items-center gap-1.5 px-3.5 py-2.5 bg-[#161620]/95 border-b border-white/10">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                  <span className="ml-2 px-2.5 py-0.5 rounded bg-black/45 border border-white/5 text-[0.7rem] text-gray-400 font-mono truncate flex-1">
                    {project.urlLabel}
                  </span>
                </div>

                <div className="relative w-full aspect-[2/1] overflow-hidden bg-[#0d0d14]">
                  {project.previewImage ? (
                    <img
                      src={project.previewImage}
                      alt={`Prévia do projeto ${project.title}`}
                      className="mockup-img"
                      loading="lazy"
                    />
                  ) : (
                    <CustomMockupCanvas type={project.customPreview} />
                  )}

                  <div className="mockup-overlay">
                    <span className="mockup-overlay-link">
                      <span>{isExternal ? 'Abrir Projeto' : 'Saiba Mais'}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </a>

              <h3 className="text-[1.4rem] font-extrabold text-white mb-2.5 drop-shadow-[0_0_10px_rgba(168,85,247,0.45)]">
                {project.title}
              </h3>

              <p className="text-[0.94rem] leading-relaxed text-gray-300">
                {project.description}
              </p>

              {/* Tech chips */}
              <div className="flex flex-wrap gap-2 mt-4 mb-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="text-[0.74rem] font-semibold text-purple-300 bg-purple-500/10 border border-purple-500/25 px-2.5 py-1 rounded-md hover:bg-purple-500/25 hover:text-white transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Action buttons */}
              <div className="mt-auto pt-5 flex gap-2.5 w-full">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-btn"
                  >
                    <Eye className="w-4 h-4 shrink-0" />
                    <span className="truncate">{project.primaryLabel}</span>
                  </a>
                ) : (
                  <a href="#contact" className="project-btn">
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                    <span className="truncate">{project.primaryLabel}</span>
                  </a>
                )}

                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-btn"
                  >
                    <Github className="w-4 h-4 shrink-0" />
                    <span className="truncate">{project.secondaryLabel}</span>
                  </a>
                ) : (
                  <span className="project-btn inactive-btn" aria-disabled="true">
                    <Lock className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{project.secondaryLabel}</span>
                  </span>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
