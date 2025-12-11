# Three.js Hero Landing Page

An immersive landing hero component built with Three.js, React, and Next.js featuring animated nut particles, interactive camera movement, and responsive design.

## Features

- **3D Animated Particles**: Dynamic nut-shaped particles floating and rotating in the scene
- **Interactive Camera**: Camera movement tied to cursor position and scroll
- **Responsive Design**: Adapts seamlessly to all viewport sizes
- **Performance Optimized**: 60fps target on desktop devices with dynamic quality adjustments
- **Graceful Degradation**: Beautiful fallback UI for browsers without WebGL support
- **Content Hooks**: Trigger transitions to other page sections based on scroll position
- **Type-Safe**: Built with TypeScript for better developer experience

## Technology Stack

- **React 18** - UI component library
- **Next.js 14** - React framework with SSR
- **Three.js** - 3D graphics library
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Zustand** - State management
- **PostCSS** - CSS processing

## Project Structure

```
/home/engine/project/
├── app/
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Home page with demo
│   └── globals.css          # Global styles
├── components/
│   ├── ThreeJsHero.tsx      # Main hero component
│   └── HeroFallback.tsx     # Fallback UI
├── hooks/
│   ├── useThreeScene.ts     # Scene management hook
│   └── usePerformanceMonitor.ts # Performance tracking
├── lib/
│   ├── sceneSetup.ts        # Three.js scene initialization
│   ├── webglSupport.ts      # Browser capability detection
│   └── nutGeometry.ts       # Nut particle geometry
├── store/
│   └── heroStore.ts         # Zustand state store
└── public/                  # Static assets
```

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Build

```bash
npm run build
npm start
```

## Component Usage

### Basic Usage

```tsx
import ThreeJsHero from '@/components/ThreeJsHero';

export default function Home() {
  return (
    <ThreeJsHero
      heading="Welcome to Innovation"
      subheading="Experience immersive 3D interactions"
      ctaText="Get Started"
      ctaHref="#features"
    />
  );
}
```

### With Content Triggers

```tsx
const [activeSection, setActiveSection] = useState<string | null>(null);

<ThreeJsHero
  heading="Welcome"
  onContentTrigger={(sectionId) => {
    setActiveSection(sectionId);
    // Trigger transitions to other sections
  }}
/>
```

### Props

```typescript
interface ThreeJsHeroProps {
  heading?: string;                           // Main heading
  subheading?: string;                        // Sub heading
  ctaText?: string;                           // Call-to-action button text
  ctaHref?: string;                           // CTA link destination
  onContentTrigger?: (sectionId: string) => void; // Callback for scroll triggers
  fallbackContent?: React.ReactNode;          // Custom fallback content
}
```

## Performance Optimization

The hero component includes several performance optimizations:

1. **Adaptive Quality**: Resolution scales based on device capabilities
2. **Dynamic Particle Count**: Reduces particles on lower-end devices
3. **Efficient Rendering**: Uses requestAnimationFrame for smooth animations
4. **Memory Management**: Proper cleanup of Three.js resources
5. **Device Detection**: Disables WebGL for devices with poor performance

### Performance Monitoring

Use the `usePerformanceMonitor` hook to track FPS:

```tsx
import { usePerformanceMonitor } from '@/hooks/usePerformanceMonitor';

const metrics = usePerformanceMonitor((perf) => {
  console.log(`FPS: ${perf.fps}, Frame Time: ${perf.frameTime}ms`);
  if (perf.isDropping) {
    console.warn('Performance degradation detected');
  }
});
```

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile devices with modern WebGL support

### Unsupported Browsers

For browsers without WebGL support, the component renders a beautiful gradient fallback with animated elements.

## Camera Interaction

The camera responds to:

- **Mouse Movement**: Camera pans with cursor position
- **Scroll**: Camera zoom changes with scroll position
- **Viewport Size**: Camera aspect ratio updates on resize

## Particle System

The nut particles:

- Float smoothly through space with subtle oscillations
- Rotate independently with random angular velocities
- Bounce off invisible boundaries to stay in view
- Have physics-based interactions (simplified)

## Customization

### Modify Particle Count

Edit `createNutParticles` call in `components/ThreeJsHero.tsx`:

```tsx
const particles = createNutParticles(20); // Change 20 to desired count
```

### Change Scene Colors

Edit `lib/sceneSetup.ts`:

```tsx
scene.background = new THREE.Color(0x0a0a0a); // Background color
scene.fog = new THREE.Fog(0x0a0a0a, 10, 50); // Fog color and distance
```

### Adjust Camera Sensitivity

Edit `hooks/useThreeScene.ts` in the `animateScene` function:

```tsx
camera.position.x += (targetX - camera.position.x) * 0.1; // Change 0.1 for sensitivity
```

## Development Guidelines

### Code Style

- Use TypeScript for all new code
- Follow React/Next.js best practices
- Use functional components with hooks
- Keep components focused and composable

### Testing

```bash
npm run type-check  # TypeScript type checking
npm run lint        # ESLint linting
```

### Debugging

Enable development mode to see WebGL status:

```tsx
// In app/page.tsx, development-only indicator shows at bottom-left
```

## Future Enhancements

- [ ] Texture-mapped nut models
- [ ] Sound effects synchronized with animations
- [ ] Multiple scene transitions
- [ ] Custom particle system effects
- [ ] Advanced lighting effects
- [ ] VR/AR support
- [ ] WebGL shader customization

## Performance Targets

- **Desktop**: 60 FPS at 1080p
- **Tablet**: 30-60 FPS at 1440p
- **Mobile**: Graceful fallback (WebGL disabled)

## Troubleshooting

### WebGL Not Loading

1. Check browser console for errors
2. Verify WebGL support: `checkWebGLSupport()`
3. Check device performance tier: `getPerformanceTier()`
4. Try disabling browser extensions

### Low Frame Rate

1. Reduce particle count
2. Lower pixel ratio
3. Disable fog or shadow maps
4. Check for other resource-intensive processes

### Mobile Performance

Hero is disabled on mobile devices by default. To enable (not recommended):

```tsx
// In useThreeScene.ts, modify shouldRender logic
const shouldRender = supported && !isMobile; // Remove isMobile check
```

## License

MIT

## Support

For issues or questions, please create an issue in the repository.
