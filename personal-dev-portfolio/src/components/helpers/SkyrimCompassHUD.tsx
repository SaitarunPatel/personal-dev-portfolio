// ============================================================================
// TOP SKYRIM COMPASS HUD BAR
// ============================================================================
import {
  Volume2,
  VolumeX
} from 'lucide-react';

export function SkyrimCompassHUD({ coords, navigateTo, soundEnabled, toggleSound, playMenuTick }) {
  // Compute compass strip horizontal shift based on x (-1, 0, +1) and y (-1, 0, +1)
  const headingOffset = coords.x * -110 + coords.y * 45;

  const questMarkers = [
    { key: 'LEFT', label: 'ITEMS', x: -1, y: 0, offsetPct: 22 },
    { key: 'TOP', label: 'SKILLS', x: 0, y: -1, offsetPct: 41 },
    { key: 'CENTER', label: 'HUB', x: 0, y: 0, offsetPct: 50 },
    { key: 'BOTTOM', label: 'MAP', x: 0, y: 1, offsetPct: 59 },
    { key: 'RIGHT', label: 'MAGIC', x: 1, y: 0, offsetPct: 78 },
  ];

  const ticks = ['W', '·', 'NW', '·', 'N', '·', 'NE', '·', 'E', '·', 'SE', '·', 'S'];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 pt-3 px-4 sm:px-8 flex items-center justify-between pointer-events-none">
      {/* Top-Left Level & XP Progress Indicator */}
      <div className="pointer-events-auto hidden md:flex items-center gap-3 bg-[#0a0c10]/85 border border-[#4b5563]/80 px-3.5 py-1.5 backdrop-blur-md">
        <div className="flex flex-col">
          <div className="flex items-center justify-between gap-4 text-[10px] tracking-[0.22em] text-[#9ca3af] uppercase">
            <span>LEVEL</span>
            <span className="text-[#e5e7eb] font-serif font-bold text-xs">27</span>
          </div>
          {/* Skyrim XP Bar */}
          <div className="w-28 h-1.5 bg-[#161b24] border border-[#4b5563]/70 mt-1 overflow-hidden">
            <div className="h-full w-[78%] bg-gradient-to-r from-[#9ca3af] via-[#e5e7eb] to-[#d4af37]" />
          </div>
        </div>
      </div>

      {/* Top-Center Iconic Skyrim Horizontal Compass Bar */}
      <div className="pointer-events-auto mx-auto w-full max-w-xl">
        <div className="relative h-9 bg-[#090b0f]/85 border-y border-x border-[#4b5563]/80 backdrop-blur-md overflow-hidden flex items-center shadow-[0_6px_24px_rgba(0,0,0,0.75)]">
          {/* Left & Right Taper Fade */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#090b0f] to-transparent z-20" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#090b0f] to-transparent z-20" />

          {/* Center Pin Needle */}
          <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-t-[6px] border-t-[#d4af37] z-30" />

          {/* Sliding Cardinal Ticks */}
          <div
            className="w-full flex items-center justify-between px-6 text-[10px] font-serif tracking-[0.25em] text-[#6b7280] select-none transition-transform duration-700 ease-out"
            style={{ transform: `translateX(${headingOffset}px)` }}
          >
            {ticks.map((t, idx) => (
              <span
                key={idx}
                className={t === 'N' ? 'text-[#d4af37] font-bold' : ''}
              >
                {t}
              </span>
            ))}
          </div>

          {/* Interactive Skyrim Quest Markers along Compass */}
          <div className="absolute inset-0 z-20 flex items-center">
            {questMarkers.map((m) => {
              const isActive = coords.x === m.x && coords.y === m.y;
              return (
                <button
                  key={m.key}
                  onClick={() => {
                    playMenuTick();
                    navigateTo(m.x, m.y);
                  }}
                  onMouseEnter={playMenuTick}
                  style={{ left: `${m.offsetPct}%` }}
                  title={`Fast Travel: ${m.label}`}
                  className="group absolute -translate-x-1/2 flex flex-col items-center cursor-pointer focus:outline-none"
                >
                  {/* Skyrim Diamond Quest Marker SVG */}
                  <svg
                    width="14"
                    height="16"
                    viewBox="0 0 14 16"
                    className={`transition-all duration-300 ${
                      isActive
                        ? 'scale-125 drop-shadow-[0_0_6px_rgba(212,175,55,0.9)]'
                        : 'opacity-70 group-hover:opacity-100 group-hover:scale-110'
                    }`}
                  >
                    <polygon
                      points="7,1 13,8 7,15 1,8"
                      fill={isActive ? '#d4af37' : '#0b0e13'}
                      stroke={isActive ? '#ffffff' : '#9ca3af'}
                      strokeWidth="1.4"
                    />
                    {isActive && (
                      <polygon points="7,4.5 10,8 7,11.5 4,8" fill="#090b0f" />
                    )}
                  </svg>
                  <span
                    className={`text-[8px] font-serif tracking-[0.18em] uppercase mt-0.5 transition-colors ${
                      isActive
                        ? 'text-[#d4af37] font-bold'
                        : 'text-[#9ca3af] group-hover:text-white'
                    }`}
                  >
                    {m.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Top-Right Web Audio Toggle Button */}
      <div className="pointer-events-auto flex items-center gap-2 ml-2">
        <button
          onClick={toggleSound}
          title={soundEnabled ? 'Mute UI Acoustics' : 'Enable Skyrim UI Acoustics'}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-[#0a0c10]/85 border border-[#4b5563]/80 hover:border-[#d4af37] text-[#e5e7eb] text-xs tracking-widest uppercase transition-colors cursor-pointer backdrop-blur-md"
        >
          {soundEnabled ? (
            <Volume2 className="w-3.5 h-3.5 text-[#d4af37]" />
          ) : (
            <VolumeX className="w-3.5 h-3.5 text-[#6b7280]" />
          )}
          <span className="hidden lg:inline font-serif text-[10px]">
            {soundEnabled ? 'SFX ON' : 'SFX OFF'}
          </span>
        </button>
      </div>
    </header>
  );
}