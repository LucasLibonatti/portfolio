import { useCallback, useState } from 'react';
import { About } from './components/About';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { CustomCursor } from './components/CustomCursor';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Preloader } from './components/Preloader';
import { Profiles } from './components/Profiles';
import { Projects } from './components/Projects';
import { ResumeModal } from './components/ResumeModal';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { Skills } from './components/Skills';
import { StarfieldBackground } from './components/StarfieldBackground';

export function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  return (
    <>
      <ScrollProgressBar />
      <Navbar />
      <Preloader onComplete={handlePreloaderComplete} />
      <CustomCursor />
      <StarfieldBackground />

      <Hero ready={preloaderDone} onOpenResume={() => setResumeOpen(true)} />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Certifications />
      <Profiles />
      <Contact />
      <Footer />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}

export default App;
