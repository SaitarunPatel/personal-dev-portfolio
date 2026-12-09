import { SkyrimDivider, SkyrimCornerFiligree } from './helpers/OrnateSkyrimKnotWorkAndFiligree';
import { Volume2, VolumeX } from 'lucide-react';
export function CenterAboutMe(
    {
        // Variables
        arrivalCount,
        // Methods
        navigateTo,
        // Sound
        playMenuTick
    }
) {
    return (
        <section
          aria-label="Character Hub"
          className="absolute top-[100vh] left-[100vw] w-screen h-screen flex flex-col items-center justify-center px-4 sm:px-10"
        >
          {/* UP CARDINAL TRIGGER: SKILLS */}
          <button
            onClick={() => navigateTo(0, -1)}
            onMouseEnter={playMenuTick}
            className="group absolute top-16 sm:top-20 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-1 py-2 px-6 cursor-pointer focus:outline-none"
          >
            {/* Ornate Upward Chevron */}
            <svg
              width="28"
              height="14"
              viewBox="0 0 28 14"
              fill="none"
              className="transition-transform duration-300 group-hover:-translate-y-1.5"
            >
              <path
                d="M2 12L14 2L26 12"
                stroke="#9ca3af"
                strokeWidth="1.5"
                className="group-hover:stroke-[#d4af37] transition-colors"
              />
              <path
                d="M8 12L14 7L20 12"
                stroke="#d4af37"
                strokeWidth="1.2"
                opacity="0.7"
              />
            </svg>
            <span className="font-skyrim-serif text-sm sm:text-base tracking-[0.32em] text-[#9ca3af] group-hover:text-white transition-colors uppercase">
              SKILLS
            </span>
          </button>

          {/* DOWN CARDINAL TRIGGER: MAP / CONTACT */}
          <button
            onClick={() => navigateTo(0, 1)}
            onMouseEnter={playMenuTick}
            className="group absolute bottom-10 sm:bottom-12 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-1 py-2 px-6 cursor-pointer focus:outline-none"
          >
            <span className="font-skyrim-serif text-sm sm:text-base tracking-[0.32em] text-[#9ca3af] group-hover:text-white transition-colors uppercase">
              MAP / CONTACT
            </span>
            {/* Ornate Downward Chevron */}
            <svg
              width="28"
              height="14"
              viewBox="0 0 28 14"
              fill="none"
              className="transition-transform duration-300 group-hover:translate-y-1.5"
            >
              <path
                d="M2 2L14 12L26 2"
                stroke="#9ca3af"
                strokeWidth="1.5"
                className="group-hover:stroke-[#d4af37] transition-colors"
              />
              <path
                d="M8 2L14 7L20 2"
                stroke="#d4af37"
                strokeWidth="1.2"
                opacity="0.7"
              />
            </svg>
          </button>

          {/* LEFT CARDINAL TRIGGER: ITEMS / PROJECTS */}
          <button
            onClick={() => navigateTo(-1, 0)}
            onMouseEnter={playMenuTick}
            className="group absolute left-3 sm:left-8 top-1/2 -translate-y-1/2 z-30 flex items-center gap-2.5 py-4 px-2 cursor-pointer focus:outline-none"
          >
            <svg
              width="14"
              height="28"
              viewBox="0 0 14 28"
              fill="none"
              className="transition-transform duration-300 group-hover:-translate-x-1.5"
            >
              <path
                d="M12 2L2 14L12 26"
                stroke="#9ca3af"
                strokeWidth="1.5"
                className="group-hover:stroke-[#d4af37] transition-colors"
              />
              <path
                d="M12 8L7 14L12 20"
                stroke="#d4af37"
                strokeWidth="1.2"
                opacity="0.7"
              />
            </svg>
            <div className="hidden md:flex flex-col items-start">
              <span className="font-skyrim-serif text-sm lg:text-base tracking-[0.28em] text-[#9ca3af] group-hover:text-white transition-colors uppercase">
                ITEMS
              </span>
              <span className="text-[10px] tracking-[0.25em] text-[#6b7280] group-hover:text-[#d4af37] uppercase">
                PROJECTS
              </span>
            </div>
          </button>

          {/* RIGHT CARDINAL TRIGGER: MAGIC / RESUME */}
          <button
            onClick={() => navigateTo(1, 0)}
            onMouseEnter={playMenuTick}
            className="group absolute right-3 sm:right-8 top-1/2 -translate-y-1/2 z-30 flex items-center gap-2.5 py-4 px-2 cursor-pointer focus:outline-none"
          >
            <div className="hidden md:flex flex-col items-end">
              <span className="font-skyrim-serif text-sm lg:text-base tracking-[0.28em] text-[#9ca3af] group-hover:text-white transition-colors uppercase">
                MAGIC
              </span>
              <span className="text-[10px] tracking-[0.25em] text-[#6b7280] group-hover:text-[#d4af37] uppercase">
                RESUME
              </span>
            </div>
            <svg
              width="14"
              height="28"
              viewBox="0 0 14 28"
              fill="none"
              className="transition-transform duration-300 group-hover:translate-x-1.5"
            >
              <path
                d="M2 2L12 14L2 26"
                stroke="#9ca3af"
                strokeWidth="1.5"
                className="group-hover:stroke-[#d4af37] transition-colors"
              />
              <path
                d="M2 8L7 14L2 20"
                stroke="#d4af37"
                strokeWidth="1.2"
                opacity="0.7"
              />
            </svg>
          </button>

          {/* CENTER CHARACTER SHEET PANEL */}
          <div
            key={`center-${arrivalCount}`}
            className="relative max-w-2xl w-full bg-[#0a0c10]/85 border border-[#4b5563]/90 p-6 sm:p-10 backdrop-blur-md shadow-[0_20px_60px_rgba(0,0,0,0.85)] animate-skyrim-reveal text-center"
          >
            <SkyrimCornerFiligree />

            {/* Subtle Crest Emblem */}
            <div className="flex justify-center mb-3">
              <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                <polygon
                  points="18,2 32,18 18,34 4,18"
                  stroke="#d4af37"
                  strokeWidth="1.2"
                  fill="rgba(212, 175, 55, 0.08)"
                />
                <polygon
                  points="18,7 27,18 18,29 9,18"
                  stroke="#9ca3af"
                  strokeWidth="1"
                />
                <circle cx="18" cy="18" r="2.5" fill="#d4af37" />
              </svg>
            </div>

            {/* Character Name & Class Title */}
            <h1 className="font-skyrim-serif text-3xl sm:text-5xl font-bold tracking-[0.18em] uppercase skyrim-gold-text mb-2">
              SAITARUN PATEL
            </h1>

            <div className="font-skyrim-serif text-xs sm:text-sm tracking-[0.26em] text-[#9ca3af] uppercase">
              {/* Level 27 <span className="text-[#d4af37] mx-1.5">◆</span> Full-Stack &amp; Frontend Architect
            </div> */}
              Level 27 <span className="text-[#d4af37] mx-1.5">◆</span> DIGITAL SPECIALIST ENGINEER
            </div>

            <SkyrimDivider />

            {/* Character Lore / Bio */}
            <p className="text-sm sm:text-base text-[#cbd5e1] leading-relaxed max-w-xl mx-auto mb-7 font-light">
              Engineering scalable enterprise web platforms and reactive user
              interfaces. Forging clean TypeScript systems across Angular, React,
              Node.js, and Headless CMS realms with architectural precision.
            </p>

            {/* Mobile/Compact Quick Cardinal Links (Visible on small screens) */}
            <div className="flex md:hidden flex-wrap justify-center gap-2 mb-6">
              <button
                onClick={() => navigateTo(-1, 0)}
                className="px-3 py-1.5 bg-[#12161f] border border-[#4b5563] text-xs font-skyrim-serif tracking-widest text-[#e5e7eb]"
              >
                ← ITEMS
              </button>
              <button
                onClick={() => navigateTo(1, 0)}
                className="px-3 py-1.5 bg-[#12161f] border border-[#4b5563] text-xs font-skyrim-serif tracking-widest text-[#e5e7eb]"
              >
                MAGIC →
              </button>
            </div>

            {/* 3 ICONIC SKYRIM ATTRIBUTE BARS (MAGICKA, HEALTH, STAMINA) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-[#374151]/70">
              {/* MAGICKA: Frontend / UI Craft (Blue) */}
              <div className="flex flex-col items-center">
                <div className="w-full flex justify-between text-[10px] font-skyrim-serif tracking-[0.2em] text-[#93c5fd] mb-1">
                  <span>MAGICKA</span>
                  <span>340 / 340</span>
                </div>
                <div className="w-full h-2.5 bg-[#0d131f] border border-[#4b5563] p-[1px]">
                  <div className="h-full w-full bg-gradient-to-r from-[#1d4ed8] via-[#3b82f6] to-[#60a5fa] shadow-[0_0_8px_rgba(59,130,246,0.6)]" />
                </div>
                <span className="text-[10px] text-[#9ca3af] tracking-wider mt-1">
                  Frontend &amp; UI Craft
                </span>
              </div>

              {/* HEALTH: System Architecture / Reliability (Red) */}
              <div className="flex flex-col items-center">
                <div className="w-full flex justify-between text-[10px] font-skyrim-serif tracking-[0.2em] text-[#fca5a5] mb-1">
                  <span>HEALTH</span>
                  <span>320 / 320</span>
                </div>
                <div className="w-full h-2.5 bg-[#1a0e10] border border-[#4b5563] p-[1px]">
                  <div className="h-full w-full bg-gradient-to-r from-[#991b1b] via-[#dc2626] to-[#ef4444] shadow-[0_0_8px_rgba(220,38,38,0.6)]" />
                </div>
                <span className="text-[10px] text-[#9ca3af] tracking-wider mt-1">
                  Architecture &amp; Reliability
                </span>
              </div>

              {/* STAMINA: Backend / Cloud / DevOps (Green) */}
              <div className="flex flex-col items-center">
                <div className="w-full flex justify-between text-[10px] font-skyrim-serif tracking-[0.2em] text-[#6ee7b7] mb-1">
                  <span>STAMINA</span>
                  <span>310 / 310</span>
                </div>
                <div className="w-full h-2.5 bg-[#0c1a14] border border-[#4b5563] p-[1px]">
                  <div className="h-full w-full bg-gradient-to-r from-[#065f46] via-[#10b981] to-[#34d399] shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
                </div>
                <span className="text-[10px] text-[#9ca3af] tracking-wider mt-1">
                  Backend &amp; Cloud Ops
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Keyboard Hint Prompt */}
          <div className="fixed bottom-3 left-1/2 -translate-x-1/2 z-30 pointer-events-none text-[10px] sm:text-xs font-skyrim-serif tracking-[0.22em] text-[#9ca3af]/80 whitespace-nowrap">
            <span className="text-[#e5e7eb]">[WASD / ARROWS]</span> Navigate
            <span className="mx-3 text-[#d4af37]">◆</span>
            <span className="text-[#e5e7eb]">[TAB / ESC]</span> Center Hub
          </div>
        </section>
    );
}