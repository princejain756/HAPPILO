import { create } from 'zustand';

interface HeroState {
  mouseX: number;
  mouseY: number;
  scrollY: number;
  isSupported: boolean;
  isHeroVisible: boolean;
  setMousePosition: (x: number, y: number) => void;
  setScrollY: (y: number) => void;
  setSupported: (supported: boolean) => void;
  setHeroVisible: (visible: boolean) => void;
}

export const useHeroStore = create<HeroState>((set) => ({
  mouseX: 0,
  mouseY: 0,
  scrollY: 0,
  isSupported: true,
  isHeroVisible: true,
  setMousePosition: (x, y) => set({ mouseX: x, mouseY: y }),
  setScrollY: (y) => set({ scrollY: y }),
  setSupported: (supported) => set({ isSupported: supported }),
  setHeroVisible: (visible) => set({ isHeroVisible: visible }),
}));
