'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useThreeScene } from '@/hooks/useThreeScene';
import { useHeroStore } from '@/store/heroStore';
import {
  checkWebGLSupport,
  isMobileDevice,
  getPerformanceTier,
} from '@/lib/webglSupport';

export interface ThreeJsHeroProps {
  heading?: string;
  subheading?: string;
  ctaText?: string;
  ctaHref?: string;
  onContentTrigger?: (sectionId: string) => void;
  fallbackContent?: React.ReactNode;
}

export const ThreeJsHero: React.FC<ThreeJsHeroProps> = ({
  heading = 'Welcome to Innovation',
  subheading = 'Experience the next generation',
  ctaText = 'Get Started',
  ctaHref = '#',
  onContentTrigger,
  fallbackContent,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isSupported, setIsSupported] = useState(true);
  const [isMounted, setIsMounted] = useState(false);

  const setMousePosition = useHeroStore((s) => s.setMousePosition);
  const setScrollY = useHeroStore((s) => s.setScrollY);

  // Initialize scene support check
  useEffect(() => {
    setIsMounted(true);

    const supported = checkWebGLSupport();
    const isMobile = isMobileDevice();
    const performanceTier = getPerformanceTier();

    // Disable for very low performance devices or when WebGL isn't available
    const shouldRender =
      supported && performanceTier !== 'low' && !isMobile;
    setIsSupported(shouldRender);

    return () => {
      setIsMounted(false);
    };
  }, []);

  // Initialize Three.js scene
  useThreeScene({
    container: containerRef.current,
    enabled: isSupported && isMounted,
  });

  // Handle mouse movement
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition(e.clientX, e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [setMousePosition]);

  // Handle scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [setScrollY]);

  // Trigger content transitions on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const triggerPoint = window.innerHeight * 2;

      if (scrollY > triggerPoint && onContentTrigger) {
        onContentTrigger('next-section');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [onContentTrigger]);

  return (
    <section className="relative w-full min-h-screen overflow-hidden">
      {/* Three.js Canvas Container */}
      {isSupported && isMounted ? (
        <div
          ref={containerRef}
          className="absolute inset-0 w-full h-screen"
          data-testid="threejs-hero-canvas"
        />
      ) : (
        <div className="absolute inset-0 w-full h-screen bg-gradient-to-br from-gray-900 to-gray-800">
          {fallbackContent}
        </div>
      )}

      {/* Overlay Content */}
      <div className="relative z-10 flex flex-col items-center justify-center w-full h-screen">
        <div className="text-center max-w-2xl px-4">
          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-lg">
            {heading}
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-2xl text-gray-300 mb-10 drop-shadow-md">
            {subheading}
          </p>

          {/* CTA Button */}
          <a
            href={ctaHref}
            className="inline-block px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-lg transition-colors duration-300 shadow-lg"
          >
            {ctaText}
          </a>
        </div>
      </div>

      {/* Performance indicator (development only) */}
      {process.env.NODE_ENV === 'development' && (
        <div className="absolute bottom-4 left-4 z-20 text-xs text-gray-400 bg-black bg-opacity-50 px-2 py-1 rounded">
          WebGL: {isSupported ? 'Enabled' : 'Disabled'}
        </div>
      )}
    </section>
  );
};

export default ThreeJsHero;
