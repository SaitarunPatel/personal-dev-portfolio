// ============================================================================
// ORNATE SKYRIM KNOTWORK & FILIGREE SVG HELPERS
// ============================================================================


export function SkyrimDivider({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-3 my-3 ${className}`}>
      <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#6b7280]/70 to-[#9ca3af]" />
      <svg width="22" height="12" viewBox="0 0 22 12" fill="none" className="shrink-0">
        <path
          d="M11 1L16 6L11 11L6 6L11 1Z"
          stroke="#d4af37"
          strokeWidth="1.2"
          fill="rgba(212, 175, 55, 0.18)"
        />
        <path d="M1 6H5M17 6H21" stroke="#9ca3af" strokeWidth="1" />
      </svg>
      <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#6b7280]/70 to-[#9ca3af]" />
    </div>
  );
}

export function SkyrimCornerFiligree() {
  return (
    <>
      {/* Top-Left Diamond Corner */}
      <span className="pointer-events-none absolute -top-1 -left-1 w-2.5 h-2.5 rotate-45 border border-[#9ca3af] bg-[#0b0e13]" />
      {/* Top-Right Diamond Corner */}
      <span className="pointer-events-none absolute -top-1 -right-1 w-2.5 h-2.5 rotate-45 border border-[#9ca3af] bg-[#0b0e13]" />
      {/* Bottom-Left Diamond Corner */}
      <span className="pointer-events-none absolute -bottom-1 -left-1 w-2.5 h-2.5 rotate-45 border border-[#9ca3af] bg-[#0b0e13]" />
      {/* Bottom-Right Diamond Corner */}
      <span className="pointer-events-none absolute -bottom-1 -right-1 w-2.5 h-2.5 rotate-45 border border-[#9ca3af] bg-[#0b0e13]" />
    </>
  );
}

export function ProjectArtifactEmblem({ type }) {
  return (
    <div className="relative w-28 h-28 sm:w-32 sm:h-32 mx-auto flex items-center justify-center">
      {/* Rotating Outer Astrolabe Ring */}
      <svg
        viewBox="0 0 120 120"
        className="w-full h-full animate-[spin_28s_linear_infinite]"
        fill="none"
      >
        <circle
          cx="60"
          cy="60"
          r="52"
          stroke="rgba(156, 163, 175, 0.35)"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <polygon
          points="60,6 114,60 60,114 6,60"
          stroke="rgba(212, 175, 55, 0.45)"
          strokeWidth="1.2"
        />
      </svg>

      {/* Inner Emblem Core */}
      <svg
        viewBox="0 0 80 80"
        className="absolute w-16 h-16 sm:w-20 sm:h-20"
        fill="none"
      >
        {type === 'shield' && (
          <>
            <path
              d="M40 8L66 18V38C66 55 54 67 40 73C26 67 14 55 14 38V18L40 8Z"
              stroke="#d4af37"
              strokeWidth="2"
              fill="rgba(212, 175, 55, 0.1)"
            />
            <path d="M40 16V64M22 34H58" stroke="#e5e7eb" strokeWidth="1.5" />
          </>
        )}
        {type === 'compass' && (
          <>
            <circle cx="40" cy="40" r="26" stroke="#d4af37" strokeWidth="1.8" />
            <polygon
              points="40,10 47,33 70,40 47,47 40,70 33,47 10,40 33,33"
              stroke="#e5e7eb"
              strokeWidth="1.5"
              fill="rgba(212, 175, 55, 0.15)"
            />
          </>
        )}
        {type === 'mesh' && (
          <>
            <polygon
              points="40,10 66,25 66,55 40,70 14,55 14,25"
              stroke="#d4af37"
              strokeWidth="1.8"
              fill="rgba(56, 189, 248, 0.08)"
            />
            <line x1="40" y1="10" x2="40" y2="70" stroke="#9ca3af" strokeWidth="1.2" />
            <line x1="14" y1="25" x2="66" y2="55" stroke="#9ca3af" strokeWidth="1.2" />
            <line x1="66" y1="25" x2="14" y2="55" stroke="#9ca3af" strokeWidth="1.2" />
          </>
        )}
        {type === 'crystal' && (
          <>
            <polygon
              points="40,6 60,26 52,72 28,72 20,26"
              stroke="#7dd3fc"
              strokeWidth="1.8"
              fill="rgba(125, 211, 252, 0.12)"
            />
            <polyline points="20,26 40,36 60,26" stroke="#d4af37" strokeWidth="1.5" />
            <line x1="40" y1="36" x2="40" y2="72" stroke="#d4af37" strokeWidth="1.5" />
          </>
        )}
        {type === 'gear' && (
          <>
            <circle cx="40" cy="40" r="22" stroke="#d4af37" strokeWidth="2" />
            <circle cx="40" cy="40" r="10" stroke="#e5e7eb" strokeWidth="1.5" />
            <path
              d="M40 10V18M40 62V70M10 40H18M62 40H70M19 19L25 25M55 55L61 61M61 19L55 25M25 55L19 61"
              stroke="#d4af37"
              strokeWidth="2"
            />
          </>
        )}
      </svg>
    </div>
  );
}