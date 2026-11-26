import { motion } from 'framer-motion';
import { ArrowRight, Award, GraduationCap, Network } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';

export function Certifications() {
  return (
    <section className="py-20 px-5 max-w-[1200px] mx-auto relative z-[2]" id="certifications">
      <motion.h2
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7 }}
        className="section-title"
      >
        Formação &amp; Certificados - <span className="purple-text">MARCOS!</span>
      </motion.h2>

      <div className="cert-grid">
        {CERTIFICATIONS.map((cert, idx) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: idx * 0.1 }}
            className="cert-item group"
          >
            {/* 16:9 Styled Badge Preview */}
            <div className="relative w-full aspect-video overflow-hidden bg-gradient-to-br from-[#131020] via-[#0e0e14] to-[#09090d] flex flex-col justify-between p-5 text-left">
              <div
                className="absolute -top-10 -right-10 w-36 h-36 rounded-full blur-2xl opacity-30 pointer-events-none transition-transform duration-500 group-hover:scale-125"
                style={{ background: cert.accent }}
              />

              <div className="flex items-center justify-between relative z-10">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[0.7rem] font-semibold bg-white/5 border border-white/15 text-gray-200">
                  {cert.id === 'cruzeiro-cc' ? (
                    <GraduationCap className="w-3.5 h-3.5 text-purple-400" />
                  ) : cert.id === 'cisco-networking' ? (
                    <Network className="w-3.5 h-3.5 text-sky-400" />
                  ) : (
                    <Award className="w-3.5 h-3.5 text-emerald-400" />
                  )}
                  {cert.issuer}
                </span>

                <span className="font-['VALORANT','Inter',sans-serif] text-[0.7rem] tracking-wider text-purple-300">
                  {cert.period}
                </span>
              </div>

              <div className="relative z-10">
                <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">
                  {cert.status}
                </p>
                <h4 className="text-xl font-extrabold text-white">{cert.title}</h4>
              </div>

              <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/5 border border-purple-400/60 text-white shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:bg-purple-500/20 transition-all"
                >
                  <span>Solicitar Comprovante</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="p-5 bg-black/25 flex-1 flex flex-col justify-center border-t border-white/5 text-left">
              <h3 className="text-[1.18rem] font-bold text-white mb-2">{cert.title}</h3>
              <p className="text-[0.94rem] leading-relaxed text-gray-400">{cert.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
