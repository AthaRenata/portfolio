import { useMemo, useState } from 'react';
import { PORTFOLIO_DATA, SECTIONS } from './data/portfolioData';
import { useActiveSection } from './hooks/useActiveSection';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useToast } from './hooks/useToast';
import { SvgDefs } from './components/SvgDefs';
import { Navbar } from './components/Navbar';
import { AltitudeHud } from './components/AltitudeHud';
import { ExosphereHero } from './components/ExosphereHero';
import { ThermosphereAbout } from './components/ThermosphereAbout';
import { MesosphereStack } from './components/MesosphereStack';
import { StratosphereExperience } from './components/StratosphereExperience';
import { TroposphereProjects } from './components/TroposphereProjects';
import { UndergroundContact } from './components/UndergroundContact';
import { Toast } from './components/Toast';

export default function App() {
  const reducedMotion = useReducedMotion();
  const sectionIds = useMemo(() => SECTIONS.map((s) => s.id), []);
  const activeSectionIndex = useActiveSection(sectionIds);
  const { toast, showToast } = useToast();
  const [modalOpen, setModalOpen] = useState(false);

  const { profile, education, award, skillTabs, skills, experiences, projects, contact } =
    PORTFOLIO_DATA;

  return (
    <>
      <SvgDefs />

      <Navbar
        initials={profile.initials}
        cvHref={profile.cvHref}
        activeSectionId={SECTIONS[activeSectionIndex]?.id}
        onCvMissing={showToast}
      />

      <AltitudeHud
        sections={SECTIONS}
        activeIndex={activeSectionIndex}
        reducedMotion={reducedMotion}
      />

      <main>
        <ExosphereHero profile={profile} reducedMotion={reducedMotion} />

        <ThermosphereAbout profile={profile} education={education} award={award} />

        <MesosphereStack tabs={skillTabs} skills={skills} />

        <StratosphereExperience
          experiences={experiences}
          reducedMotion={reducedMotion}
          modalOpen={modalOpen}
        />

        <TroposphereProjects
          projects={projects}
          onNotify={showToast}
          onModalChange={setModalOpen}
        />

        <UndergroundContact
          profileName={profile.name}
          contact={contact}
          reducedMotion={reducedMotion}
          onCopyEmail={showToast}
        />
      </main>

      <Toast message={toast.message} visible={toast.visible} />
    </>
  );
}
