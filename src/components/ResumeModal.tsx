import { useEffect } from 'react';
import { Download, ExternalLink, X } from 'lucide-react';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resumeModalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[9998] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div className="glass-card max-w-[1000px] w-full p-6 md:p-9 relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar modal de currículo"
          className="absolute top-4 right-5 w-10 h-10 rounded-full bg-white/10 border border-white/20 text-gray-200 hover:bg-purple-500/25 hover:border-purple-400 hover:text-white hover:rotate-90 transition-all flex items-center justify-center z-10"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 id="resumeModalTitle" className="text-2xl md:text-3xl font-bold mb-5 text-white">
          Meu Currículo - <span className="purple-text">NO PAPEL!</span>
        </h2>

        <div className="w-full h-[65vh] min-h-[420px] rounded-xl overflow-hidden bg-white border border-white/10">
          <iframe
            src="/Curriculo-Lucas-Libonatti.pdf"
            title="Currículo de Lucas Alexander Libonatti"
            className="w-full h-full border-0"
          />
        </div>

        <div className="mt-5 flex flex-wrap justify-center gap-4">
          <a
            href="/Curriculo-Lucas-Libonatti.pdf"
            download="Curriculo-Lucas-Libonatti.pdf"
            className="btn-resume"
          >
            <Download className="w-4 h-4" />
            <span>Baixar PDF</span>
          </a>
          <a
            href="/Curriculo-Lucas-Libonatti.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-resume"
          >
            <ExternalLink className="w-4 h-4" />
            <span>Abrir em Nova Aba</span>
          </a>
        </div>
      </div>
    </div>
  );
}
