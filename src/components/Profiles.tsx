import { motion } from 'framer-motion';
import { Github, Globe, Linkedin, Mail } from 'lucide-react';
import { PROFILE_LINKS, type ProfileLinkItem } from '../data/portfolioData';

function renderProfileIcon(type: ProfileLinkItem['iconType']) {
  switch (type) {
    case 'linkedin':
      return <Linkedin className="w-8 h-8 text-[#0077b5]" />;
    case 'github':
      return <Github className="w-8 h-8 text-white" />;
    case 'globe':
      return <Globe className="w-8 h-8 text-purple-400" />;
    case 'mail':
    default:
      return <Mail className="w-8 h-8 text-rose-400" />;
  }
}

export function Profiles() {
  return (
    <section className="py-20 pb-28 px-5 max-w-[1000px] mx-auto relative z-[2]" id="profiles">
      <motion.h2
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7 }}
        className="section-title"
      >
        Presença Online - <span className="purple-text">REDE DEV!</span>
      </motion.h2>

      <div className="flex flex-col items-center text-center mb-11 gap-5">
        <div className="profile-img-main">
          <div className="w-full h-full rounded-full bg-gradient-to-br from-[#1b112f] via-[#101018] to-[#0b0b0f] flex items-center justify-center relative z-[3] border-2 border-white/10">
            <span className="font-['VALORANT','Inter',sans-serif] text-3xl text-purple-300 tracking-wider select-none">
              LL
            </span>
          </div>
        </div>
        <div>
          <h3 className="text-[2rem] font-extrabold text-white tracking-tight drop-shadow-[0_0_20px_rgba(168,85,247,0.5)]">
            Lucas Alexander Libonatti
          </h3>
          <p className="font-['VALORANT','Inter',sans-serif] text-[1.15rem] text-[#a855f7] tracking-[2px] mt-1">
            @lucaslibonatti
          </p>
        </div>
      </div>

      <div className="profiles-grid">
        {PROFILE_LINKS.map((item, idx) => {
          const isExternal = item.url.startsWith('http');
          return (
            <motion.a
              key={item.id}
              href={item.url}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noopener noreferrer' : undefined}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="profile-card"
            >
              <div className="profile-icon h-12 w-12 flex items-center justify-center">
                {renderProfileIcon(item.iconType)}
              </div>
              <div>
                <h3 className="text-[1.15rem] font-bold text-white mb-1">{item.name}</h3>
                <p className="text-gray-400 text-[0.82rem] font-semibold uppercase tracking-widest">
                  {item.actionLabel}
                </p>
              </div>
            </motion.a>
          );
        })}
      </div>

      <p className="text-center mt-8 text-[1.02rem] font-medium shimmer-text">
        Explore meus repositórios, conexões ou entre em contato clicando nos cards acima!
      </p>
    </section>
  );
}
