import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from 'lucide-react';
import { playSfx } from '../../utils/soundEngine';

export type EdgeDirection = 'north' | 'south' | 'east' | 'west';

interface EdgeTriggerProps {
  direction: EdgeDirection;
  label: string;
  sublabel?: string;
  onClick: () => void;
  muted?: boolean;
}

export function EdgeTrigger({
  direction,
  label,
  sublabel,
  onClick,
  muted = false,
}: EdgeTriggerProps) {
  const positionClasses: Record<EdgeDirection, string> = {
    north: 'top-16 left-1/2 -translate-x-1/2 flex-col',
    south: 'bottom-14 left-1/2 -translate-x-1/2 flex-col-reverse',
    west: 'left-4 top-1/2 -translate-y-1/2 flex-row',
    east: 'right-4 top-1/2 -translate-y-1/2 flex-row-reverse',
  };

  const renderIcon = () => {
    const cls = 'w-5 h-5 text-[#d4af6a] transition-transform duration-300 group-hover:scale-110';
    if (direction === 'north') return <ChevronUp className={`${cls} group-hover:-translate-y-0.5`} />;
    if (direction === 'south') return <ChevronDown className={`${cls} group-hover:translate-y-0.5`} />;
    if (direction === 'west') return <ChevronLeft className={`${cls} group-hover:-translate-x-0.5`} />;
    return <ChevronRight className={`${cls} group-hover:translate-x-0.5`} />;
  };

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => playSfx('hover', muted)}
      className={`group fixed z-20 flex items-center gap-2.5 px-3.5 py-2 bg-[#0b0f17]/75 hover:bg-[#141c2b]/90 border border-[#c8aa6e]/30 hover:border-[#e5c785] backdrop-blur-md transition-all duration-300 cursor-pointer ${positionClasses[direction]}`}
    >
      {renderIcon()}
      <span className="flex flex-col items-center leading-tight">
        <span className="font-skyrim text-[11px] tracking-[0.22em] text-[#f0e6d2] group-hover:text-[#ffd77a]">
          {label}
        </span>
        {sublabel && (
          <span className="text-[10px] tracking-[0.16em] text-[#9aa3b2] uppercase">
            {sublabel}
          </span>
        )}
      </span>
    </button>
  );
}