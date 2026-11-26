import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { NAV_ITEMS } from '../data/portfolioData';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="flex flex-col items-center gap-7 mb-9 text-center max-w-[1100px] mx-auto">
        <div>
          <h2 className="text-[1.8rem] font-extrabold tracking-tight mb-2 text-white">
            Lucas <span className="purple-text">LIBONATTI</span>
          </h2>
          <p className="text-[0.95rem] shimmer-text">
            Inovação na interseção entre Código, IA e Design!
          </p>
        </div>

        <ul className="flex flex-wrap justify-center gap-5 text-sm">
          {NAV_ITEMS.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="text-gray-300 hover:text-white transition-colors relative py-1 hover:drop-shadow-[0_0_10px_rgba(168,85,247,0.45)]"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex gap-4">
          <a
            href="https://www.linkedin.com/in/lucas-libonatti/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-[#0077b5] hover:-translate-y-1 transition-all"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href="https://github.com/lucaslibonatti"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-[#333] hover:-translate-y-1 transition-all"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href="mailto:lucasa.libonatti@gmail.com"
            aria-label="E-mail"
            className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-[#ea4335] hover:-translate-y-1 transition-all"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>
      </div>

      <div className="pt-5 border-t border-white/5 flex flex-col-reverse md:flex-row justify-center items-center gap-4 text-gray-500 text-sm relative max-w-[1100px] mx-auto">
        <p>&copy; 2026 Lucas Alexander Libonatti. Todos os direitos reservados.</p>
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Voltar ao topo"
          className="md:absolute md:right-0 w-9 h-9 rounded-xl bg-white/5 border border-white/10 text-[#a855f7] hover:bg-[#a855f7] hover:text-white flex items-center justify-center transition-all hover:-translate-y-0.5"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      </div>
    </footer>
  );
}
