// ============================================================================
// SPATIAL COORDINATES & HASH ROUTING CONFIG
// ============================================================================

export const SCREENS = {
  CENTER: { x: 0, y: 0, hash: '#about', label: 'CHARACTER // HUB', bearing: 0 },
  LEFT:   { x: -1, y: 0, hash: '#projects', label: 'ITEMS // PROJECTS', bearing: -90 },
  RIGHT:  { x: 1, y: 0, hash: '#resume', label: 'MAGIC // CHRONICLE', bearing: 90 },
  TOP:    { x: 0, y: -1, hash: '#skills', label: 'SKILLS // CONSTELLATIONS', bearing: 0 },
  BOTTOM: { x: 0, y: 1, hash: '#contact', label: 'WORLD MAP // BEACON', bearing: 180 },
};

export const VALID_NODES = [
  { x: 0, y: 0, key: 'CENTER' },
  { x: -1, y: 0, key: 'LEFT' },
  { x: 1, y: 0, key: 'RIGHT' },
  { x: 0, y: -1, key: 'TOP' },
  { x: 0, y: 1, key: 'BOTTOM' },
];