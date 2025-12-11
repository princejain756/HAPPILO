import React from 'react';

export interface HeroFallbackProps {
  heading?: string;
  subheading?: string;
  ctaText?: string;
  ctaHref?: string;
}

export const HeroFallback: React.FC<HeroFallbackProps> = ({
  heading = 'Welcome to Innovation',
  subheading = 'Experience the next generation',
  ctaText = 'Get Started',
  ctaHref = '#',
}) => {
  return (
    <div className="w-full h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center relative overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-600 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse animation-delay-2000"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-2xl px-4">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
          {heading}
        </h1>
        <p className="text-lg md:text-2xl text-gray-300 mb-10">
          {subheading}
        </p>
        <a
          href={ctaHref}
          className="inline-block px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-lg transition-colors duration-300 shadow-lg"
        >
          {ctaText}
        </a>
      </div>

      {/* Decoration elements */}
      <div className="absolute top-20 left-10 w-20 h-20 border-2 border-orange-500 rounded-lg opacity-20 transform rotate-45"></div>
      <div className="absolute bottom-20 right-10 w-32 h-32 border-2 border-orange-500 rounded-full opacity-10"></div>
    </div>
  );
};

export default HeroFallback;
