import { useMemo, useState } from 'react';
import { Download, Check } from 'lucide-react';
import { SkyrimDivider, SkyrimCornerFiligree } from './helpers/OrnateSkyrimKnotWorkAndFiligree';
import resumePDF from '../assets/SaiTarun Patel Resume.pdf';
export function RightResume(
    {
        // Variables
        arrivalCount,
        CHRONICLE_SECTIONS,
        EXP,
        SYSSHIPPED,
        // Methods
        navigateTo,
        // Sound
        playMenuTick
    }
) {

    const [chronicleTab, setChronicleTab] = useState('QUESTS');
    const [parchmentDownloaded, setParchmentDownloaded] = useState(false);

    const handleDownloadParchment = () => {
        playMenuTick();

        const link = document.createElement('a');
        link.href = resumePDF;
        link.download = 'resume.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        setParchmentDownloaded(true);
        setTimeout(() => setParchmentDownloaded(false), 3200);
    };

    return (
        <section
          aria-label="Magic Chronicle and Resume"
          className="absolute top-[100vh] left-[200vw] w-screen h-screen flex flex-col justify-between pt-16 pb-10 px-4 sm:px-10 md:px-14 overflow-y-auto skyrim-scroll"
        >
          <div
            key={`resume-${arrivalCount}`}
            className="max-w-6xl w-full mx-auto my-auto animate-skyrim-reveal"
          >
            {/* Top Bar: Left-Edge HUB Return Trigger + Header + Download Parchment */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => navigateTo(0, 0)}
                  onMouseEnter={playMenuTick}
                  className="group flex items-center gap-2 px-4 py-2 bg-[#0a0c10]/90 border border-[#4b5563] hover:border-[#d4af37] font-skyrim-serif text-xs sm:text-sm tracking-[0.25em] text-[#e5e7eb] transition-colors cursor-pointer"
                >
                  <span className="text-[#d4af37] transition-transform group-hover:-translate-x-1">
                    ←
                  </span>
                  <span>HUB</span>
                </button>

                <div>
                  <div className="text-[10px] font-skyrim-serif tracking-[0.28em] text-[#d4af37] uppercase">
                    QUEST JOURNAL // ACTIVE EFFECTS
                  </div>
                  <h2 className="font-skyrim-serif text-2xl sm:text-4xl font-bold tracking-[0.16em] skyrim-gold-text uppercase">
                    CHRONICLE &amp; RESUME
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={handleDownloadParchment}
                onMouseEnter={playMenuTick}
                className="flex items-center gap-2 px-4 py-2 bg-[#d4af37]/15 border border-[#d4af37] hover:bg-[#d4af37] hover:text-[#090b0e] font-skyrim-serif text-xs font-bold tracking-[0.2em] text-[#d4af37] uppercase transition-colors cursor-pointer"
              >
                {parchmentDownloaded ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>PARCHMENT INSCRIBED (PDF)</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    <span>DOWNLOAD PARCHMENT (PDF)</span>
                  </>
                )}
              </button>
            </div>

            {/* Split Quest Journal Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* LEFT COLUMN: Journal Categories */}
              <div className="lg:col-span-4 relative bg-[#0a0c10]/85 border border-[#4b5563]/90 p-5 backdrop-blur-md flex flex-col justify-between">
                <SkyrimCornerFiligree />

                <div>
                  <div className="text-[10px] font-skyrim-serif tracking-[0.25em] text-[#6b7280] uppercase pb-2 mb-3 border-b border-[#374151]">
                    CHRONICLE ARCHIVES
                  </div>

                  <div className="space-y-2">
                    {Object.values(CHRONICLE_SECTIONS).map((sec) => {
                      const isSelected = chronicleTab === sec.id;
                      return (
                        <button
                          key={sec.id}
                          onClick={() => {
                            playMenuTick();
                            setChronicleTab(sec.id);
                          }}
                          className={`w-full flex items-center justify-between p-3.5 text-left border transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-[#d4af37]/15 border-[#d4af37] text-white'
                              : 'bg-[#0d1017]/80 border-[#374151]/70 text-[#9ca3af] hover:text-white hover:border-[#6b7280]'
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <span
                              className={`w-2 h-2 rotate-45 ${
                                isSelected ? 'bg-[#d4af37]' : 'border border-[#6b7280]'
                              }`}
                            />
                            <span className="font-skyrim-serif text-xs sm:text-sm tracking-[0.18em] uppercase">
                              {sec.label}
                            </span>
                          </div>
                          <span className="text-xs font-mono text-[#d4af37]">
                            {sec.entries.length}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Active Effects Summary Box */}
                <div className="mt-6 p-4 bg-[#07090d]/90 border border-[#374151]/80">
                  <div className="text-[10px] font-skyrim-serif tracking-[0.22em] text-[#d4af37] uppercase mb-2">
                    PASSIVE BLESSINGS
                  </div>
                  <ul className="space-y-1.5 text-xs text-[#cbd5e1]">
                    <li className="flex justify-between">
                      <span>Experience</span>
                      <span className="text-[#e5e7eb] font-mono">{EXP} Years</span>
                    </li>
                    <li className="flex justify-between">
                      <span>Systems Shipped</span>
                      <span className="text-[#e5e7eb] font-mono">{SYSSHIPPED} Realms</span>
                    </li>
                    <li className="flex justify-between">
                      <span>Code Quality</span>
                      <span className="text-[#6ee7b7] font-mono">+100% Fortified</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* RIGHT COLUMN: Detailed Quest Entries */}
              <div className="lg:col-span-8 relative bg-[#0a0c10]/90 border border-[#4b5563]/90 p-6 sm:p-8 backdrop-blur-md max-h-[65vh] overflow-y-auto skyrim-scroll">
                <SkyrimCornerFiligree />

                <div className="text-[10px] font-skyrim-serif tracking-[0.25em] text-[#d4af37] uppercase">
                  {CHRONICLE_SECTIONS[chronicleTab].subtitle}
                </div>
                <h3 className="font-skyrim-serif text-xl sm:text-2xl font-bold tracking-[0.15em] text-white uppercase mt-1">
                  {CHRONICLE_SECTIONS[chronicleTab].label}
                </h3>

                <SkyrimDivider />

                <div className="space-y-6 mt-4">
                  {CHRONICLE_SECTIONS[chronicleTab].entries.map((entry, idx) => (
                    <div
                      key={idx}
                      className="pb-5 border-b border-[#374151]/70 last:border-b-0 last:pb-0"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                        <h4 className="font-skyrim-serif text-base sm:text-lg font-bold tracking-[0.1em] text-[#f3f4f6]">
                          {entry.title}
                        </h4>
                        <span className="text-[10px] font-skyrim-serif tracking-[0.2em] px-2.5 py-0.5 bg-[#141923] border border-[#4b5563] text-[#d4af37]">
                          {entry.era}
                        </span>
                      </div>

                      <div className="text-xs font-skyrim-serif tracking-[0.16em] text-[#93c5fd] uppercase mb-2.5">
                        {entry.guild}
                      </div>

                      <p className="text-xs sm:text-sm text-[#cbd5e1] mb-3 font-light">
                        {entry.summary}
                      </p>

                      {/* Completed Quest Objectives with Diamond Bullets */}
                      <ul className="space-y-2">
                        {entry.objectives.map((obj, oIdx) => (
                          <li
                            key={oIdx}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-[#e5e7eb]"
                          >
                            <span className="text-[#d4af37] text-xs mt-0.5 shrink-0">
                              ◆
                            </span>
                            <span className="leading-relaxed opacity-90">{obj}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
    );
}