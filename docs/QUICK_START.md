# Quick Start Guide

Get up and running with the Three.js Hero component in minutes.

## Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd project
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Your First Three.js Hero

### Basic Implementation

```tsx
// app/page.tsx
import ThreeJsHero from '@/components/ThreeJsHero';

export default function Home() {
  return (
    <ThreeJsHero
      heading="Welcome to Our Site"
      subheading="Powered by Three.js"
      ctaText="Get Started"
      ctaHref="#features"
    />
  );
}
```

That's it! You now have an animated 3D hero section.

## Customization Examples

### Custom Content Triggers

```tsx
'use client';

import { useState } from 'react';
import ThreeJsHero from '@/components/ThreeJsHero';

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);

  const handleContentTrigger = (sectionId: string) => {
    if (sectionId === 'next-section') {
      setIsScrolled(true);
      // Trigger animations, load content, etc.
    }
  };

  return (
    <>
      <ThreeJsHero
        heading="Welcome"
        onContentTrigger={handleContentTrigger}
      />
      {isScrolled && (
        <section className="min-h-screen bg-white">
          {/* Your next section content */}
        </section>
      )}
    </>
  );
}
```

### Styling the Hero

```tsx
<ThreeJsHero
  heading={
    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500">
      Gradient Heading
    </span>
  }
/>
```

### Custom Colors

Edit `lib/sceneSetup.ts`:

```tsx
// Change background color
scene.background = new THREE.Color(0x1a1a2e); // Dark navy

// Change ambient light color
const ambientLight = new THREE.AmbientLight(0xff9500, 0.6); // Warm light
```

## Building for Production

### Build the Application

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

### Optimize for Deployment

1. **Enable static optimization** in `next.config.js`:
```js
export const staticPageGenerationTimeout = 60;
```

2. **Use dynamic imports for Three.js**:
```tsx
import dynamic from 'next/dynamic';

const ThreeJsHero = dynamic(
  () => import('@/components/ThreeJsHero'),
  { ssr: false }
);
```

## Common Tasks

### Change Particle Count

Edit `hooks/useThreeScene.ts`:

```tsx
const particles = createNutParticles(30); // Increase from 20 to 30
```

### Add More Lights

In `lib/sceneSetup.ts`, add to the `createScene` function:

```tsx
const customLight = new THREE.SpotLight(0xff00ff, 0.8);
customLight.position.set(-5, 5, 5);
scene.add(customLight);
```

### Change Particle Shape

Create a new geometry in `lib/nutGeometry.ts`:

```tsx
export const createCubeParticles = (count: number) => {
  // ... similar to createNutParticles but using BoxGeometry
  const geometry = new THREE.BoxGeometry(0.5, 0.5, 0.5);
  // ...
};
```

Then use it in `hooks/useThreeScene.ts`:

```tsx
const particles = createCubeParticles(20);
```

## Debugging

### Enable Development Mode Indicators

In `components/ThreeJsHero.tsx`, the WebGL status appears at the bottom-left during development.

### Check Performance

Monitor FPS in the browser console:

```tsx
import { usePerformanceMonitor } from '@/hooks/usePerformanceMonitor';

export default function Home() {
  usePerformanceMonitor((metrics) => {
    console.log(`FPS: ${metrics.fps}`);
  });

  return <ThreeJsHero />;
}
```

### Type Checking

```bash
npm run type-check
```

### Linting

```bash
npm run lint
```

Fix issues automatically:

```bash
npm run lint:fix
```

## Testing

### Run Tests

```bash
npm test
```

### Watch Mode

```bash
npm run test:watch
```

## Deploying to Vercel

### 1. Push Code to GitHub

```bash
git add .
git commit -m "Initial Three.js hero implementation"
git push origin main
```

### 2. Connect to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Select your repository
4. Vercel automatically detects Next.js
5. Click "Deploy"

### 3. Custom Domain

In Vercel dashboard:
1. Go to Settings → Domains
2. Add your custom domain
3. Configure DNS records

## Troubleshooting

### Three.js Not Loading

**Error**: `THREE is not defined`

**Solution**: Make sure Three.js is imported at the top of the file:
```tsx
import * as THREE from 'three';
```

### WebGL Not Supported

**Issue**: Hero doesn't render on some devices

**Expected Behavior**: This is correct! The component automatically falls back to a gradient for devices without WebGL support. This is by design for:
- Mobile devices
- Older browsers
- Low-end devices
- Devices with WebGL disabled

### Performance Issues

**Low FPS detected**: Reduce particle count:
```tsx
const particles = createNutParticles(10); // Reduce from 20
```

### Styles Not Applying

**Make sure Tailwind CSS is working**:

1. Check `app/globals.css` includes Tailwind directives
2. Verify `tailwind.config.ts` points to correct files
3. Check PostCSS configuration in `postcss.config.js`

## Next Steps

- Read the [Advanced Usage Guide](./ADVANCED_USAGE.md) for more features
- Check the [Performance Guide](./PERFORMANCE.md) for optimization tips
- Explore the [Main README](../README.md) for complete documentation
- Customize colors, particles, and lighting to match your brand
- Add content sections that trigger on scroll

## Support Resources

- [Three.js Documentation](https://threejs.org/docs/)
- [Next.js Documentation](https://nextjs.org/docs)
- [React Hooks Guide](https://react.dev/reference/react)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)

## Best Practices

1. **Always clean up resources** in useEffect returns
2. **Use TypeScript** for type safety
3. **Monitor performance** during development
4. **Test on multiple devices** and browsers
5. **Use dynamic imports** for better code splitting
6. **Optimize images** and textures
7. **Keep animations smooth** (target 60 FPS)

Happy coding! 🚀
