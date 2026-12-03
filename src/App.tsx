import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { DeferredSection } from './components/DeferredSection';
import { Footer } from './components/Footer';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { PORTFOLIO_PROJECTS, PortfolioProject } from './data/studioData';
import { useLanguage } from './i18n/LanguageContext';

// Code-split Priority 2, Priority 3 & Heavy interactive modules
const ArchitecturalScene3D = lazy(() =>
  import('./components/ArchitecturalScene3D').then((m) => ({
    default: m.ArchitecturalScene3D,
  }))
);
const ServicesSection = lazy(() =>
  import('./components/ServicesSection').then((m) => ({
    default: m.ServicesSection,
  }))
);
const BeforeAfterSection = lazy(() =>
  import('./components/BeforeAfterSection').then((m) => ({
    default: m.BeforeAfterSection,
  }))
);
const PortfolioSection = lazy(() =>
  import('./components/PortfolioSection').then((m) => ({
    default: m.PortfolioSection,
  }))
);
const StudioGallerySection = lazy(() =>
  import('./components/StudioGallerySection').then((m) => ({
    default: m.StudioGallerySection,
  }))
);
const ProjectDetailView = lazy(() =>
  import('./components/ProjectDetailView').then((m) => ({
    default: m.ProjectDetailView,
  }))
);
const ProcessAndWhySection = lazy(() =>
  import('./components/ProcessAndWhySection').then((m) => ({
    default: m.ProcessAndWhySection,
  }))
);
const MaterialsAndSocialSection = lazy(() =>
  import('./components/MaterialsAndSocialSection').then((m) => ({
    default: m.MaterialsAndSocialSection,
  }))
);
const ConsultationSection = lazy(() =>
  import('./components/ConsultationSection').then((m) => ({
    default: m.ConsultationSection,
  }))
);

export default function App() {
  const { t } = useLanguage();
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
  const [forceMountAll, setForceMountAll] = useState<boolean>(false);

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

  useEffect(() => {
    const timers = new WeakMap<HTMLElement, number>();
    const selector =
      'button:not(:disabled), [role="button"]:not([aria-disabled="true"]), [role="tab"], a[href*="wa.me"][class*="bg-"], a[href*="wa.me"][class*="border"], a[href^="tel:"][class*="border"], a[href*="instagram.com"][class*="border"], a[href*="instagram.com"][class*="bg-"]';

    const handleGlobalClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const button = event.target.closest<HTMLElement>(selector);
      if (!button) return;

      const existingTimer = timers.get(button);
      if (existingTimer) {
        window.clearTimeout(existingTimer);
      }

      button.setAttribute('data-btn-clicked', 'true');
      const timer = window.setTimeout(() => {
        button.removeAttribute('data-btn-clicked');
        timers.delete(button);
      }, 440);
      timers.set(button, timer);
    };

    document.addEventListener('click', handleGlobalClick, {
      capture: true,
      passive: true,
    });
    return () => {
      document.removeEventListener('click', handleGlobalClick, { capture: true });
    };
  }, []);

  const scrollToSection = useCallback(
    (sectionId: string) => {
      if (
        sectionId !== 'home' &&
        sectionId !== 'about' &&
        !forceMountAll
      ) {
        setForceMountAll(true);
      }

      if (selectedProject) {
        setSelectedProject(null);
        if (window.location.hash.startsWith('#project/')) {
          history.pushState(null, '', `#${sectionId}`);
        }
        requestAnimationFrame(() => {
          setTimeout(() => {
            document
              .getElementById(sectionId)
              ?.scrollIntoView({ behavior: 'smooth' });
          }, 80);
        });
      } else {
        requestAnimationFrame(() => {
          document
            .getElementById(sectionId)
            ?.scrollIntoView({ behavior: 'smooth' });
        });
      }
    },
    [selectedProject, forceMountAll]
  );

  const handleSelectProject = useCallback((project: PortfolioProject) => {
    setSelectedProject(project);
    window.location.hash = `project/${project.slug}`;
  }, []);

  const handleBackToPortfolio = useCallback(() => {
    setSelectedProject(null);
    setForceMountAll(true);
    history.pushState(null, '', '#portfolio');
    requestAnimationFrame(() => {
      setTimeout(() => {
        document
          .getElementById('portfolio')
          ?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    });
  }, []);

  const handleBookConsultation = useCallback(
    (contextNote?: string) => {
      if (contextNote) {
        setConsultationNote(contextNote);
      }
      scrollToSection('contact');
    },
    [scrollToSection]
  );

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip flex flex-col bg-[#F7F4EE] text-[#1E201E]">
      <ScrollProgressBar />
      <Navbar
        onNavigateSection={scrollToSection}
        isProjectView={Boolean(selectedProject)}
      />

      {selectedProject ? (
        <Suspense
          fallback={
            <div className="min-h-screen bg-[#F7F4EE] pt-28 flex items-center justify-center text-sm text-[#5C7060]">
              {t.projectDetail.loadingShowcase}
            </div>
          }
        >
          <ProjectDetailView
            project={selectedProject}
            onBack={handleBackToPortfolio}
            onSelectProject={handleSelectProject}
            onBookConsultation={handleBookConsultation}
          />
          <ConsultationSection prefilledNote={consultationNote} />
        </Suspense>
      ) : (
        <main className="flex-1 w-full max-w-full overflow-x-clip">
          {/* Priority 1: Immediate Hero & Brand Intro */}
          <HeroSection
            onExploreProjects={() => scrollToSection('portfolio')}
            onBookConsultation={() => handleBookConsultation()}
          />
          <AboutSection onExploreServices={() => scrollToSection('services')} />

          {/* Priority 2 & 3: Lazy-split & Intersection-deferred Sections */}
          <DeferredSection
            anchorId="spatial-experience"
            minHeight="680px"
            bgClassName="bg-[#13221C]"
            forceMount={forceMountAll}
          >
            <ArchitecturalScene3D />
          </DeferredSection>

          <DeferredSection
            anchorId="services"
            minHeight="900px"
            bgClassName="bg-[#FCF9F4]"
            forceMount={forceMountAll}
          >
            <ServicesSection
              onConsultService={(serviceTitle) =>
                handleBookConsultation(serviceTitle)
              }
            />
          </DeferredSection>

          <DeferredSection
            anchorId="before-after"
            minHeight="760px"
            bgClassName="bg-[#EFEAE0]"
            forceMount={forceMountAll}
          >
            <BeforeAfterSection
              onBookConsultation={(spaceTitle) =>
                handleBookConsultation(spaceTitle)
              }
            />
          </DeferredSection>

          <DeferredSection
            anchorId="portfolio"
            minHeight="920px"
            bgClassName="bg-[#F7F4EE]"
            forceMount={forceMountAll}
          >
            <PortfolioSection onSelectProject={handleSelectProject} />
          </DeferredSection>

          <DeferredSection
            anchorId="studio-gallery"
            minHeight="960px"
            bgClassName="bg-[#FCF9F4]"
            forceMount={forceMountAll}
          >
            <StudioGallerySection
              onBookConsultation={(note) => handleBookConsultation(note)}
            />
          </DeferredSection>

          <DeferredSection
            anchorId="process"
            minHeight="840px"
            bgClassName="bg-[#162A22]"
            forceMount={forceMountAll}
          >
            <ProcessAndWhySection />
          </DeferredSection>

          <DeferredSection
            anchorId="materials"
            minHeight="900px"
            bgClassName="bg-[#EFEAE0]"
            forceMount={forceMountAll}
          >
            <MaterialsAndSocialSection />
          </DeferredSection>

          <DeferredSection
            anchorId="contact"
            minHeight="760px"
            bgClassName="bg-[#EFEAE0]"
            forceMount={forceMountAll}
          >
            <ConsultationSection prefilledNote={consultationNote} />
          </DeferredSection>
        </main>
      )}

      <Footer onNavigateSection={scrollToSection} />
      <FloatingWhatsAppButton />
    </div>
  );
}
