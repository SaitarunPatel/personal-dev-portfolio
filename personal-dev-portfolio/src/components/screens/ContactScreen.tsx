import { Check, Copy, MapPin, Send } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { MAP_LOCATIONS } from '../../data/portfolioData';
// import { MapLocation, ScreenId } from '../../types/portfolio';
import type { MapLocation, ScreenId } from '../../types/portfolio';
import { playSfx } from '../../utils/soundEngine';
import { EdgeTrigger } from '../common/EdgeTrigger';

interface ContactScreenProps {
  isActive: boolean;
  onNavigate: (screen: ScreenId) => void;
  muted?: boolean;
}

export function ContactScreen({ isActive, onNavigate, muted = false }: ContactScreenProps) {
  const [selectedLoc, setSelectedLoc] = useState<MapLocation>(MAP_LOCATIONS[0]);
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [message, setMessage] = useState('');

  const handleLocationAction = (loc: MapLocation) => {
    playSfx('select', muted);
    setSelectedLoc(loc);

    if (loc.copyText) {
      navigator.clipboard?.writeText(loc.copyText).catch(() => {});
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } else if (loc.url) {
      window.open(loc.url, '_blank', 'noopener,noreferrer');
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    playSfx('select', muted);
    setSent(true);
    setSenderName('');
    setMessage('');
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <div className="relative h-full w-full flex items-center justify-center px-6 sm:px-20 pt-14 pb-12">
      {/* Return to Center Hub */}
      <EdgeTrigger
        direction="north"
        label="CHARACTER"
        sublabel="RETURN HUB"
        onClick={() => onNavigate('hub')}
        muted={muted}
      />

      <div
        className={`w-full max-w-4xl bg-[#0a0e16]/85 border border-[#c8aa6e]/35 backdrop-blur-md p-6 transition-all duration-700 ${
          isActive ? 'opacity-100 translate-y-0' : 'opacity-80 translate-y-3'
        }`}
      >
        <div className="flex items-center gap-2.5 border-b border-[#c8aa6e]/25 pb-3.5">
          <MapPin className="w-5 h-5 text-[#e5c785]" />
          <h2 className="font-skyrim text-lg sm:text-xl tracking-[0.2em] text-[#f5efe2]">
            WORLD MAP · FAST TRAVEL &amp; COURIER
          </h2>
        </div>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Interactive Map Markers */}
          <div className="md:col-span-7 relative h-60 sm:h-68 bg-[#09101a] border border-[#c8aa6e]/25 overflow-hidden">
            <svg viewBox="0 0 100 100" className="w-full h-full opacity-35">
              <path
                d="M12,24 Q38,14 62,28 T90,40 L84,78 Q55,88 24,76 Z"
                fill="#162234"
                stroke="#c8aa6e"
                strokeWidth="0.6"
              />
              <path
                d="M18,52 Q48,42 82,58"
                fill="none"
                stroke="#8ab4f8"
                strokeWidth="0.5"
                strokeDasharray="2 2"
              />
            </svg>

            {MAP_LOCATIONS.map((loc) => {
              const isSelected = loc.id === selectedLoc.id;
              return (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => handleLocationAction(loc)}
                  onMouseEnter={() => playSfx('hover', muted)}
                  style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group cursor-pointer"
                >
                  <span
                    className={`w-3.5 h-3.5 rotate-45 border transition-transform ${
                      isSelected
                        ? 'bg-[#ffd77a] border-white scale-125'
                        : 'bg-[#101827] border-[#e5c785] group-hover:scale-110'
                    }`}
                  />
                  <span className="mt-1 px-1.5 py-0.5 bg-[#06090f]/90 border border-[#c8aa6e]/30 font-skyrim text-[9px] tracking-wider text-[#f5efe2] whitespace-nowrap">
                    {loc.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Courier Message Box */}
          <div className="md:col-span-5 flex flex-col justify-between bg-[#0e1420]/90 border border-[#c8aa6e]/25 p-4">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-skyrim text-[11px] tracking-[0.2em] text-[#c8aa6e]">
                  {selectedLoc.region.toUpperCase()}
                </span>
                <button
                  type="button"
                  onClick={() => handleLocationAction(MAP_LOCATIONS[3])}
                  className="inline-flex items-center gap-1 text-[11px] font-skyrim text-[#ffd77a] hover:underline cursor-pointer"
                >
                  {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  <span>{copied ? 'COPIED' : 'EMAIL'}</span>
                </button>
              </div>
              <h3 className="font-skyrim text-lg text-[#f5efe2] mt-1">{selectedLoc.name}</h3>

              <form onSubmit={handleSubmit} className="mt-3 space-y-2.5">
                <input
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Your name or guild"
                  className="w-full px-3 py-1.5 bg-[#070b12] border border-[#c8aa6e]/25 text-sm text-[#f5efe2] placeholder:text-[#7c8596] focus:outline-none focus:border-[#ffd77a]"
                />
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Dispatch a message..."
                  className="w-full px-3 py-1.5 bg-[#070b12] border border-[#c8aa6e]/25 text-sm text-[#f5efe2] placeholder:text-[#7c8596] focus:outline-none focus:border-[#ffd77a] resize-none"
                />
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-2 bg-[#e5c785]/15 hover:bg-[#e5c785]/25 border border-[#ffd77a]/60 font-skyrim text-xs tracking-[0.2em] text-[#ffd77a] transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{sent ? 'DISPATCH SENT' : 'SEND COURIER'}</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}