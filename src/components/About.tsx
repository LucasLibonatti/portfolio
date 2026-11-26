import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';

export function About() {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 10;
    const rotateX = (0.5 - (y / rect.height)) * 8;
    setTilt({ rotateX, rotateY });
  };

  const resetTilt = () => setTilt({ rotateX: 0, rotateY: 0 });

  return (
    <section className="about-section" id="about">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={resetTilt}
        initial={{ opacity: 0, y: 50, scale: 0.94 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        style={{
          transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        }}
        className="glass-card"
      >
        <h2 className="text-[1.9rem] md:text-[2.25rem] font-bold mb-6 text-white">
          Sobre Mim - <span className="purple-text">POR TRÁS DO CÓDIGO!</span>
        </h2>

        <p className="text-[1.03rem] md:text-[1.1rem] leading-[1.85] text-gray-300 max-w-[82ch] mx-auto">
          Tenho 19 anos, moro em São Paulo (SP) e estou no <strong className="text-white">4º semestre de Ciência da Computação</strong> na Universidade Cruzeiro do Sul (média global <strong className="text-purple-300">8,5</strong>). Construo minha base técnica com <strong className="text-white">Java, Python, SQL e Git/GitHub</strong>, unindo código limpo com plataformas web reais integradas a IA como o <strong className="text-white">OmniLearn</strong> e o <strong className="text-white">MatchBook</strong>.
          <br />
          <br />
          Paralelamente à graduação, atuo em ambiente corporativo no posto do <strong className="text-white">Banco do Brasil (TJSP)</strong>, onde desenvolvi comunicação direta, organização de fluxo e responsabilidade operacional. Hoje meu foco é conquistar uma vaga de <strong className="text-purple-300">Estágio em Desenvolvimento de Software / TI (30h semanais)</strong> para gerar impacto real em produto e engenharia.
        </p>

        <div className="mt-9 flex justify-center">
          <a
            href="https://github.com/lucaslibonatti"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-7 py-3 rounded-full text-[0.95rem] font-semibold bg-purple-500/10 border border-purple-500/40 text-purple-100 hover:bg-purple-500/25 hover:border-purple-400 hover:-translate-y-1 transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.35)] hover:shadow-[0_0_25px_rgba(168,85,247,0.45)]"
          >
            <Github className="w-5 h-5" />
            <span>Explorar GitHub (@lucaslibonatti)</span>
            <ArrowUpRight className="w-4 h-4 opacity-80" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
