import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ChevronDown, Copy, Mail, MessageSquare, Send, User } from 'lucide-react';
import { CONTACT_PERSONAS, CONTACT_PURPOSES } from '../data/portfolioData';

export function Contact() {
  const sectionRef = useRef<HTMLElement | null>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [purpose, setPurpose] = useState('');
  const [message, setMessage] = useState('');

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isUserActive, setIsUserActive] = useState(false);

  const [placeholders, setPlaceholders] = useState({
    name: '',
    email: '',
    purpose: 'Selecione o assunto principal...',
    message: '',
  });

  // Typewriter placeholder engine inspired by DevHQ
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || isUserActive) return;

    let inView = false;
    let rafTimer: number | null = null;
    let personaIdx = 0;
    let phase: 'typing' | 'holding' | 'deleting' = 'typing';
    let progress = 0;

    const tick = () => {
      if (!inView || isUserActive) return;
      const persona = CONTACT_PERSONAS[personaIdx];
      const maxLen = Math.max(persona.name.length, persona.email.length, persona.message.length);

      if (phase === 'typing') {
        progress += 2;
        const ratio = Math.min(1, progress / maxLen);
        setPlaceholders({
          name: persona.name.slice(0, Math.round(persona.name.length * ratio)),
          email: persona.email.slice(0, Math.round(persona.email.length * ratio)),
          purpose: ratio > 0.35 ? persona.purpose : 'Selecione o assunto principal...',
          message: persona.message.slice(0, Math.round(persona.message.length * ratio)),
        });

        if (progress >= maxLen) {
          phase = 'holding';
          rafTimer = window.setTimeout(tick, 2400);
          return;
        }
        rafTimer = window.setTimeout(tick, 45);
      } else if (phase === 'holding') {
        phase = 'deleting';
        rafTimer = window.setTimeout(tick, 40);
      } else {
        progress -= 4;
        const ratio = Math.max(0, progress / maxLen);
        setPlaceholders({
          name: persona.name.slice(0, Math.round(persona.name.length * ratio)),
          email: persona.email.slice(0, Math.round(persona.email.length * ratio)),
          purpose: ratio > 0.25 ? persona.purpose : 'Selecione o assunto principal...',
          message: persona.message.slice(0, Math.round(persona.message.length * ratio)),
        });

        if (progress <= 0) {
          phase = 'typing';
          progress = 0;
          personaIdx = (personaIdx + 1) % CONTACT_PERSONAS.length;
          rafTimer = window.setTimeout(tick, 350);
          return;
        }
        rafTimer = window.setTimeout(tick, 28);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          inView = entry.isIntersecting;
          if (inView && rafTimer === null) {
            tick();
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
      if (rafTimer !== null) clearTimeout(rafTimer);
    };
  }, [isUserActive]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !purpose || !message.trim()) {
      setStatusMessage({
        type: 'error',
        text: 'Preencha nome, e-mail, assunto e mensagem antes de enviar.',
      });
      return;
    }

    const subject = encodeURIComponent(`[Portfólio] ${purpose} — ${name.trim()}`);
    const body = encodeURIComponent(
      `Nome: ${name.trim()}\nE-mail: ${email.trim()}\nAssunto: ${purpose}\n\nMensagem:\n${message.trim()}`
    );

    window.location.href = `mailto:lucasa.libonatti@gmail.com?subject=${subject}&body=${body}`;
    setStatusMessage({
      type: 'success',
      text: 'Seu cliente de e-mail foi aberto com a mensagem pronta! Você também pode copiar lucasa.libonatti@gmail.com abaixo.',
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('lucasa.libonatti@gmail.com');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setStatusMessage({
        type: 'success',
        text: 'E-mail direto: lucasa.libonatti@gmail.com | WhatsApp: (11) 99310-0742',
      });
    }
  };

  return (
    <section className="py-16 px-5 max-w-[900px] mx-auto relative z-[2]" id="contact" ref={sectionRef}>
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
        className="flex flex-col items-center gap-9"
      >
        <h2 className="section-title mb-0">
          Entre em Contato - <span className="purple-text">FALE COMIGO!</span>
        </h2>

        <p className="text-center text-[0.98rem] font-medium max-w-[600px] mx-auto leading-relaxed shimmer-text">
          Aberto a oportunidades de estágio em TI / Desenvolvimento, colaborações técnicas e troca de ideias sobre IA e software.
        </p>

        <div className="contact-card">
          <form onSubmit={handleSubmit} className="flex flex-col gap-9 w-full">
            {/* Nome */}
            <div className="form-group-underline">
              <label htmlFor="contact-name">NOME</label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onFocus={() => setIsUserActive(true)}
                onChange={(e) => {
                  setIsUserActive(true);
                  setName(e.target.value);
                }}
                placeholder={placeholders.name || 'Seu nome completo'}
                maxLength={100}
                className="form-input-underline"
              />
              <User className="w-5 h-5 text-gray-500 absolute right-0 top-9 pointer-events-none" />
            </div>

            {/* E-mail */}
            <div className="form-group-underline">
              <label htmlFor="contact-email">E-MAIL</label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onFocus={() => setIsUserActive(true)}
                onChange={(e) => {
                  setIsUserActive(true);
                  setEmail(e.target.value);
                }}
                placeholder={placeholders.email || 'voce@empresa.com.br'}
                maxLength={100}
                className="form-input-underline"
              />
              <Mail className="w-5 h-5 text-gray-500 absolute right-0 top-9 pointer-events-none" />
            </div>

            {/* Custom Glass Dropdown */}
            <div className="form-group-underline">
              <label id="purpose-label">ASSUNTO</label>
              <div
                role="combobox"
                aria-labelledby="purpose-label"
                aria-expanded={dropdownOpen}
                aria-haspopup="listbox"
                tabIndex={0}
                onClick={() => {
                  setIsUserActive(true);
                  setDropdownOpen((o) => !o);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setDropdownOpen((o) => !o);
                  } else if (e.key === 'Escape') {
                    setDropdownOpen(false);
                  }
                }}
                className="relative cursor-pointer select-none outline-none"
              >
                <div
                  className={`flex items-center justify-between py-3 pr-2 border-b-2 transition-colors ${
                    dropdownOpen || purpose ? 'border-[#a855f7]' : 'border-[#333]'
                  }`}
                >
                  <span className={`truncate text-[1.02rem] ${purpose ? 'text-white' : 'text-gray-500'}`}>
                    {purpose || placeholders.purpose}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${
                      dropdownOpen ? 'rotate-180 text-[#a855f7]' : ''
                    }`}
                  />
                </div>

                {dropdownOpen && (
                  <ul
                    role="listbox"
                    className="absolute left-0 top-[calc(100%+8px)] w-full bg-[#12121a]/95 backdrop-blur-xl border border-purple-500/35 rounded-xl p-2 shadow-[0_15px_45px_rgba(0,0,0,0.85)] z-50 space-y-1"
                  >
                    {CONTACT_PURPOSES.map((option) => (
                      <li
                        key={option}
                        role="option"
                        aria-selected={purpose === option}
                        onClick={(e) => {
                          e.stopPropagation();
                          setPurpose(option);
                          setDropdownOpen(false);
                        }}
                        className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm transition-all cursor-pointer ${
                          purpose === option
                            ? 'bg-purple-500/25 text-white font-semibold'
                            : 'text-gray-300 hover:bg-purple-500/15 hover:text-white'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            purpose === option ? 'bg-[#a855f7] shadow-[0_0_8px_#a855f7]' : 'bg-purple-500/35'
                          }`}
                        />
                        <span>{option}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {/* Mensagem */}
            <div className="form-group-underline">
              <label htmlFor="contact-message">MENSAGEM</label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onFocus={() => setIsUserActive(true)}
                onChange={(e) => {
                  setIsUserActive(true);
                  setMessage(e.target.value);
                }}
                placeholder={placeholders.message || 'Escreva sua mensagem...'}
                maxLength={2500}
                className="form-input-underline resize-none leading-relaxed"
              />
              <MessageSquare className="w-5 h-5 text-gray-500 absolute right-0 top-9 pointer-events-none" />
            </div>

            {statusMessage && (
              <div
                role="status"
                aria-live="polite"
                className={`text-sm font-medium text-center ${
                  statusMessage.type === 'success' ? 'text-emerald-400' : 'text-rose-400'
                }`}
              >
                {statusMessage.text}
              </div>
            )}

            <button type="submit" className="btn-resume w-full py-4 text-base">
              <span>Enviar Mensagem</span>
              <Send className="w-4 h-4" />
            </button>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-gray-400">
              <span>São Paulo, SP · (11) 99310-0742</span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 text-purple-300 hover:text-white transition-colors"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">E-mail copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copiar lucasa.libonatti@gmail.com</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </section>
  );
}
