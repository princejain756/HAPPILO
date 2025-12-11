/**
 * Check if WebGL is supported in the current browser
 */
export const checkWebGLSupport = (): boolean => {
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    return !!gl;
  } catch {
    return false;
  }
};

/**
 * Check if WebGL 2 is supported
 */
export const checkWebGL2Support = (): boolean => {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    return !!gl;
  } catch {
    return false;
  }
};

/**
 * Get device performance tier based on available features
 */
export const getPerformanceTier = (): 'high' | 'medium' | 'low' => {
  if (typeof navigator === 'undefined') return 'low';

  const cores =
    (navigator as any).hardwareConcurrency || navigator.maxTouchPoints || 1;
  const memory = (navigator as any).deviceMemory || 4;

  if (cores >= 4 && memory >= 8) return 'high';
  if (cores >= 2 && memory >= 4) return 'medium';
  return 'low';
};

/**
 * Check if device is mobile
 */
export const isMobileDevice = (): boolean => {
  if (typeof window === 'undefined') return false;

  const userAgent = navigator.userAgent.toLowerCase();
  return (
    /mobile|android|iphone|ipad|ipod|blackberry|iemobile|opera mini/.test(
      userAgent
    ) || navigator.maxTouchPoints > 2
  );
};
