import { SCREEN_META } from '../../data/portfolioData';
// import { ScreenId } from '../../types/portfolio';
import type { ScreenId } from '../../types/portfolio';

interface LevelFooterProps {
  activeScreen: ScreenId;
}

export function LevelFooter({ activeScreen }: LevelFooterProps) {
  return (
    <footer className="fixed bottom-0 left-0 right-0 z-30 pointer-events-none px-4 pb-2.5 pt-4 bg-gradient-to-t from-[#05070a]/90 via-[#05070a]/45 to-transparent">
      <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
        {/* Level & XP Bar */}
        <div className="flex items-center gap-3 w-full sm:w-auto justify-center sm:justify-start">
          <span className="font-skyrim text-[11px] tracking-[0.22em] text-[#e6e2d8]">
            LVL <strong className="text-[#ffd77a] font-semibold">27</strong>
          </span>
          <div className="w-36 sm:w-44 h-1.5 bg-[#121824] border border-[#c8aa6e]/35 overflow-hidden">
            <div className="h-full w-[78%] bg-gradient-to-r from-[#b8924a] via-[#e5c785] to-[#ffd77a]" />
          </div>
          <span className="font-skyrim text-[10px] tracking-[0.18em] text-[#9aa3b2] hidden md:inline">
            {SCREEN_META[activeScreen].label}
          </span>
        </div>

        {/* Navigation Controls Hint */}
        <div className="flex items-center gap-3 font-skyrim text-[10px] tracking-[0.18em] text-[#9aa3b2]">
          <span>[WASD / ARROWS] PAN</span>
          <span className="text-[#c8aa6e]/50">◆</span>
          <span>
            {activeScreen === 'hub' ? '[CLICK EDGES] EXPLORE' : '[ESC / TAB] CENTER HUB'}
          </span>
        </div>
      </div>
    </footer>
  );
}