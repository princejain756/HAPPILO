'use client';

import { useState } from 'react';
import ThreeJsHero from '@/components/ThreeJsHero';

export default function Home() {
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const handleContentTrigger = (sectionId: string) => {
    setActiveSection(sectionId);
  };

  return (
    <main className="w-full overflow-hidden">
      {/* Hero Section */}
      <ThreeJsHero
        heading="Welcome to Innovation"
        subheading="Experience immersive 3D interactions with cutting-edge technology"
        ctaText="Explore Now"
        ctaHref="#features"
        onContentTrigger={handleContentTrigger}
      />

      {/* Content Section 1 */}
      <section
        id="features"
        className="min-h-screen flex items-center justify-center bg-gray-900 border-t border-gray-700"
      >
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Features
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Our Three.js hero brings your landing page to life with:
          </p>
          <ul className="text-left space-y-4 text-gray-300">
            <li className="flex items-start">
              <span className="text-orange-500 mr-4 text-xl">✓</span>
              <span>
                <strong>Animated Particles:</strong> Dynamic nut particles
                flowing across the screen
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-orange-500 mr-4 text-xl">✓</span>
              <span>
                <strong>Interactive Camera:</strong> Camera follows your cursor
                and scroll position
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-orange-500 mr-4 text-xl">✓</span>
              <span>
                <strong>Performance Optimized:</strong> 60fps target on desktop
                devices
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-orange-500 mr-4 text-xl">✓</span>
              <span>
                <strong>Responsive Design:</strong> Adapts seamlessly to all
                viewport sizes
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-orange-500 mr-4 text-xl">✓</span>
              <span>
                <strong>Graceful Fallback:</strong> Beautiful gradient fallback
                for unsupported devices
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* Content Section 2 */}
      <section className="min-h-screen flex items-center justify-center bg-gray-800 border-t border-gray-700">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Technology Stack
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-12">
            <div className="bg-gray-700 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-orange-500 mb-2">
                React
              </h3>
              <p className="text-gray-300">Modern component architecture</p>
            </div>
            <div className="bg-gray-700 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-orange-500 mb-2">
                Three.js
              </h3>
              <p className="text-gray-300">3D graphics library</p>
            </div>
            <div className="bg-gray-700 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-orange-500 mb-2">
                Next.js
              </h3>
              <p className="text-gray-300">SSR & static generation</p>
            </div>
            <div className="bg-gray-700 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-orange-500 mb-2">
                TypeScript
              </h3>
              <p className="text-gray-300">Type-safe development</p>
            </div>
            <div className="bg-gray-700 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-orange-500 mb-2">
                Zustand
              </h3>
              <p className="text-gray-300">State management</p>
            </div>
            <div className="bg-gray-700 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-orange-500 mb-2">
                Tailwind CSS
              </h3>
              <p className="text-gray-300">Utility-first styling</p>
            </div>
          </div>
        </div>
      </section>

      {activeSection && (
        <div className="fixed bottom-4 right-4 bg-green-600 text-white px-4 py-2 rounded-lg">
          Section triggered: {activeSection}
        </div>
      )}
    </main>
  );
}
