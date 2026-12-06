import { Compass, FileText, Package, Sparkles } from 'lucide-react';
// import { ScreenId } from '../../types/portfolio';
import type { ScreenId } from '../../types/portfolio';
import { EdgeTrigger } from '../common/EdgeTrigger';

interface HubScreenProps {
  isActive: boolean;
  onNavigate: (screen: ScreenId) => void;
  muted?: boolean;
}

export function HubScreen({ isActive, onNavigate, muted = false }: HubScreenProps) {
  return (
    <div className="relative h-full w-full flex items-center justify-center px-6 sm:px-14">
      {/* 4-Way Cardinal Edge Triggers */}
      <EdgeTrigger
        direction="north"
        label="SKILLS"
        sublabel="CONSTELLATIONS"
        onClick={() => onNavigate('skills')}
        muted={muted}
      />
      <EdgeTrigger
        direction="south"
        label="MAP"
        sublabel="CONTACT & COURIER"
        onClick={() => onNavigate('contact')}
        muted={muted}
      />
      <EdgeTrigger
        direction="west"
        label="ITEMS"
        sublabel="PROJECTS"
        onClick={() => onNavigate('projects')}
        muted={muted}
      />
      <EdgeTrigger
        direction="east"
        label="MAGIC"
        sublabel="RESUME & QUESTS"
        onClick={() => onNavigate('resume')}
        muted={muted}
      />

      {/* Central Character Card */}
      <div
        className={`w-full max-w-2xl bg-[#0a0e16]/80 border border-[#c8aa6e]/35 p-6 sm:p-10 backdrop-blur-md shadow-[0_0_60px_rgba(0,0,0,0.75)] transition-all duration-700 ${
          isActive ? 'opacity-100 scale-100' : 'opacity-85 scale-[0.98]'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#c8aa6e]/25 pb-4">
          <div>
            <p className="font-skyrim text-[11px] tracking-[0.28em] text-[#c8aa6e]">
              HYDERABAD · FULL-STACK &amp; FRONTEND ENGINEER
            </p>
            <h1 className="font-skyrim-title text-2xl sm:text-4xl text-[#f5efe2] mt-1 tracking-wide">
              SAITARUN PATEL
            </h1>
          </div>
          <div className="inline-flex items-center gap-2 self-start sm:self-center px-3 py-1 border border-[#ffd77a]/40 bg-[#ffd77a]/10">
            <span className="text-[#ffd77a] text-xs">◆</span>
            <span className="font-skyrim text-xs tracking-[0.2em] text-[#ffd77a]">
              LEVEL 27
            </span>
          </div>
        </div>

        <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#d7d2c7]">
          Frontend lead and full-stack builder crafting responsive web applications, stateful
          interfaces, and practical developer tools across Angular, React, TypeScript, and Node.js.
        </p>

        {/* Skyrim Attribute Bars */}
        <div className="mt-6 space-y-3.5">
          <div>
            <div className="flex justify-between font-skyrim text-[11px] tracking-[0.2em] text-[#8ab4f8] mb-1">
              <span>MAGICKA · FRONTEND &amp; UI ARCHITECTURE</span>
              <span>92 / 100</span>
            </div>
            <div className="h-2 w-full bg-[#121926] border border-[#8ab4f8]/30 overflow-hidden">
              <div className="h-full w-[92%] bg-gradient-to-r from-[#2563eb] to-[#60a5fa]" />
            </div>
          </div>

          <div>
            <div className="flex justify-between font-skyrim text-[11px] tracking-[0.2em] text-[#86efac] mb-1">
              <span>HEALTH · SYSTEMS, APIs &amp; RELIABILITY</span>
              <span>84 / 100</span>
            </div>
            <div className="h-2 w-full bg-[#121926] border border-[#86efac]/30 overflow-hidden">
              <div className="h-full w-[84%] bg-gradient-to-r from-[#15803d] to-[#4ade80]" />
            </div>
          </div>

          <div>
            <div className="flex justify-between font-skyrim text-[11px] tracking-[0.2em] text-[#fde047] mb-1">
              <span>STAMINA · ENDURANCE, FITNESS &amp; EXECUTION</span>
              <span>89 / 100</span>
            </div>
            <div className="h-2 w-full bg-[#121926] border border-[#fde047]/30 overflow-hidden">
              <div className="h-full w-[89%] bg-gradient-to-r from-[#ca8a04] to-[#facc15]" />
            </div>
          </div>
        </div>

        {/* Quick Action Buttons */}
        <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-4 border-t border-[#c8aa6e]/20">
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="flex items-center justify-center gap-2 py-2 px-3 bg-[#101622] hover:bg-[#192234] border border-[#c8aa6e]/30 text-xs font-skyrim tracking-wider text-[#e6e2d8] transition-colors cursor-pointer"
          >
            <Package className="w-3.5 h-3.5 text-[#e5c785]" />
            <span>ITEMS</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('resume')}
            className="flex items-center justify-center gap-2 py-2 px-3 bg-[#101622] hover:bg-[#192234] border border-[#c8aa6e]/30 text-xs font-skyrim tracking-wider text-[#e6e2d8] transition-colors cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-[#e5c785]" />
            <span>RESUME</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('skills')}
            className="flex items-center justify-center gap-2 py-2 px-3 bg-[#101622] hover:bg-[#192234] border border-[#c8aa6e]/30 text-xs font-skyrim tracking-wider text-[#e6e2d8] transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#e5c785]" />
            <span>SKILLS</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="flex items-center justify-center gap-2 py-2 px-3 bg-[#101622] hover:bg-[#192234] border border-[#c8aa6e]/30 text-xs font-skyrim tracking-wider text-[#e6e2d8] transition-colors cursor-pointer"
          >
            <Compass className="w-3.5 h-3.5 text-[#e5c785]" />
            <span>CONTACT</span>
          </button>
        </div>
      </div>
    </div>
  );
}