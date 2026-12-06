import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { SCREEN_META } from '../data/portfolioData';
// import { Coords, ScreenId } from '../types/portfolio';
import type { Coords, ScreenId } from '../types/portfolio';
import { playSfx } from '../utils/soundEngine';

const VALID_SCREENS: ScreenId[] = ['hub', 'projects', 'resume', 'skills', 'contact'];

function getInitialScreenFromHash(): ScreenId {
  if (typeof window === 'undefined') return 'hub';
  const hash = window.location.hash.replace('#', '').toLowerCase() as ScreenId;
  return VALID_SCREENS.includes(hash) ? hash : 'hub';
}

function getScreenFromCoords(coords: Coords): ScreenId {
  if (coords.x === -1 && coords.y === 0) return 'projects';
  if (coords.x === 1 && coords.y === 0) return 'resume';
  if (coords.x === 0 && coords.y === -1) return 'skills';
  if (coords.x === 0 && coords.y === 1) return 'contact';
  return 'hub';
}

export function useSpatialNavigation(muted = false) {
  const [activeScreen, setActiveScreen] = useState<ScreenId>(getInitialScreenFromHash);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const coords = useMemo<Coords>(() => SCREEN_META[activeScreen].coords, [activeScreen]);

  const navigateTo = useCallback(
    (screen: ScreenId) => {
      setActiveScreen((prev) => {
        if (prev !== screen) {
          playSfx('navigate', muted);
        }
        return screen;
      });

      if (typeof window !== 'undefined') {
        const nextHash = screen === 'hub' ? '' : `#${screen}`;
        window.history.replaceState(null, '', nextHash || window.location.pathname + window.location.search);
      }
    },
    [muted]
  );

  // Sync browser back/forward hash changes
  useEffect(() => {
    const handleHashChange = () => {
      setActiveScreen(getInitialScreenFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Keyboard controls: WASD, Arrow keys, Escape/Tab to return to Hub
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);
      if (isTyping) return;

      if (e.key === 'Escape' || e.key === 'Tab') {
        e.preventDefault();
        navigateTo('hub');
        return;
      }

      const key = e.key.toLowerCase();
      let nextX = coords.x;
      let nextY = coords.y;

      if (key === 'arrowleft' || key === 'a') {
        nextX = Math.max(-1, coords.x - 1) as -1 | 0 | 1;
      } else if (key === 'arrowright' || key === 'd') {
        nextX = Math.min(1, coords.x + 1) as -1 | 0 | 1;
      } else if (key === 'arrowup' || key === 'w') {
        nextY = Math.max(-1, coords.y - 1) as -1 | 0 | 1;
      } else if (key === 'arrowdown' || key === 's') {
        nextY = Math.min(1, coords.y + 1) as -1 | 0 | 1;
      } else {
        return;
      }

      // Keep movement along the 4 cardinal arms connected to Center (0, 0)
      if (nextX !== 0 && nextY !== 0) {
        if (coords.x !== 0) nextY = 0;
        else nextX = 0;
      }

      const targetScreen = getScreenFromCoords({ x: nextX, y: nextY });
      navigateTo(targetScreen);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [coords, navigateTo]);

  // Touch swipe support for mobile/tablet
  useEffect(() => {
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        touchStartRef.current = {
          x: e.touches[0].clientX,
          y: e.touches[0].clientY,
        };
      }
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (!touchStartRef.current || e.changedTouches.length === 0) return;
      const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
      const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
      touchStartRef.current = null;

      const threshold = 70;
      if (Math.abs(dx) < threshold && Math.abs(dy) < threshold) return;

      if (Math.abs(dx) > Math.abs(dy)) {
        if (dx < -threshold && activeScreen === 'hub') navigateTo('resume');
        else if (dx > threshold && activeScreen === 'hub') navigateTo('projects');
        else if (dx < -threshold && activeScreen === 'projects') navigateTo('hub');
        else if (dx > threshold && activeScreen === 'resume') navigateTo('hub');
      } else {
        if (dy < -threshold && activeScreen === 'hub') navigateTo('contact');
        else if (dy > threshold && activeScreen === 'hub') navigateTo('skills');
        else if (dy < -threshold && activeScreen === 'skills') navigateTo('hub');
        else if (dy > threshold && activeScreen === 'contact') navigateTo('hub');
      }
    };

    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [activeScreen, navigateTo]);

  return { coords, activeScreen, navigateTo };
}