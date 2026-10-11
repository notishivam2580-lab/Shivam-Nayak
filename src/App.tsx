import { useState, useEffect } from 'react';
import { CyberBackground } from './components/CyberBackground';
import { Navbar } from './components/Navbar';
import { SocialSidebar } from './components/SocialSidebar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Projects } from './components/Projects';
import { TechStack } from './components/TechStack';
import { Process } from './components/Process';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/Modals/ProjectModal';
import { ServiceModal } from './components/Modals/ServiceModal';
import { AboutModal } from './components/Modals/AboutModal';
import { ContactModal } from './components/Modals/ContactModal';
import { AudioAmbience } from './components/AudioAmbience';
import type { Project, Service } from './types';

export function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [isAboutModalOpen, setIsAboutModalOpen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  // Active section scroll spy
  useEffect(() => {
    const sections = ['hero', 'about', 'services', 'projects', 'tools', 'process', 'testimonials', 'contact'];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen text-slate-100 selection:bg-pink-600 selection:text-white">
      {/* Subtle CRT scanline overlay */}
      <div className="scanline-overlay" />

      {/* Cyberpunk canvas particles and ambient glows */}
      <CyberBackground />

      {/* Fixed Navigation Bar */}
      <Navbar
        onOpenContact={() => setIsContactModalOpen(true)}
        activeSection={activeSection}
      />

      {/* Left Vertical Social Quick Navigation */}
      <SocialSidebar
        onOpenContact={() => setIsContactModalOpen(true)}
      />

      {/* Main Content Area */}
      <main style={{ position: 'relative', zIndex: 1 }}>
        <Hero
          onOpenContact={() => setIsContactModalOpen(true)}
        />

        <About
          onOpenAboutModal={() => setIsAboutModalOpen(true)}
        />

        <Services
          onSelectService={(srv) => setSelectedService(srv)}
        />

        <Projects
          onSelectProject={(proj) => setSelectedProject(proj)}
        />

        <TechStack />

        <Process />

        <Testimonials />

        <Contact
          onStartProject={() => setIsContactModalOpen(true)}
        />
      </main>

      {/* Footer */}
      <Footer />

      {/* Optional Ambient Cyber Synthesizer Toggle */}
      <AudioAmbience />

      {/* Modals */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenContact={() => setIsContactModalOpen(true)}
      />

      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onOpenContact={() => setIsContactModalOpen(true)}
      />

      <AboutModal
        isOpen={isAboutModalOpen}
        onClose={() => setIsAboutModalOpen(false)}
        onOpenContact={() => setIsContactModalOpen(true)}
      />

      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
      />
    </div>
  );
}

export default App;
