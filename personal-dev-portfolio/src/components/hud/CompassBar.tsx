import { Volume2, VolumeX } from 'lucide-react';
import { SCREEN_META } from '../../data/portfolioData';
// import { ScreenId } from '../../types/portfolio';
import type { ScreenId } from '../../types/portfolio';
import { playSfx } from '../../utils/soundEngine';

interface CompassBarProps {
  activeScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  muted: boolean;
  onToggleMute: () => void;
}

const COMPASS_TICKS = [
  '·', 'W', '·', 'NW', '·', 'N', '·', 'NE', '·', 'E', '·', 'SE', '·', 'S', '·', 'SW', '·',
];

const QUEST_MARKERS: { screen: ScreenId; title: string; offsetPercent: number }[] = [
  { screen: 'projects', title: 'Items / Projects (West)', offsetPercent: 24 },
  { screen: 'skills', title: 'Skills / Constellations (North)', offsetPercent: 38 },
  { screen: 'hub', title: 'Character Hub (Center)', offsetPercent: 50 },
  { screen: 'resume', title: 'Magic & Journal / Resume (East)', offsetPercent: 62 },
  { screen: 'contact', title: 'World Map / Contact (South)', offsetPercent: 76 },
];

export function CompassBar({
  activeScreen,
  onNavigate,
  muted,
  onToggleMute,
}: CompassBarProps) {
  const currentBearing = SCREEN_META[activeScreen].bearing;
  const shiftPx = -((currentBearing % 360) * 1.4);

  return (
    <header className="fixed top-0 left-0 right-0 z-30 pointer-events-none flex flex-col items-center pt-2.5 px-4">
      <div className="w-full max-w-4xl flex items-center justify-between gap-3">
        {/* Active Location Title */}
        <div className="pointer-events-auto hidden sm:flex items-center gap-2 bg-[#090d14]/75 border border-[#c8aa6e]/25 px-3 py-1 backdrop-blur-sm">
          <span className="text-[#e5c785] text-xs">◆</span>
          <span className="font-skyrim text-[11px] tracking-[0.2em] text-[#e6e2d8]">
            {SCREEN_META[activeScreen].skyrimTitle}
          </span>
        </div>

        {/* Center Skyrim Compass */}
        <div className="pointer-events-auto relative flex-1 max-w-md h-9 overflow-hidden border-b border-[#c8aa6e]/40 bg-gradient-to-b from-[#06090f]/85 to-transparent">
          {/* Center Pointer */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 z-10 w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-t-[6px] border-t-[#ffd77a]" />

          {/* Scrolling Ticks */}
          <div
            className="flex items-end justify-between h-full px-6 transition-transform duration-500 ease-out"
            style={{ transform: `translateX(${shiftPx * 0.15}px)` }}
          >
            {COMPASS_TICKS.map((tick, idx) => (
              <span
                key={`${tick}-${idx}`}
                className={`font-skyrim text-[10px] tracking-widest pb-1 ${
                  tick === 'N' || tick === 'E' || tick === 'S' || tick === 'W'
                    ? 'text-[#e5c785] font-semibold'
                    : 'text-[#8c95a6]/70'
                }`}
              >
                {tick}
              </span>
            ))}
          </div>

          {/* Clickable Diamond Quest Markers */}
          {QUEST_MARKERS.map((marker) => {
            const isActive = activeScreen === marker.screen;
            return (
              <button
                key={marker.screen}
                type="button"
                title={marker.title}
                onClick={() => onNavigate(marker.screen)}
                onMouseEnter={() => playSfx('hover', muted)}
                style={{ left: `${marker.offsetPercent}%` }}
                className={`absolute top-1.5 -translate-x-1/2 w-3 h-3 rotate-45 border transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-[#ffd77a] border-white scale-125 shadow-[0_0_8px_#ffd77a]'
                    : 'bg-[#0b1019]/90 border-[#c8aa6e]/70 hover:border-[#ffd77a] hover:scale-110'
                }`}
              />
            );
          })}
        </div>

        {/* Audio Toggle */}
        <button
          type="button"
          onClick={onToggleMute}
          onMouseEnter={() => playSfx('hover', muted)}
          aria-label={muted ? 'Unmute UI sound effects' : 'Mute UI sound effects'}
          className="pointer-events-auto flex items-center gap-1.5 bg-[#090d14]/75 hover:bg-[#141c2b]/90 border border-[#c8aa6e]/25 hover:border-[#c8aa6e]/60 px-2.5 py-1 text-[11px] font-skyrim tracking-wider text-[#d4af6a] transition-colors cursor-pointer"
        >
          {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          <span className="hidden md:inline">{muted ? 'SFX OFF' : 'SFX ON'}</span>
        </button>
      </div>
    </header>
  );
}