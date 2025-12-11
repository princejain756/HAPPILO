import { useEffect, useRef } from 'react';

interface PerformanceMetrics {
  fps: number;
  frameTime: number;
  isDropping: boolean;
}

const TARGET_FPS = 60;
const TARGET_FRAME_TIME = 1000 / TARGET_FPS;

export const usePerformanceMonitor = (
  callback?: (metrics: PerformanceMetrics) => void
): PerformanceMetrics => {
  const metricsRef = useRef<PerformanceMetrics>({
    fps: 60,
    frameTime: TARGET_FRAME_TIME,
    isDropping: false,
  });

  const frameTimesRef = useRef<number[]>([]);
  const lastFrameTimeRef = useRef<number>(performance.now());

  useEffect(() => {
    let animationFrameId: number;

    const measureFrame = () => {
      const now = performance.now();
      const frameTime = now - lastFrameTimeRef.current;

      frameTimesRef.current.push(frameTime);

      // Keep only last 60 frames for averaging
      if (frameTimesRef.current.length > 60) {
        frameTimesRef.current.shift();
      }

      const averageFrameTime =
        frameTimesRef.current.reduce((a, b) => a + b, 0) /
        frameTimesRef.current.length;
      const fps = 1000 / averageFrameTime;

      metricsRef.current = {
        fps: Math.round(fps),
        frameTime: Math.round(averageFrameTime * 100) / 100,
        isDropping: fps < TARGET_FPS * 0.9, // Dropping if < 54 fps
      };

      if (callback) {
        callback(metricsRef.current);
      }

      lastFrameTimeRef.current = now;
      animationFrameId = requestAnimationFrame(measureFrame);
    };

    animationFrameId = requestAnimationFrame(measureFrame);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [callback]);

  return metricsRef.current;
};
