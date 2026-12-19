import { useMemo, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { IconBrandGithub } from '@tabler/icons-react';
import { SkyrimDivider, SkyrimCornerFiligree, ProjectArtifactEmblem } from './helpers/OrnateSkyrimKnotWorkAndFiligree';

export function LeftProjects(
    {
        // Variables
        arrivalCount,
        INVENTORY_PROJECTS,
        // Methods
        navigateTo,
        // Sound
        playMenuTick
    }
) {
    const [inventoryCategory, setInventoryCategory] = useState('ALL');
    const [selectedProjectId, setSelectedProjectId] = useState(INVENTORY_PROJECTS[0].id);

    // Filtered Inventory Items
    const filteredProjects = useMemo(() => {
        if (inventoryCategory === 'ALL') return INVENTORY_PROJECTS;
        return INVENTORY_PROJECTS.filter((item) => item.category === inventoryCategory);
    }, [inventoryCategory]);

    const activeProject = useMemo(() => {
        return (
        filteredProjects.find((p) => p.id === selectedProjectId) ||
        filteredProjects[0] ||
        INVENTORY_PROJECTS[0]
        );
    }, [filteredProjects, selectedProjectId]);

    return (
        <section
          aria-label="Items and Projects Inventory"
          className="absolute top-[100vh] left-0 w-screen h-screen flex flex-col justify-between pt-16 pb-10 px-4 sm:px-10 md:px-14 overflow-y-auto skyrim-scroll"
        >
          <div
            key={`projects-${arrivalCount}`}
            className="max-w-6xl w-full mx-auto my-auto animate-skyrim-reveal"
          >
            {/* Top Bar: Inventory Header & Right-Edge HUB Return Trigger */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <div>
                <div className="text-[10px] font-skyrim-serif tracking-[0.28em] text-[#d4af37] uppercase">
                  INVENTORY // EQUIPPED ARTIFACTS
                </div>
                <h2 className="font-skyrim-serif text-2xl sm:text-4xl font-bold tracking-[0.16em] skyrim-gold-text uppercase">
                  PROJECTS ARMORY
                </h2>
              </div>

              <button
                onClick={() => navigateTo(0, 0)}
                onMouseEnter={playMenuTick}
                className="group flex items-center gap-2 px-4 py-2 bg-[#0a0c10]/90 border border-[#4b5563] hover:border-[#d4af37] font-skyrim-serif text-xs sm:text-sm tracking-[0.25em] text-[#e5e7eb] transition-colors cursor-pointer"
              >
                <span>HUB</span>
                <span className="text-[#d4af37] transition-transform group-hover:translate-x-1">
                  →
                </span>
              </button>
            </div>

            {/* SkyUI Split Layout: Left Item List + Right Artifact Inspection Card */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* LEFT COLUMN: Category Tabs + SkyUI Item Table */}
              <div className="lg:col-span-5 relative bg-[#0a0c10]/85 border border-[#4b5563]/90 p-4 sm:p-5 backdrop-blur-md flex flex-col justify-between">
                <SkyrimCornerFiligree />

                <div>
                  {/* Category Tabs */}
                  <div className="flex flex-wrap gap-1.5 pb-3 mb-3 border-b border-[#374151]">
                    {
                    // ['ALL', 'WEB APPS', 'FULL-STACK', 'SYSTEMS'].map((cat) => {
                    ['ALL', 'WEB APPS', 'SYSTEMS'].map((cat) => {
                      const active = inventoryCategory === cat;
                      return (
                        <button
                          key={cat}
                          onClick={() => {
                            playMenuTick();
                            setInventoryCategory(cat);
                          }}
                          className={`px-2.5 py-1 text-[10px] font-skyrim-serif tracking-[0.18em] uppercase transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#d4af37]/20 text-[#d4af37] border border-[#d4af37]'
                              : 'text-[#9ca3af] hover:text-white border border-transparent'
                          }`}
                        >
                          {cat}
                        </button>
                      );
                    })}
                  </div>

                  {/* SkyUI Table Column Headers */}
                  <div className="grid grid-cols-12 text-[10px] font-skyrim-serif tracking-[0.2em] text-[#6b7280] pb-2 px-2 border-b border-[#374151]/60">
                    <div className="col-span-7">ITEM NAME</div>
                    <div className="col-span-2 text-right">WEIGHT</div>
                    <div className="col-span-3 text-right">VALUE</div>
                  </div>

                  {/* Vertical Project List */}
                  <div className="divide-y divide-[#1f2937]/70 mt-1">
                    {filteredProjects.map((proj) => {
                      const isSelected = activeProject.id === proj.id;
                      return (
                        <button
                          key={proj.id}
                          onClick={() => {
                            playMenuTick();
                            setSelectedProjectId(proj.id);
                          }}
                          onMouseEnter={() => {
                            if (selectedProjectId !== proj.id) {
                              playMenuTick();
                              setSelectedProjectId(proj.id);
                            }
                          }}
                          className={`w-full grid grid-cols-12 items-center py-3 px-2 text-left transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-gradient-to-r from-[#d4af37]/20 via-[#d4af37]/10 to-transparent text-white'
                              : 'text-[#9ca3af] hover:text-[#e5e7eb] hover:bg-white/[0.03]'
                          }`}
                        >
                          <div className="col-span-7 flex items-center gap-2 pr-2">
                            <span
                              className={`w-2 h-2 rotate-45 shrink-0 transition-all ${
                                isSelected
                                  ? 'bg-[#d4af37] scale-110 shadow-[0_0_6px_#d4af37]'
                                  : 'border border-[#6b7280]'
                              }`}
                            />
                            <span className="text-xs sm:text-sm font-medium truncate">
                              {proj.name}
                            </span>
                          </div>
                          <div className="col-span-2 text-right text-xs font-mono opacity-80">
                            {proj.weight}
                          </div>
                          <div className="col-span-3 text-right text-xs font-mono text-[#d4af37]">
                            {proj.value}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Carry Weight Footer */}
                <div className="mt-4 pt-3 border-t border-[#374151] flex items-center justify-between text-[11px] font-skyrim-serif tracking-[0.18em] text-[#9ca3af]">
                  <span>ARTIFACTS FORGED: {INVENTORY_PROJECTS.length}</span>
                  <span>
                    CARRY WEIGHT <span className="text-[#e5e7eb]">12.8 / 350</span>
                  </span>
                </div>
              </div>

              {/* RIGHT COLUMN: Item Inspection Card */}
              <div className="lg:col-span-7 relative bg-[#0a0c10]/90 border border-[#4b5563]/90 p-6 sm:p-8 backdrop-blur-md flex flex-col justify-between">
                <SkyrimCornerFiligree />

                <div>
                  {/* Item Tier & Classification */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-skyrim-serif tracking-[0.22em] text-[#d4af37] uppercase mb-2">
                    <span>{activeProject.tier}</span>
                    <span className="text-[#9ca3af]">{activeProject.category}</span>
                  </div>

                  {/* Stylized Geometric Emblem + Title */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center my-2">
                    <div className="sm:col-span-4">
                      <ProjectArtifactEmblem type={activeProject.emblemType} />
                    </div>
                    <div className="sm:col-span-8 text-center sm:text-left">
                      <h3 className="font-skyrim-serif text-xl sm:text-3xl font-bold tracking-[0.12em] text-white uppercase">
                        {activeProject.name}
                      </h3>
                      <SkyrimDivider />
                      <p className="text-xs sm:text-sm text-[#cbd5e1] leading-relaxed font-light">
                        {activeProject.lore}
                      </p>
                    </div>
                  </div>

                  {/* Tech Stack Enchantments */}
                  <div className="mt-5 p-4 bg-[#07090d]/90 border border-[#374151]/80">
                    <div className="text-[10px] font-skyrim-serif tracking-[0.25em] text-[#93c5fd] uppercase mb-2.5 text-center">
                      ACTIVE ENCHANTMENTS // TECH STACK
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {activeProject.enchantments.map((ench, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-2 text-xs text-[#e5e7eb]"
                        >
                          <span className="w-1.5 h-1.5 rotate-45 bg-[#60a5fa] shrink-0" />
                          <span>{ench}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Item Stats Bar */}
                  <div className="grid grid-cols-3 gap-4 mt-5 pt-4 border-t border-[#374151]/70 text-center">
                    <div>
                      <div className="text-[10px] font-skyrim-serif tracking-[0.2em] text-[#9ca3af]">
                        PERFORMANCE
                      </div>
                      <div className="font-skyrim-serif text-base sm:text-lg text-white font-bold">
                        {activeProject.stats.performance}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] font-skyrim-serif tracking-[0.2em] text-[#9ca3af]">
                        SCALABILITY
                      </div>
                      <div className="font-skyrim-serif text-base sm:text-lg text-white font-bold">
                        {activeProject.stats.scale}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] font-skyrim-serif tracking-[0.2em] text-[#9ca3af]">
                        COMPLEXITY
                      </div>
                      <div className="font-skyrim-serif text-base sm:text-lg text-[#d4af37] font-bold">
                        {activeProject.stats.complexity}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center justify-end gap-3 mt-6 pt-4 border-t border-[#374151]/70">
                  
                  {
                    activeProject.disableRepo ? (
                    <button
                      type="button"
                      disabled
                      aria-disabled="true"
                      className="flex items-center gap-2 px-4 py-2 bg-[#11151c]/50 border border-[#4b5563]/40 font-skyrim-serif text-xs tracking-[0.2em] text-[#e5e7eb]/40 uppercase cursor-not-allowed opacity-60"
                    >
                      {/* <IconBrandGithub size={14} stroke={1.75} /> */}
                      <span>{activeProject.repoUrl}</span>
                    </button>
                  ) : (
                    <a
                      href={activeProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => {
                        e.preventDefault();
                        playMenuTick();
                      }}
                      className="flex items-center gap-2 px-4 py-2 bg-[#11151c] border border-[#4b5563] hover:border-[#e5e7eb] font-skyrim-serif text-xs tracking-[0.2em] text-[#e5e7eb] uppercase transition-colors"
                    >
                      <IconBrandGithub size={14} stroke={1.75} />
                      <span>VIEW SOURCE</span>
                    </a>
                  )}
                  {
                    activeProject.demoUrl == '#demo-spatial' && 
                    <a
                      onClick={(e) => {
                        e.preventDefault();
                        playMenuTick();
                      }}
                      className="flex items-center gap-2 px-5 py-2 bg-[#d4af37]/15 border border-[#d4af37] hover:bg-[#d4af37] hover:text-[#090b0e] font-skyrim-serif text-xs font-bold tracking-[0.2em] text-[#d4af37] uppercase transition-colors"
                    >
                      <span>THIS WEBPAGE</span>
                    </a>
                  }
                  {activeProject.demoUrl !== '#demo-spatial' && (
                    activeProject.disableDemo ? (
                      <button
                        type="button"
                        disabled
                        aria-disabled="true"
                        className="flex items-center gap-2 px-5 py-2 bg-[#d4af37]/5 border border-[#d4af37]/30 font-skyrim-serif text-xs font-bold tracking-[0.2em] text-[#d4af37]/40 uppercase cursor-not-allowed opacity-60"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>DEMO UNAVAILABLE</span>
                      </button>
                    ) : (
                      <a
                        href={activeProject.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => {
                          e.preventDefault();
                          playMenuTick();
                        }}
                        className="flex items-center gap-2 px-5 py-2 bg-[#d4af37]/15 border border-[#d4af37] hover:bg-[#d4af37] hover:text-[#090b0e] font-skyrim-serif text-xs font-bold tracking-[0.2em] text-[#d4af37] uppercase transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>INSPECT LIVE DEMO</span>
                      </a>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
    );
}