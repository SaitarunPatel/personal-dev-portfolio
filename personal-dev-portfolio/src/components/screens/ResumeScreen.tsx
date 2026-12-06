import { BookOpen, Download } from 'lucide-react';
import { useState } from 'react';
import {
  EDUCATION_QUESTS,
  EXPERIENCE_QUESTS,
  SHOUTS_AND_CERTS,
} from '../../data/portfolioData';
// import { ScreenId } from '../../types/portfolio';
import type { ScreenId } from '../../types/portfolio';
import { playSfx } from '../../utils/soundEngine';
import { EdgeTrigger } from '../common/EdgeTrigger';

interface ResumeScreenProps {
  isActive: boolean;
  onNavigate: (screen: ScreenId) => void;
  muted?: boolean;
}

type JournalTab = 'QUESTS' | 'EDUCATION' | 'SHOUTS';

export function ResumeScreen({ isActive, onNavigate, muted = false }: ResumeScreenProps) {
  const [tab, setTab] = useState<JournalTab>('QUESTS');
  const [downloadedNotice, setDownloadedNotice] = useState(false);

  const handleDownloadClick = () => {
    playSfx('select', muted);
    setDownloadedNotice(true);
    setTimeout(() => setDownloadedNotice(false), 2500);
  };

  return (
    <div className="relative h-full w-full flex items-center justify-center px-6 sm:px-20 pt-14 pb-12">
      {/* Return to Center Hub */}
      <EdgeTrigger
        direction="west"
        label="CHARACTER"
        sublabel="RETURN HUB"
        onClick={() => onNavigate('hub')}
        muted={muted}
      />

      <div
        className={`w-full max-w-4xl h-full max-h-[76vh] bg-[#0c1018]/85 border border-[#c8aa6e]/35 backdrop-blur-md flex flex-col transition-all duration-700 ${
          isActive ? 'opacity-100 translate-x-0' : 'opacity-80 translate-x-3'
        }`}
      >
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-[#c8aa6e]/25">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-5 h-5 text-[#e5c785]" />
            <h2 className="font-skyrim text-lg sm:text-xl tracking-[0.2em] text-[#f5efe2]">
              QUEST JOURNAL · RESUME
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {(['QUESTS', 'EDUCATION', 'SHOUTS'] as JournalTab[]).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  playSfx('select', muted);
                  setTab(item);
                }}
                className={`px-3 py-1 font-skyrim text-[11px] tracking-[0.18em] border transition-colors cursor-pointer ${
                  tab === item
                    ? 'bg-[#e5c785]/20 border-[#ffd77a] text-[#ffd77a]'
                    : 'bg-[#101622] border-[#c8aa6e]/25 text-[#a0a8b8] hover:text-[#e6e2d8]'
                }`}
              >
                {item}
              </button>
            ))}

            <button
              type="button"
              onClick={handleDownloadClick}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 bg-[#182234] hover:bg-[#22314a] border border-[#c8aa6e]/40 font-skyrim text-[11px] tracking-[0.15em] text-[#f5efe2] transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-[#ffd77a]" />
              <span>{downloadedNotice ? 'SAVED' : 'CV'}</span>
            </button>
          </div>
        </div>

        {/* Scrollable Chronicle Body */}
        <div className="flex-1 p-6 overflow-y-auto skyrim-scroll space-y-5">
          {tab === 'QUESTS' &&
            EXPERIENCE_QUESTS.map((quest) => (
              <article
                key={quest.id}
                className="p-4 sm:p-5 bg-[#0f1521]/80 border-l-2 border-[#e5c785] border-y border-r border-[#c8aa6e]/15"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-skyrim text-base sm:text-lg text-[#ffd77a] tracking-wide">
                    ◆ {quest.title}
                  </h3>
                  <span className="font-skyrim text-[11px] tracking-[0.18em] text-[#9aa3b2]">
                    {quest.period}
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-skyrim tracking-wider text-[#c8aa6e] mt-0.5">
                  {quest.faction}
                </p>
                <p className="mt-2.5 text-sm sm:text-base text-[#e6e2d8] italic">
                  Objective: {quest.objective}
                </p>
                <ul className="mt-3 space-y-1.5 text-sm sm:text-base text-[#cbd2de]">
                  {quest.notes.map((note) => (
                    <li key={note} className="flex items-start gap-2">
                      <span className="text-[#c8aa6e] text-xs mt-1">•</span>
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}

          {tab === 'EDUCATION' &&
            EDUCATION_QUESTS.map((edu) => (
              <article
                key={edu.id}
                className="p-4 sm:p-5 bg-[#0f1521]/80 border-l-2 border-[#8ab4f8] border-y border-r border-[#c8aa6e]/15"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-skyrim text-base sm:text-lg text-[#bfdbfe] tracking-wide">
                    ◆ {edu.title}
                  </h3>
                  <span className="font-skyrim text-[11px] tracking-[0.18em] text-[#9aa3b2]">
                    {edu.period}
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-skyrim tracking-wider text-[#93c5fd] mt-0.5">
                  {edu.faction}
                </p>
                <ul className="mt-3 space-y-1.5 text-sm sm:text-base text-[#cbd2de]">
                  {edu.notes.map((note) => (
                    <li key={note} className="flex items-start gap-2">
                      <span className="text-[#8ab4f8] text-xs mt-1">•</span>
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}

          {tab === 'SHOUTS' &&
            SHOUTS_AND_CERTS.map((shout) => (
              <div
                key={shout.name}
                className="p-4 sm:p-5 bg-[#0f1521]/80 border border-[#c8aa6e]/20"
              >
                <h3 className="font-skyrim-title text-lg text-[#ffd77a] tracking-wider">
                  {shout.name}
                </h3>
                <p className="font-skyrim text-xs tracking-[0.2em] text-[#c8aa6e] mt-0.5">
                  {shout.subtitle}
                </p>
                <p className="mt-2.5 text-sm sm:text-base text-[#d7d2c7]">{shout.detail}</p>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}