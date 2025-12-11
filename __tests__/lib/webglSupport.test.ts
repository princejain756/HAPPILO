import {
  checkWebGLSupport,
  checkWebGL2Support,
  getPerformanceTier,
  isMobileDevice,
} from '@/lib/webglSupport';

describe('WebGL Support Detection', () => {
  describe('checkWebGLSupport', () => {
    it('should return a boolean', () => {
      const result = checkWebGLSupport();
      expect(typeof result).toBe('boolean');
    });

    it('should handle missing WebGL gracefully', () => {
      const originalCreateElement = document.createElement;
      document.createElement = jest.fn((tag) => {
        const element = originalCreateElement.call(document, tag);
        if (tag === 'canvas') {
          (element as any).getContext = jest.fn(() => null);
        }
        return element;
      });

      const result = checkWebGLSupport();
      expect(result).toBe(false);

      document.createElement = originalCreateElement;
    });
  });

  describe('checkWebGL2Support', () => {
    it('should return a boolean', () => {
      const result = checkWebGL2Support();
      expect(typeof result).toBe('boolean');
    });
  });

  describe('getPerformanceTier', () => {
    it('should return valid performance tier', () => {
      const tier = getPerformanceTier();
      expect(['high', 'medium', 'low']).toContain(tier);
    });

    it('should return low for undefined navigator', () => {
      const originalNav = global.navigator;
      (global.navigator as any) = undefined;

      const tier = getPerformanceTier();
      expect(tier).toBe('low');

      global.navigator = originalNav;
    });
  });

  describe('isMobileDevice', () => {
    it('should return false on desktop user agent', () => {
      Object.defineProperty(navigator, 'userAgent', {
        value: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
        configurable: true,
      });

      const result = isMobileDevice();
      expect(result).toBe(false);
    });

    it('should return true on mobile user agent', () => {
      Object.defineProperty(navigator, 'userAgent', {
        value: 'Mozilla/5.0 (iPhone; CPU iPhone OS 14_0 like Mac OS X)',
        configurable: true,
      });

      const result = isMobileDevice();
      expect(result).toBe(true);
    });
  });
});
