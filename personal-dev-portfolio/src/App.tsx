// import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import './App.css'
import { useState } from 'react';
import { StarfieldCanvas } from './components/common/StarfieldCanvas';
import { CompassBar } from './components/hud/CompassBar';
import { LevelFooter } from './components/hud/LevelFooter';
import { ContactScreen } from './components/screens/ContactScreen';
import { HubScreen } from './components/screens/HubScreen';
import { ProjectsScreen } from './components/screens/ProjectsScreen';
import { ResumeScreen } from './components/screens/ResumeScreen';
import { SkillsScreen } from './components/screens/SkillsScreen';
import { useSpatialNavigation } from './hooks/useSpatialNavigation';

function App() {
  const [muted, setMuted] = useState(false);
  const { coords, activeScreen, navigateTo } = useSpatialNavigation(muted);

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#05070a] text-[#e6e2d8]">
      {/* Parallax Starfield & Snow Canvas */}
      <StarfieldCanvas coords={coords} />

      {/* Top Compass HUD */}
      <CompassBar
        activeScreen={activeScreen}
        onNavigate={navigateTo}
        muted={muted}
        onToggleMute={() => setMuted((prev) => !prev)}
      />

      {/* 3x3 Spatial Camera Rig */}
      <main
        className="relative z-10 h-[300vh] w-[300vw] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
        style={{
          transform: `translate3d(${-(coords.x + 1) * 100}vw, ${-(coords.y + 1) * 100}vh, 0)`,
        }}
      >
        {/* Top (0, -1): Skills / Constellations */}
        <section className="absolute left-[100vw] top-0 h-screen w-screen">
          <SkillsScreen
            isActive={activeScreen === 'skills'}
            onNavigate={navigateTo}
            muted={muted}
          />
        </section>

        {/* Left (-1, 0): Items / Projects */}
        <section className="absolute left-0 top-[100vh] h-screen w-screen">
          <ProjectsScreen
            isActive={activeScreen === 'projects'}
            onNavigate={navigateTo}
            muted={muted}
          />
        </section>

        {/* Center (0, 0): Character Hub */}
        <section className="absolute left-[100vw] top-[100vh] h-screen w-screen">
          <HubScreen
            isActive={activeScreen === 'hub'}
            onNavigate={navigateTo}
            muted={muted}
          />
        </section>

        {/* Right (1, 0): Magic & Quest Journal / Resume */}
        <section className="absolute left-[200vw] top-[100vh] h-screen w-screen">
          <ResumeScreen
            isActive={activeScreen === 'resume'}
            onNavigate={navigateTo}
            muted={muted}
          />
        </section>

        {/* Bottom (0, 1): World Map & Courier / Contact */}
        <section className="absolute left-[100vw] top-[200vh] h-screen w-screen">
          <ContactScreen
            isActive={activeScreen === 'contact'}
            onNavigate={navigateTo}
            muted={muted}
          />
        </section>
      </main>

      {/* Bottom Level & Hint HUD */}
      <LevelFooter activeScreen={activeScreen} />
    </div>
  );
}

export default App
