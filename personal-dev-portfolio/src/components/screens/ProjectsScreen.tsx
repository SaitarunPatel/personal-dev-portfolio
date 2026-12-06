import { Shield, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { PROJECTS } from '../../data/portfolioData';
// import { ProjectItem, ScreenId } from '../../types/portfolio';
import type { ProjectItem, ScreenId } from '../../types/portfolio';
import { playSfx } from '../../utils/soundEngine';
import { EdgeTrigger } from '../common/EdgeTrigger';

interface ProjectsScreenProps {
  isActive: boolean;
  onNavigate: (screen: ScreenId) => void;
  muted?: boolean;
}

const CATEGORIES: ProjectItem['category'][] = ['ALL', 'FRONTEND', 'SYSTEMS', 'TOOLS'];

export function ProjectsScreen({ isActive, onNavigate, muted = false }: ProjectsScreenProps) {
  const [category, setCategory] = useState<ProjectItem['category']>('ALL');
  const [selectedId, setSelectedId] = useState<string>(PROJECTS[0].id);

  const filtered =
    category === 'ALL' ? PROJECTS : PROJECTS.filter((p) => p.category === category);

  const activeProject =
    filtered.find((p) => p.id === selectedId) || filtered[0] || PROJECTS[0];

  return (
    <div className="relative h-full w-full flex items-center justify-center px-6 sm:px-20 pt-14 pb-12">
      {/* Return to Center Hub */}
      <EdgeTrigger
        direction="east"
        label="CHARACTER"
        sublabel="RETURN HUB"
        onClick={() => onNavigate('hub')}
        muted={muted}
      />

      <div
        className={`w-full max-w-5xl h-full max-h-[76vh] bg-[#090d15]/85 border border-[#c8aa6e]/35 backdrop-blur-md flex flex-col transition-all duration-700 ${
          isActive ? 'opacity-100 translate-x-0' : 'opacity-80 -translate-x-3'
        }`}
      >
        {/* Top Bar & Category Filters */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-[#c8aa6e]/25">
          <div className="flex items-center gap-2.5">
            <Shield className="w-5 h-5 text-[#e5c785]" />
            <h2 className="font-skyrim text-lg sm:text-xl tracking-[0.2em] text-[#f5efe2]">
              INVENTORY · PROJECTS
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  playSfx('select', muted);
                  setCategory(cat);
                }}
                className={`px-3 py-1 font-skyrim text-[11px] tracking-[0.18em] border transition-colors cursor-pointer ${
                  category === cat
                    ? 'bg-[#e5c785]/20 border-[#ffd77a] text-[#ffd77a]'
                    : 'bg-[#0e1420] border-[#c8aa6e]/25 text-[#a0a8b8] hover:text-[#e6e2d8]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Split SkyUI Table + Inspector */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-12 min-h-0 overflow-hidden">
          {/* Left List */}
          <div className="md:col-span-6 border-b md:border-b-0 md:border-r border-[#c8aa6e]/25 overflow-y-auto skyrim-scroll">
            <div className="grid grid-cols-12 px-5 py-2 text-[10px] font-skyrim tracking-[0.2em] text-[#8d96a8] border-b border-[#c8aa6e]/15">
              <span className="col-span-8">ARTIFACT</span>
              <span className="col-span-2 text-right">WT</span>
              <span className="col-span-2 text-right">VAL</span>
            </div>

            {filtered.map((item) => {
              const isSelected = item.id === activeProject.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    playSfx('select', muted);
                    setSelectedId(item.id);
                  }}
                  onMouseEnter={() => playSfx('hover', muted)}
                  className={`w-full grid grid-cols-12 items-center px-5 py-3.5 text-left border-b border-[#c8aa6e]/10 transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#e5c785]/15 text-[#ffd77a]'
                      : 'hover:bg-[#121927] text-[#e6e2d8]'
                  }`}
                >
                  <span className="col-span-8 font-skyrim text-xs sm:text-sm tracking-wider flex items-center gap-2">
                    <span className="text-[10px]">{isSelected ? '◆' : '◇'}</span>
                    <span className="truncate">{item.name}</span>
                  </span>
                  <span className="col-span-2 text-right text-xs text-[#9aa3b2]">{item.weight}</span>
                  <span className="col-span-2 text-right text-xs text-[#e5c785]">{item.value}</span>
                </button>
              );
            })}
          </div>

          {/* Right Detail Inspector */}
          <div className="md:col-span-6 p-6 overflow-y-auto skyrim-scroll flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-skyrim text-[11px] tracking-[0.22em] text-[#c8aa6e]">
                  {activeProject.rarity.toUpperCase()} · {activeProject.category}
                </span>
                <span className="text-xs text-[#9aa3b2]">
                  WT {activeProject.weight} · VAL {activeProject.value}
                </span>
              </div>

              <h3 className="font-skyrim-title text-xl sm:text-2xl text-[#f5efe2] mt-1">
                {activeProject.name}
              </h3>

              <p className="mt-3 text-base leading-relaxed text-[#d7d2c7]">
                {activeProject.summary}
              </p>

              {/* Enchantments (Tech Stack) */}
              <div className="mt-5">
                <div className="flex items-center gap-1.5 font-skyrim text-[11px] tracking-[0.2em] text-[#8ab4f8] mb-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>ENCHANTMENTS</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {activeProject.enchantments.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-xs bg-[#121b2d] border border-[#60a5fa]/35 text-[#bfdbfe]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Key Highlights */}
              <ul className="mt-5 space-y-2 text-sm sm:text-base text-[#cbd2de]">
                {activeProject.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <span className="text-[#e5c785] mt-1 text-xs">◆</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}