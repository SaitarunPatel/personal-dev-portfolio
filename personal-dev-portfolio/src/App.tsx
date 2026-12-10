import { useState, useRef, useCallback, useEffect } from 'react';
import './App.css';

// Import Screens
import { CenterAboutMe } from './components/CenterAboutMe';
import { TopSkills } from './components/TopSkills';
import { DownContact } from './components/DownContact';
import { RightResume } from './components/RightResume';
import { LeftProjects } from './components/LeftProjects';
// Import helpers
import { SkyrimAtmosphereCanvas } from './components/helpers/SkyrimAtmosphereCanvas';
import { SkyrimCompassHUD } from './components/helpers/SkyrimCompassHUD';
import { useSkyrimAudio } from './helpers/useSkyrimAudio';

// Import Data
import { SCREENS, VALID_NODES } from './data/NavigationData';
import { INVENTORY_PROJECTS } from './data/InventoryProjects';
import { CHRONICLE_SECTIONS, CHRONICLE_MISC_DATA } from './data/ChronicleSection';
import { CONSTELLATIONS } from './data/Constellations';
import { MAP_LOCATIONS } from './data/MapLocations';

function App() {
  // Parse initial URL hash if present
  const getInitialCoords = () => {
    if (typeof window === 'undefined') return { x: 0, y: 0 };
    const h = window.location.hash.toLowerCase();
    const match = Object.values(SCREENS).find((s) => s.hash === h);
    // console.log("x: " + match.x)
    // console.log("y: " + match.y)
    return match ? { x: match.x, y: match.y } : { x: 0, y: 0 };
  };
  
  const [coords, setCoords] = useState(getInitialCoords);
  const [arrivalCount, setArrivalCount] = useState(0);

  // Inventory (Left Screen) state
  const [InventoryProjects, setInventoryProjects] = useState(INVENTORY_PROJECTS);

  // Chronicle / Resume (Right Screen) state
  const [chronicleData, setChronicleData] = useState(CHRONICLE_SECTIONS);
  
  // Constellation Skills (Top Screen) state
  const [constellationsData, setConstellationsData] = useState(CONSTELLATIONS);
  
  // World Map / Contact (Bottom Screen) state
  const [MapsData, setMapsData] = useState(MAP_LOCATIONS);
  const [courierCopied, setCourierCopied] = useState(false);

  const { soundEnabled, toggleSound, playTransitionWhoosh, playMenuTick } = useSkyrimAudio();

  // Touch swipe tracking
  const touchStartRef = useRef({ x: 0, y: 0, time: 0 });

  // Navigate to valid (x, y) coordinates and sync URL hash
  const navigateTo = useCallback(
    (targetX, targetY) => {
      const validNode = VALID_NODES.find((n) => n.x === targetX && n.y === targetY);
      if (!validNode) return;
      if (targetX === coords.x && targetY === coords.y) return;

      playTransitionWhoosh();
      setCoords({ x: targetX, y: targetY });
      setArrivalCount((c) => c + 1);

      const screenMeta = SCREENS[validNode.key];
      if (screenMeta && typeof window !== 'undefined') {
        window.history.replaceState(null, '', screenMeta.hash);
      }
    },
    [coords, playTransitionWhoosh]
  );

  // Cardinal step logic (Skyrim 4-Way Cross Menu behavior)
  const stepCardinal = useCallback(
    (dx, dy) => {
      const nextX = coords.x + dx;
      const nextY = coords.y + dy;

      if (VALID_NODES.some((n) => n.x === nextX && n.y === nextY)) {
        navigateTo(nextX, nextY);
        return;
      }

      // If on an outer branch and user presses perpendicular direction, smoothly return to Center Hub
      if (coords.x !== 0 || coords.y !== 0) {
        navigateTo(0, 0);
      }
    },
    [coords, navigateTo]
  );

  // Listen to browser hashchange
  useEffect(() => {
    const onHashChange = () => {
      const next = getInitialCoords();
      setCoords(next);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Global Keyboard Navigation: WASD, Arrow Keys, Escape, Tab
  useEffect(() => {
    const handleKeyDown = (e) => {
      const activeTag = document.activeElement?.tagName?.toLowerCase();
      const isInputFocused =
        activeTag === 'input' || activeTag === 'textarea' || activeTag === 'select';

      if (e.key === 'Escape') {
        if (isInputFocused) {
          document.activeElement.blur();
        } else {
          navigateTo(0, 0);
        }
        return;
      }

      if (e.key === 'Tab' && !isInputFocused) {
        e.preventDefault();
        navigateTo(0, 0);
        return;
      }

      if (isInputFocused) return;

      switch (e.key) {
        case 'ArrowLeft':
        case 'a':
        case 'A':
          e.preventDefault();
          stepCardinal(-1, 0);
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          e.preventDefault();
          stepCardinal(1, 0);
          break;
        case 'ArrowUp':
        case 'w':
        case 'W':
          e.preventDefault();
          stepCardinal(0, -1);
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          e.preventDefault();
          stepCardinal(0, 1);
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navigateTo, stepCardinal]);

  // Touch Swipe Handlers for mobile/tablet
  const handleTouchStart = (e) => {
    if (e.touches.length !== 1) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
      time: Date.now()
    };
  };

  const handleTouchEnd = (e) => {
    if (e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    const dt = Date.now() - touchStartRef.current.time;

    if (dt > 650) return;
    if (Math.abs(dx) < 65 && Math.abs(dy) < 65) return;

    if (Math.abs(dx) > Math.abs(dy)) {
      stepCardinal(dx > 0 ? -1 : 1, 0);
    } else {
      stepCardinal(0, dy > 0 ? -1 : 1);
    }
  };

  // 3x3 Spatial Camera Translation
  // Center (0,0) shifts stage by (-100vw, -100vh) so center cell is framed in viewport
  const cameraTransform = `translate3d(${-(coords.x + 1) * 100}vw, ${
    -(coords.y + 1) * 100
  }vh, 0)`;

  return (
    <div
      // onTouchStart={handleTouchStart}
      // onTouchEnd={handleTouchEnd}
      className="relative w-screen h-screen overflow-hidden bg-[#090b0e] text-[#e5e7eb] select-none font-sans"
    >
      {/* Deep Atmospheric Midnight Gradient + Cosmic Nebula Layer */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 35%, #131926 0%, #0b0e14 55%, #07090c 100%)',
        }}
      />

      {/* Parallax Starlight & Drifting Ash/Snow Particle Canvas */}
      <SkyrimAtmosphereCanvas coords={coords} />

      {/* Subtle Atmospheric Vignette */}
      <div
        className="pointer-events-none fixed inset-0 z-10"
        style={{
          background:
            'radial-gradient(circle at center, transparent 45%, rgba(4, 5, 8, 0.85) 100%)',
        }}
      />

      {/* Courier Address Copied Global Skyrim Banner Notification */}
      {courierCopied && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 px-6 py-2.5 bg-[#0a0c10]/95 border-y border-[#d4af37] shadow-[0_0_25px_rgba(0,0,0,0.9)] animate-skyrim-reveal">
        <div className="flex items-center gap-2.5 font-skyrim-serif text-xs sm:text-sm tracking-[0.22em] text-[#e5e7eb] uppercase">
            <span className="w-2 h-2 rotate-45 bg-[#d4af37]" />
            <span>COURIER ADDRESS COPIED TO CLIPBOARD</span>
            <span className="w-2 h-2 rotate-45 bg-[#d4af37]" />
        </div>
        </div>
      )}

      {/* Top Skyrim Compass HUD */}
      <SkyrimCompassHUD
        coords={coords}
        navigateTo={navigateTo}
        soundEnabled={soundEnabled}
        toggleSound={toggleSound}
        playMenuTick={playMenuTick}
      />

      <main
        className="relative z-20 w-[300vw] h-[300vh] will-change-transform font-skyrim-body"
        style={{
          transform: cameraTransform,
          transition: 'transform 0.72s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        {
          /* ===================================================================
            1. CENTER (0, 0) — CHARACTER & OVERVIEW ("ABOUT ME")
          =================================================================== */
        }
        <CenterAboutMe
          // Variables
          arrivalCount={arrivalCount}
          // Methods
          navigateTo={navigateTo}
          // Sound
          playMenuTick={playMenuTick}
        />

        {
          /* ===================================================================
            2. LEFT (-1, 0) — ITEMS / INVENTORY ("PROJECTS")
          =================================================================== */
        }
        <LeftProjects
          // Variables
          arrivalCount={arrivalCount}
          INVENTORY_PROJECTS={InventoryProjects}
          // Methods
          navigateTo={navigateTo}
          // Sound
          playMenuTick={playMenuTick}
        />

        {
          /* ===================================================================
            3. RIGHT (1, 0) — MAGIC / CHRONICLE ("RESUME & EXPERIENCE")
          =================================================================== */
        }
        <RightResume
          // Variables
          arrivalCount={arrivalCount}
          CHRONICLE_SECTIONS={chronicleData}
          EXP={CHRONICLE_MISC_DATA.EXP}
          SYSSHIPPED={CHRONICLE_MISC_DATA.SYSSHIPPED}
          // Methods
          navigateTo={navigateTo}
          // Sound
          playMenuTick={playMenuTick}
        />

        {
          /* ===================================================================
            4. TOP (0, -1) — SKILLS CONSTELLATION ("TECH STACK")
          =================================================================== */
        }
        <TopSkills
          // Variables
          arrivalCount={arrivalCount}
          CONSTELLATIONS={constellationsData}
          // Methods
          navigateTo={navigateTo}
          // Sound
          playMenuTick={playMenuTick}
        />

        {
          /* ===================================================================
            5. BOTTOM (0, 1) — WORLD MAP / BEACON ("CONTACT & SOCIALS")
          =================================================================== */
        }
        <DownContact
          // Variables
          arrivalCount={arrivalCount}
          MAP_LOCATIONS={MapsData}
          courierCopied={courierCopied}
          // Methods
          setCourierCopied={setCourierCopied}
          navigateTo={navigateTo}
          playTransitionWhoosh={playTransitionWhoosh}
          // Sound
          playMenuTick={playMenuTick}
        />
      </main>
      {/* <button
        onClick={DisplayData}
      >
        PUSH HERE
      </button> */}
    </div>
  )
}

export default App