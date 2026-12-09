import { useMemo, useState } from 'react';
import { IconBrandGithub, IconBrandLinkedin } from '@tabler/icons-react';
import { Send, Copy, Check } from 'lucide-react';
import { SkyrimDivider, SkyrimCornerFiligree } from './helpers/OrnateSkyrimKnotWorkAndFiligree';

export function DownContact(
    {
        // Variables
        arrivalCount,
        MAP_LOCATIONS,
        courierCopied,
        // Methods
        setCourierCopied,
        navigateTo,
        playTransitionWhoosh,
        // Sound
        playMenuTick
    }
) {
    const [selectedMapPin, setSelectedMapPin] = useState(MAP_LOCATIONS[0]);
    const [ravenForm, setRavenForm] = useState({ name: '', email: '', message: '' });
    const [ravenDispatched, setRavenDispatched] = useState(false);

    const handleDispatchRaven = (e) => {
        e.preventDefault();
        console.log("ravenForm.name: " + ravenForm.name);
        console.log("ravenForm.email: " + ravenForm.email);
        console.log("ravenForm.message: " + ravenForm.message);
        if (!ravenForm.name.trim() || !ravenForm.email.trim() || !ravenForm.message.trim()) {
            return;
        }
        
        const recipient = 'tarunp537@gmail.com';
        const subject = encodeURIComponent(`Portfolio Missive from ${ravenForm.name.trim()}`);
        const body = encodeURIComponent(
            `Sender: ${ravenForm.name.trim()}\n` +
            `Return Address: ${ravenForm.email.trim()}\n\n` +
            `Quest Briefing:\n${ravenForm.message.trim()}`
        );

        playTransitionWhoosh();
        window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
        // window.open(`mailto:${recipient}?subject=${subject}&body=${body}`, '_blank', 'noopener,noreferrer');
        // window.open(`mailto:${recipient}?subject=${subject}&body=${body}`, '_self');

        setRavenDispatched(true);
        setRavenForm({ name: '', email: '', message: '' });
    };

    const handleCopyEmail = () => {
        playMenuTick();
        navigator.clipboard?.writeText('tarunp537@gmail.com');
        setCourierCopied(true);
        setTimeout(() => setCourierCopied(false), 3200);
    };
    return (
        <section
          aria-label="World Map and Contact Beacon"
          className="absolute top-[200vh] left-[100vw] w-screen h-screen flex flex-col justify-between pt-16 pb-8 px-4 sm:px-10 md:px-14 overflow-y-auto skyrim-scroll"
        >
          {/* Top-Edge Return Trigger: ↑ HUB */}
          <div className="flex justify-center">
            <button
              onClick={() => navigateTo(0, 0)}
              onMouseEnter={playMenuTick}
              className="group flex items-center gap-2 px-6 py-2 bg-[#0a0c10]/90 border border-[#4b5563] hover:border-[#d4af37] font-skyrim-serif text-xs sm:text-sm tracking-[0.28em] text-[#e5e7eb] uppercase transition-colors cursor-pointer"
            >
              <span className="text-[#d4af37] transition-transform group-hover:-translate-y-1">
                ↑
              </span>
              <span>HUB</span>
            </button>
          </div>

          <div
            key={`contact-${arrivalCount}`}
            className="max-w-6xl w-full mx-auto my-auto animate-skyrim-reveal"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* LEFT COLUMN: Stylized Dark Parchment Topographic World Map */}
              <div className="lg:col-span-7 relative min-h-[310px] sm:min-h-[370px] bg-[#090c11]/90 border border-[#4b5563]/90 p-5 overflow-hidden backdrop-blur-md flex flex-col justify-between">
                <SkyrimCornerFiligree />

                {/* Topographic Contour SVG Vector Map */}
                <svg
                  viewBox="0 0 600 360"
                  className="pointer-events-none absolute inset-0 w-full h-full opacity-35"
                  fill="none"
                >
                  {/* Map Grid Lines */}
                  <path
                    d="M0 90H600M0 180H600M0 270H600M150 0V360M300 0V360M450 0V360"
                    stroke="#374151"
                    strokeWidth="0.8"
                    strokeDasharray="4 4"
                  />
                  {/* Topographic Mountain Ridges & Coastlines */}
                  <path
                    d="M40 280 Q 140 210, 240 240 T 460 190 T 570 250"
                    stroke="#6b7280"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M70 120 Q 180 70, 290 115 T 520 85"
                    stroke="#6b7280"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M120 175 C 180 140, 260 150, 320 185 C 380 220, 440 165, 500 180"
                    stroke="#d4af37"
                    strokeOpacity="0.45"
                    strokeWidth="1"
                  />
                  {/* Decorative Map Compass Rose */}
                  <circle cx="80" cy="70" r="24" stroke="#6b7280" strokeWidth="0.8" />
                  <path d="M80 40V100M50 70H110" stroke="#6b7280" strokeWidth="0.8" />
                </svg>

                {/* Regional Hold Labels */}
                <div className="relative z-10 flex justify-between text-[9px] sm:text-[10px] font-skyrim-serif tracking-[0.26em] text-[#6b7280] uppercase">
                  <span>OPEN SOURCE FRONTIER</span>
                  <span>CLOUD REALM</span>
                </div>

                {/* Interactive Fast-Travel Location Markers */}
                <div className="relative flex-1 my-2">
                  {MAP_LOCATIONS.map((loc) => {
                    const isSelected = selectedMapPin.id === loc.id;
                    return (
                      <button
                        key={loc.id}
                        onClick={() => {
                          playMenuTick();
                          setSelectedMapPin(loc);
                        }}
                        style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
                        className="group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center cursor-pointer focus:outline-none z-20"
                      >
                        {/* Skyrim Fast Travel Shield/Diamond Marker */}
                        <div
                          className={`w-6 h-6 rotate-45 flex items-center justify-center border transition-all ${
                            isSelected
                              ? 'bg-[#d4af37] border-white scale-110 shadow-[0_0_15px_rgba(212,175,55,0.8)]'
                              : 'bg-[#0b0e13] border-[#9ca3af] group-hover:border-[#d4af37]'
                          }`}
                        >
                          <span
                            className={`w-2 h-2 ${
                              isSelected ? 'bg-[#090b0e]' : 'bg-[#d4af37]'
                            }`}
                          />
                        </div>
                        <span
                          className={`mt-2 px-2 py-0.5 text-[9px] sm:text-[10px] font-skyrim-serif tracking-[0.18em] whitespace-nowrap border ${
                            isSelected
                              ? 'bg-[#090b0e]/95 border-[#d4af37] text-[#d4af37]'
                              : 'bg-[#090b0e]/80 border-[#374151] text-[#e5e7eb]'
                          }`}
                        >
                          {loc.name}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Selected Map Location Footer Bar */}
                <div className="relative z-10 p-3.5 bg-[#07090d]/90 border border-[#374151] flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="font-skyrim-serif text-xs sm:text-sm font-bold tracking-[0.16em] text-[#d4af37] uppercase">
                      {selectedMapPin.name} —{' '}
                      <span className="text-[#e5e7eb] font-normal">
                        {selectedMapPin.subtitle}
                      </span>
                    </div>
                    <p className="text-xs text-[#9ca3af] mt-0.5">
                      {selectedMapPin.desc}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleCopyEmail}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-[#12161f] border border-[#4b5563] hover:border-[#d4af37] font-skyrim-serif text-[10px] tracking-[0.18em] text-[#e5e7eb] uppercase cursor-pointer"
                    >
                      <Copy className="w-3 h-3 text-[#d4af37]" />
                      <span>COPY EMAIL</span>
                    </button>

                    <a
                      href="https://github.com/SaitarunPatel/"
                      target="_blank"
                      onClick={(e) => {
                        // e.preventDefault();
                        playMenuTick();
                      }}
                      title="GitHub Forge"
                      className="p-2 bg-[#12161f] border border-[#4b5563] hover:border-[#d4af37] text-[#e5e7eb]"
                    >
                      <IconBrandGithub size={14} stroke={1.75} className="text-current" />
                    </a>

                    <a
                      href="https://www.linkedin.com/in/saitarun-patel-b1134b1a1/"
                      target="_blank"
                      onClick={(e) => {
                        // e.preventDefault();
                        playMenuTick();
                      }}
                      title="LinkedIn Citadel"
                      className="p-2 bg-[#12161f] border border-[#4b5563] hover:border-[#d4af37] text-[#e5e7eb]"
                    >
                      <IconBrandLinkedin size={14} stroke={1.75} className="text-current" />
                    </a>
                  </div>
                </div>
              </div>

              {/* RIGHT COLUMN: Send Courier / Raven Form */}
              <div className="lg:col-span-5 relative bg-[#0a0c10]/90 border border-[#4b5563]/90 p-6 sm:p-7 backdrop-blur-md flex flex-col justify-between">
                <SkyrimCornerFiligree />

                <div>
                  <div className="text-[10px] font-skyrim-serif tracking-[0.26em] text-[#d4af37] uppercase">
                    DISPATCH RAVEN // DIRECT MESSAGE
                  </div>
                  <h3 className="font-skyrim-serif text-xl sm:text-2xl font-bold tracking-[0.14em] skyrim-gold-text uppercase mt-1">
                    SEND A COURIER
                  </h3>
                  <SkyrimDivider />
                </div>

                {ravenDispatched ? (
                  <div className="my-auto py-8 text-center">
                    <div className="w-12 h-12 mx-auto mb-4 rotate-45 border border-[#d4af37] bg-[#d4af37]/15 flex items-center justify-center">
                      <Check className="w-6 h-6 text-[#d4af37] -rotate-45" />
                    </div>
                    <div className="font-skyrim-serif text-base tracking-[0.2em] text-white uppercase mb-2">
                      RAVEN DISPATCHED
                    </div>
                    <p className="text-xs text-[#9ca3af] max-w-xs mx-auto mb-5 leading-relaxed">
                      Your missive has been sent across the realm. Expect a reply
                      before two suns have set.
                    </p>
                    <button
                      onClick={() => setRavenDispatched(false)}
                      className="px-4 py-2 bg-[#12161f] border border-[#4b5563] hover:border-[#d4af37] font-skyrim-serif text-xs tracking-[0.2em] text-[#e5e7eb] uppercase cursor-pointer"
                    >
                      INSCRIBE NEW MISSIVE
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleDispatchRaven} className="space-y-3.5 mt-2">
                    <div>
                      <label className="block font-skyrim-serif text-[10px] tracking-[0.22em] text-[#9ca3af] uppercase mb-1">
                        SENDER NAME
                      </label>
                      <input
                        type="text"
                        required
                        value={ravenForm.name}
                        onChange={(e) =>
                          setRavenForm({ ...ravenForm, name: e.target.value })
                        }
                        placeholder="Jarl Balgruuf"
                        className="w-full px-3.5 py-2 bg-[#07090d] border border-[#4b5563] focus:border-[#d4af37] text-xs sm:text-sm text-white outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block font-skyrim-serif text-[10px] tracking-[0.22em] text-[#9ca3af] uppercase mb-1">
                        RETURN COURIER ADDRESS (EMAIL)
                      </label>
                      <input
                        type="email"
                        required
                        value={ravenForm.email}
                        onChange={(e) =>
                          setRavenForm({ ...ravenForm, email: e.target.value })
                        }
                        placeholder="envoy@whiterun.hold"
                        className="w-full px-3.5 py-2 bg-[#07090d] border border-[#4b5563] focus:border-[#d4af37] text-xs sm:text-sm text-white outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block font-skyrim-serif text-[10px] tracking-[0.22em] text-[#9ca3af] uppercase mb-1">
                        QUEST BRIEFING / MESSAGE
                      </label>
                      <textarea
                        rows={3}
                        required
                        value={ravenForm.message}
                        onChange={(e) =>
                          setRavenForm({ ...ravenForm, message: e.target.value })
                        }
                        placeholder="Inscribe your message, architectural inquiry, or quest details..."
                        className="w-full px-3.5 py-2 bg-[#07090d] border border-[#4b5563] focus:border-[#d4af37] text-xs sm:text-sm text-white outline-none transition-colors resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 py-2.5 bg-[#d4af37]/15 border border-[#d4af37] hover:bg-[#d4af37] hover:text-[#090b0e] font-skyrim-serif text-xs font-bold tracking-[0.24em] text-[#d4af37] uppercase transition-colors cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>DISPATCH RAVEN</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>

          <div className="h-1" />
        </section>
    );
}