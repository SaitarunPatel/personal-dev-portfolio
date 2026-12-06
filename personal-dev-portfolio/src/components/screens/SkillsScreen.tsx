import { Sparkles } from 'lucide-react';
import { useState } from 'react';
import { CONSTELLATIONS } from '../../data/portfolioData';
// import { ConstellationGroup, ScreenId, SkillStar } from '../../types/portfolio';
import type { ConstellationGroup, ScreenId, SkillStar } from '../../types/portfolio';
import { playSfx } from '../../utils/soundEngine';
import { EdgeTrigger } from '../common/EdgeTrigger';

interface SkillsScreenProps {
  isActive: boolean;
  onNavigate: (screen: ScreenId) => void;
  muted?: boolean;
}

export function SkillsScreen({ isActive, onNavigate, muted = false }: SkillsScreenProps) {
  const [groupId, setGroupId] = useState<ConstellationGroup['id']>('mage');
  const [selectedStarId, setSelectedStarId] = useState<string>('angular');

  const currentGroup =
    CONSTELLATIONS.find((g) => g.id === groupId) || CONSTELLATIONS[0];

  const activeStar: SkillStar =
    currentGroup.stars.find((s) => s.id === selectedStarId) || currentGroup.stars[0];

  const handleGroupSwitch = (nextId: ConstellationGroup['id']) => {
    playSfx('select', muted);
    setGroupId(nextId);
    const nextGroup = CONSTELLATIONS.find((g) => g.id === nextId);
    if (nextGroup && nextGroup.stars[0]) {
      setSelectedStarId(nextGroup.stars[0].id);
    }
  };

  return (
    <div className="relative h-full w-full flex items-center justify-center px-6 sm:px-20 pt-14 pb-12">
      {/* Return to Center Hub */}
      <EdgeTrigger
        direction="south"
        label="CHARACTER"
        sublabel="RETURN HUB"
        onClick={() => onNavigate('hub')}
        muted={muted}
      />

      <div
        className={`w-full max-w-4xl bg-[#070b14]/80 border border-[#8ab4f8]/30 backdrop-blur-md p-6 transition-all duration-700 ${
          isActive ? 'opacity-100 translate-y-0' : 'opacity-80 -translate-y-3'
        }`}
      >
        {/* Constellation Selector */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#8ab4f8]/20 pb-3.5">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#8ab4f8]" />
            <h2 className="font-skyrim text-lg sm:text-xl tracking-[0.2em] text-[#e6e2d8]">
              NIGHT SKY · CONSTELLATIONS
            </h2>
          </div>

          <div className="flex gap-2">
            {CONSTELLATIONS.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => handleGroupSwitch(g.id)}
                className={`px-3 py-1 font-skyrim text-[11px] tracking-[0.18em] border transition-colors cursor-pointer ${
                  g.id === groupId
                    ? 'bg-[#8ab4f8]/20 border-[#93c5fd] text-[#dbeafe]'
                    : 'bg-[#0c1220] border-[#8ab4f8]/20 text-[#9aa3b2] hover:text-white'
                }`}
              >
                {g.title}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
          {/* Interactive Star Map SVG */}
          <div className="md:col-span-7 relative h-64 sm:h-72 bg-[#04070e] border border-[#8ab4f8]/20 overflow-hidden">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              {currentGroup.links.map(([fromId, toId]) => {
                const a = currentGroup.stars.find((s) => s.id === fromId);
                const b = currentGroup.stars.find((s) => s.id === toId);
                if (!a || !b) return null;
                return (
                  <line
                    key={`${fromId}-${toId}`}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke={currentGroup.color}
                    strokeOpacity="0.45"
                    strokeWidth="0.65"
                    strokeDasharray="1.8 1.4"
                  />
                );
              })}

              {currentGroup.stars.map((star) => {
                const isSelected = star.id === activeStar.id;
                return (
                  <g
                    key={star.id}
                    onClick={() => {
                      playSfx('select', muted);
                      setSelectedStarId(star.id);
                    }}
                    onMouseEnter={() => playSfx('hover', muted)}
                    className="cursor-pointer"
                  >
                    {isSelected && (
                      <circle
                        cx={star.x}
                        cy={star.y}
                        r="5.2"
                        fill="none"
                        stroke={currentGroup.color}
                        strokeOpacity="0.6"
                        strokeWidth="0.6"
                      />
                    )}
                    <circle
                      cx={star.x}
                      cy={star.y}
                      r={isSelected ? '2.8' : '2.1'}
                      fill={isSelected ? '#ffffff' : currentGroup.color}
                    />
                    <text
                      x={star.x}
                      y={star.y - 4.2}
                      textAnchor="middle"
                      fill="#e6e2d8"
                      fontSize="3.4"
                      className="font-skyrim"
                    >
                      {star.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Selected Perk / Star Details */}
          <div className="md:col-span-5 p-4 bg-[#0b111e]/90 border border-[#c8aa6e]/25">
            <span className="font-skyrim text-[11px] tracking-[0.22em] text-[#c8aa6e]">
              {currentGroup.title} · {activeStar.rank.toUpperCase()}
            </span>
            <h3 className="font-skyrim-title text-2xl text-[#f5efe2] mt-1">
              {activeStar.name}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-[#d7d2c7]">
              {activeStar.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}