import { useMemo, useState } from 'react';
import { SkyrimDivider, SkyrimCornerFiligree } from './helpers/OrnateSkyrimKnotWorkAndFiligree';

export function TopSkills(
    {
        // Variables
        arrivalCount,
        CONSTELLATIONS,
        // Methods
        navigateTo,
        // Sound
        playMenuTick
    }
) {
    const [selectedConstellationId, setSelectedConstellationId] = useState('mage');
    const [selectedStar, setSelectedStar] = useState(CONSTELLATIONS[0].stars[0]);

    const activeConstellation = useMemo(() => {
        return (
        CONSTELLATIONS.find((c) => c.id === selectedConstellationId) || CONSTELLATIONS[0]
        );
    }, [selectedConstellationId]);

    return (
        <section
          aria-label="Skills Constellations"
          className="absolute top-0 left-[100vw] w-screen h-screen flex flex-col justify-between pt-16 pb-6 px-4 sm:px-10 md:px-14 overflow-y-auto skyrim-scroll"
          style={{
            background:
              'radial-gradient(ellipse at 50% 45%, rgba(49, 46, 129, 0.32) 0%, rgba(15, 23, 42, 0.45) 50%, transparent 100%)',
          }}
        >
          <div
            key={`skills-${arrivalCount}`}
            className="max-w-6xl w-full mx-auto my-auto animate-skyrim-reveal"
          >
            {/* Header & Guardian Stone Constellation Selector */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-4">
              <div>
                <div className="text-[10px] font-skyrim-serif tracking-[0.28em] text-[#d4af37] uppercase">
                  GUARDIAN CONSTELLATIONS // PERK TREES
                </div>
                <h2 className="font-skyrim-serif text-2xl sm:text-4xl font-bold tracking-[0.16em] skyrim-gold-text uppercase">
                  CELESTIAL SKILL TREES
                </h2>
              </div>

              {/* Three Guardian Constellations Switcher */}
              <div className="flex flex-wrap gap-2">
                {CONSTELLATIONS.map((c) => {
                  const active = c.id === selectedConstellationId;
                  return (
                    <button
                      key={c.id}
                      onClick={() => {
                        playMenuTick();
                        setSelectedConstellationId(c.id);
                        setSelectedStar(c.stars[0]);
                      }}
                      className={`px-3.5 py-2 border font-skyrim-serif text-xs tracking-[0.2em] uppercase transition-all cursor-pointer ${
                        active
                          ? 'bg-[#0f172a]/95 border-[#d4af37] text-[#d4af37] shadow-[0_0_20px_rgba(212,175,55,0.25)]'
                          : 'bg-[#0a0c10]/80 border-[#4b5563] text-[#9ca3af] hover:text-white'
                      }`}
                    >
                      {c.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive Night Sky Star Map + Selected Perk Inspector */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Cosmic Star Canvas */}
              <div className="lg:col-span-8 relative min-h-[300px] sm:min-h-[360px] bg-[#070a12]/85 border border-[#4b5563]/90 p-5 overflow-hidden backdrop-blur-md">
                <SkyrimCornerFiligree />

                {/* Nebula Glow */}
                <div
                  className="pointer-events-none absolute inset-0 transition-all duration-700"
                  style={{
                    background: `radial-gradient(circle at 50% 50%, ${activeConstellation.nebulaColor} 0%, transparent 70%)`,
                  }}
                />

                <div className="relative z-10 flex items-center justify-between text-[10px] font-skyrim-serif tracking-[0.24em] text-[#9ca3af] uppercase">
                  <span>
                    {activeConstellation.name} — {activeConstellation.domain}
                  </span>
                  <span className="hidden sm:inline text-[#d4af37]">
                    SELECT STAR NODE
                  </span>
                </div>

                {/* Luminous Constellation Connecting Lines */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none">
                  {activeConstellation.edges.map(([idA, idB], idx) => {
                    const starA = activeConstellation.stars.find((s) => s.id === idA);
                    const starB = activeConstellation.stars.find((s) => s.id === idB);
                    if (!starA || !starB) return null;

                    const isLit =
                      selectedStar?.id === idA || selectedStar?.id === idB;

                    return (
                      <line
                        key={idx}
                        x1={`${starA.x}%`}
                        y1={`${starA.y}%`}
                        x2={`${starB.x}%`}
                        y2={`${starB.y}%`}
                        stroke={
                          isLit
                            ? '#d4af37'
                            : activeConstellation.starColor
                        }
                        strokeOpacity={isLit ? '0.95' : '0.35'}
                        strokeWidth={isLit ? '2' : '1.2'}
                      />
                    );
                  })}
                </svg>

                {/* Interactive Glowing Star Nodes */}
                {activeConstellation.stars.map((star) => {
                  const isSelected = selectedStar?.id === star.id;
                  return (
                    <button
                      key={star.id}
                      onClick={() => {
                        playMenuTick();
                        setSelectedStar(star);
                      }}
                      onMouseEnter={() => {
                        if (selectedStar?.id !== star.id) {
                          playMenuTick();
                          setSelectedStar(star);
                        }
                      }}
                      style={{ left: `${star.x}%`, top: `${star.y}%` }}
                      className="group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center cursor-pointer focus:outline-none z-20"
                    >
                      {/* Star Flare */}
                      <span
                        className={`relative flex items-center justify-center w-5 h-5 transition-transform duration-300 ${
                          isSelected ? 'scale-150' : 'group-hover:scale-125'
                        }`}
                      >
                        <span
                          className={`absolute inset-0 rounded-full blur-[4px] ${
                            isSelected ? 'bg-[#d4af37]' : 'bg-sky-300/60'
                          }`}
                        />
                        <span
                          className={`relative w-2.5 h-2.5 rotate-45 border ${
                            isSelected
                              ? 'bg-white border-[#d4af37]'
                              : 'bg-[#e5e7eb] border-sky-200'
                          }`}
                        />
                      </span>

                      <span
                        className={`mt-2 px-2 py-0.5 text-[10px] sm:text-xs font-skyrim-serif tracking-[0.14em] whitespace-nowrap transition-colors ${
                          isSelected
                            ? 'bg-[#090b0e]/95 border border-[#d4af37] text-[#d4af37]'
                            : 'bg-[#090b0e]/75 text-[#e5e7eb]'
                        }`}
                      >
                        {star.name}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Right Perk Details Card */}
              <div className="lg:col-span-4 relative bg-[#0a0c10]/90 border border-[#4b5563]/90 p-6 backdrop-blur-md flex flex-col justify-between">
                <SkyrimCornerFiligree />

                <div>
                  <div className="text-[10px] font-skyrim-serif tracking-[0.24em] text-[#d4af37] uppercase">
                    CONSTELLATION PERK
                  </div>
                  <h3 className="font-skyrim-serif text-xl sm:text-2xl font-bold tracking-[0.12em] text-white uppercase mt-1">
                    {selectedStar?.name}
                  </h3>

                  <div className="mt-2 inline-block px-2.5 py-1 bg-[#141923] border border-[#4b5563] font-skyrim-serif text-xs tracking-[0.18em] text-[#93c5fd]">
                    {selectedStar?.rank}
                  </div>

                  <SkyrimDivider />

                  <p className="text-xs sm:text-sm text-[#cbd5e1] leading-relaxed font-light mt-2">
                    {selectedStar?.desc}
                  </p>
                </div>

                {/* Constellation Mastery Progress */}
                <div className="mt-6 pt-4 border-t border-[#374151]/70">
                  <div className="flex justify-between text-[10px] font-skyrim-serif tracking-[0.2em] text-[#9ca3af] mb-1.5">
                    <span>{activeConstellation.name}</span>
                    <span className="text-[#d4af37]">LEGENDARY</span>
                  </div>
                  <div className="w-full h-2 bg-[#0d111a] border border-[#4b5563] p-[1px]">
                    <div className="h-full w-[94%] bg-gradient-to-r from-[#38bdf8] via-[#e5e7eb] to-[#d4af37]" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom-Edge Return Trigger: ↓ HUB */}
          <div className="flex justify-center pt-3">
            <button
              onClick={() => navigateTo(0, 0)}
              onMouseEnter={playMenuTick}
              className="group flex items-center gap-2 px-6 py-2 bg-[#0a0c10]/90 border border-[#4b5563] hover:border-[#d4af37] font-skyrim-serif text-xs sm:text-sm tracking-[0.28em] text-[#e5e7eb] uppercase transition-colors cursor-pointer"
            >
              <span className="text-[#d4af37] transition-transform group-hover:translate-y-1">
                ↓
              </span>
              <span>HUB</span>
            </button>
          </div>
        </section>
    );
}