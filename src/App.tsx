import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ArchitecturalScene3D } from './components/ArchitecturalScene3D';
import { ServicesSection } from './components/ServicesSection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ProjectDetailView } from './components/ProjectDetailView';
import { ProcessAndWhySection } from './components/ProcessAndWhySection';
import { MaterialsAndSocialSection } from './components/MaterialsAndSocialSection';
import { ConsultationSection } from './components/ConsultationSection';
import { Footer } from './components/Footer';
import { PORTFOLIO_PROJECTS, PortfolioProject } from './data/studioData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(
    () => {
      if (typeof window === 'undefined') return null;
      const hash = window.location.hash;
      if (hash.startsWith('#project/')) {
        const slug = hash.replace('#project/', '');
        return PORTFOLIO_PROJECTS.find((p) => p.slug === slug) || null;
      }
      return null;
    }
  );
  const [consultationNote, setConsultationNote] = useState<string>('');

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#project/')) {
        const slug = hash.replace('#project/', '');
        const match = PORTFOLIO_PROJECTS.find((p) => p.slug === slug) || null;
        setSelectedProject(match);
      } else {
        setSelectedProject(null);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const scrollToSection = (sectionId: string) => {
    if (selectedProject) {
      setSelectedProject(null);
      if (window.location.hash.startsWith('#project/')) {
        history.pushState(null, '', `#${sectionId}`);
      }
      requestAnimationFrame(() => {
        setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }, 50);
      });
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectProject = (project: PortfolioProject) => {
    setSelectedProject(project);
    window.location.hash = `project/${project.slug}`;
  };

  const handleBackToPortfolio = () => {
    setSelectedProject(null);
    history.pushState(null, '', '#portfolio');
    requestAnimationFrame(() => {
      setTimeout(() => {
        document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
      }, 40);
    });
  };

  const handleBookConsultation = (contextNote?: string) => {
    if (contextNote) {
      setConsultationNote(contextNote);
    }
    scrollToSection('contact');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F4EE] text-[#1E201E]">
      <Navbar
        onNavigateSection={scrollToSection}
        isProjectView={Boolean(selectedProject)}
      />

      {selectedProject ? (
        <>
          <ProjectDetailView
            project={selectedProject}
            onBack={handleBackToPortfolio}
            onSelectProject={handleSelectProject}
            onBookConsultation={handleBookConsultation}
          />
          <ConsultationSection prefilledNote={consultationNote} />
        </>
      ) : (
        <main className="flex-1">
          <HeroSection
            onExploreProjects={() => scrollToSection('portfolio')}
            onBookConsultation={() => handleBookConsultation()}
          />
          <AboutSection onExploreServices={() => scrollToSection('services')} />
          <ArchitecturalScene3D />
          <ServicesSection
            onConsultService={(serviceTitle) => handleBookConsultation(serviceTitle)}
          />
          <BeforeAfterSection
            onBookConsultation={(spaceTitle) => handleBookConsultation(spaceTitle)}
          />
          <PortfolioSection onSelectProject={handleSelectProject} />
          <ProcessAndWhySection />
          <MaterialsAndSocialSection />
          <ConsultationSection prefilledNote={consultationNote} />
        </main>
      )}

      <Footer onNavigateSection={scrollToSection} />
    </div>
  );
}
