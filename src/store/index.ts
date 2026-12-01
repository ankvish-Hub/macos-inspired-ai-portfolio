import { create } from 'zustand';

export type WindowId =
  | 'finder'
  | 'about'
  | 'projects'
  | 'ai-assistant'
  | 'resume'
  | 'vscode'
  | 'terminal'
  | 'contact'
  | 'settings'
  | 'project-detail';

export interface WindowState {
  id: WindowId;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  position: { x: number; y: number };
  size: { width: number; height: number };
  data?: Record<string, unknown>;
}

export type Theme = 'dark' | 'light';
export type Wallpaper = string;
export type AccentColor = string;

interface AppState {
  // Windows
  windows: WindowState[];
  activeWindowId: WindowId | null;
  nextZIndex: number;
  booted: boolean;

  // Theme
  theme: Theme;
  accentColor: AccentColor;
  wallpaper: Wallpaper;
  animationSpeed: number;
  dockPosition: 'bottom' | 'left' | 'right';
  transparency: number;
  soundEnabled: boolean;

  // Spotlight
  spotlightOpen: boolean;

  // Actions
  setBooted: (v: boolean) => void;
  openWindow: (id: WindowId, title: string, pos?: { x: number; y: number }, size?: { width: number; height: number }) => void;
  closeWindow: (id: WindowId) => void;
  minimizeWindow: (id: WindowId) => void;
  maximizeWindow: (id: WindowId) => void;
  focusWindow: (id: WindowId) => void;
  moveWindow: (id: WindowId, pos: { x: number; y: number }) => void;
  resizeWindow: (id: WindowId, size: { width: number; height: number }) => void;
  setTheme: (t: Theme) => void;
  setAccentColor: (c: AccentColor) => void;
  setWallpaper: (w: Wallpaper) => void;
  setAnimationSpeed: (s: number) => void;
  setDockPosition: (p: 'bottom' | 'left' | 'right') => void;
  setTransparency: (t: number) => void;
  setSoundEnabled: (v: boolean) => void;
  toggleSpotlight: () => void;
  closeSpotlight: () => void;
  resetWindow: (id: WindowId) => void;
  updateWindowData: (id: WindowId, data: Record<string, unknown>) => void;
}

const defaultWallpapers = {
  dark: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80',
  light: 'https://images.unsplash.com/photo-1618588507085-c79565432917?w=1920&q=80',
};

const getDefaultPos = (id: WindowId) => {
  const positions: Record<string, { x: number; y: number; w: number; h: number }> = {
    finder: { x: 80, y: 60, w: 680, h: 460 },
    about: { x: 120, y: 70, w: 700, h: 560 },
    projects: { x: 100, y: 50, w: 800, h: 580 },
    'ai-assistant': { x: 140, y: 80, w: 750, h: 600 },
    resume: { x: 160, y: 60, w: 750, h: 620 },
    vscode: { x: 90, y: 55, w: 820, h: 590 },
    terminal: { x: 130, y: 100, w: 680, h: 480 },
    contact: { x: 150, y: 70, w: 650, h: 550 },
    settings: { x: 180, y: 80, w: 650, h: 520 },
    'project-detail': { x: 200, y: 90, w: 700, h: 540 },
  };
  return positions[id] || { x: 150, y: 80, w: 700, h: 500 };
};

export const useAppStore = create<AppState>((set, get) => ({
  windows: [],
  activeWindowId: null,
  nextZIndex: 10,
  booted: false,
  theme: 'dark',
  accentColor: '#0071e3',
  wallpaper: defaultWallpapers.dark,
  animationSpeed: 1,
  dockPosition: 'bottom',
  transparency: 25,
  soundEnabled: false,
  spotlightOpen: false,

  setBooted: (v) => set({ booted: v }),

  openWindow: (id, title, pos, size) => {
    const { windows, nextZIndex } = get();
    const existing = windows.find((w) => w.id === id);
    const def = getDefaultPos(id);
    const newZ = nextZIndex + 1;

    if (existing) {
      set({
        windows: windows.map((w) =>
          w.id === id ? { ...w, isOpen: true, isMinimized: false, zIndex: newZ, position: pos || w.position, size: size || w.size } : w
        ),
        activeWindowId: id,
        nextZIndex: newZ,
      });
    } else {
      set({
        windows: [
          ...windows,
          {
            id,
            title,
            isOpen: true,
            isMinimized: false,
            isMaximized: false,
            zIndex: newZ,
            position: pos || { x: def.x + Math.random() * 40 - 20, y: def.y + Math.random() * 30 - 15 },
            size: size || { width: def.w, height: def.h },
            data: {},
          },
        ],
        activeWindowId: id,
        nextZIndex: newZ,
      });
    }
  },

  closeWindow: (id) => {
    set((s) => ({
      windows: s.windows.filter((w) => w.id !== id),
      activeWindowId: s.activeWindowId === id ? null : s.activeWindowId,
    }));
  },

  minimizeWindow: (id) => {
    set((s) => ({
      windows: s.windows.map((w) => (w.id === id ? { ...w, isMinimized: true } : w)),
    }));
  },

  maximizeWindow: (id) => {
    set((s) => ({
      windows: s.windows.map((w) =>
        w.id === id ? { ...w, isMaximized: !w.isMaximized, zIndex: s.nextZIndex + 1 } : w
      ),
      activeWindowId: id,
      nextZIndex: s.nextZIndex + 1,
    }));
  },

  focusWindow: (id) => {
    const { nextZIndex } = get();
    set((s) => ({
      windows: s.windows.map((w) => (w.id === id ? { ...w, zIndex: nextZIndex + 1, isMinimized: false } : w)),
      activeWindowId: id,
      nextZIndex: nextZIndex + 1,
    }));
  },

  moveWindow: (id, pos) => {
    set((s) => ({
      windows: s.windows.map((w) => (w.id === id ? { ...w, position: pos } : w)),
    }));
  },

  resizeWindow: (id, size) => {
    set((s) => ({
      windows: s.windows.map((w) => (w.id === id ? { ...w, size } : w)),
    }));
  },

  setTheme: (t) => {
    set({
      theme: t,
      wallpaper: t === 'dark' ? defaultWallpapers.dark : defaultWallpapers.light,
    });
  },

  setAccentColor: (c) => set({ accentColor: c }),
  setWallpaper: (w) => set({ wallpaper: w }),
  setAnimationSpeed: (s) => set({ animationSpeed: s }),
  setDockPosition: (p) => set({ dockPosition: p }),
  setTransparency: (t) => set({ transparency: t }),
  setSoundEnabled: (v) => set({ soundEnabled: v }),
  toggleSpotlight: () => set((s) => ({ spotlightOpen: !s.spotlightOpen })),
  closeSpotlight: () => set({ spotlightOpen: false }),

  resetWindow: (id) => {
    const def = getDefaultPos(id);
    set((s) => ({
      windows: s.windows.map((w) =>
        w.id === id
          ? { ...w, position: { x: def.x, y: def.y }, size: { width: def.w, height: def.h }, isMaximized: false }
          : w
      ),
    }));
  },

  updateWindowData: (id, data) => {
    set((s) => ({
      windows: s.windows.map((w) =>
        w.id === id ? { ...w, data: { ...w.data, ...data } } : w
      ),
    }));
  },
}));
