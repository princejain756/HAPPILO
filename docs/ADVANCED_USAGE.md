# Advanced Three.js Hero Usage

This guide covers advanced usage patterns and customization options for the Three.js Hero component.

## Custom Scene Configuration

### Creating a Custom Scene Setup

You can modify the scene creation in `lib/sceneSetup.ts`:

```tsx
export const createScene = (options: SceneSetupOptions): SceneSetup => {
  const { scene, camera, renderer } = defaultSetup;

  // Add custom lighting
  const customLight = new THREE.SpotLight(0xff00ff, 1);
  customLight.position.set(10, 10, 10);
  scene.add(customLight);

  // Add custom geometry
  const geometry = new THREE.BoxGeometry(1, 1, 1);
  const mesh = new THREE.Mesh(geometry, material);
  scene.add(mesh);

  return { scene, camera, renderer, dispose };
};
```

## Custom Particle Systems

### Implementing Custom Particles

Replace the nut particles with your own geometry:

```tsx
// lib/customGeometry.ts
export const createCustomParticles = (count: number): NutParticle[] => {
  const particles: NutParticle[] = [];

  for (let i = 0; i < count; i++) {
    // Create custom geometry
    const customGeo = new THREE.BoxGeometry(0.5, 0.5, 0.5);
    const customMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color().setHSL(Math.random(), 1, 0.5),
    });

    const mesh = new THREE.Mesh(customGeo, customMaterial);
    // ... rest of implementation
  }

  return particles;
};
```

Then use it in the component:

```tsx
const particles = createCustomParticles(30);
```

## Advanced Camera Control

### Implementing Orbital Camera

```tsx
const animateScene = () => {
  const animate = () => {
    const time = performance.now() * 0.0001;

    // Orbital motion
    const radius = 8;
    camera.position.x = Math.cos(time + mouseX * 0.01) * radius;
    camera.position.y = Math.sin(time + mouseY * 0.01) * radius;
    camera.position.z = 5;

    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  };

  animate();
};
```

## Post-Processing Effects

### Adding Bloom Effect

```tsx
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';

const setupPostProcessing = (scene, camera, renderer) => {
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));

  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(window.innerWidth, window.innerHeight),
    1.5,
    0.4,
    0.85
  );
  composer.addPass(bloomPass);

  return composer;
};
```

## Performance Optimization

### Reducing Particle Count on Low-End Devices

```tsx
const getParticleCount = () => {
  const tier = getPerformanceTier();

  switch (tier) {
    case 'high':
      return 50;
    case 'medium':
      return 30;
    case 'low':
      return 10;
    default:
      return 20;
  }
};

const particles = createNutParticles(getParticleCount());
```

### Using InstancedMesh for Better Performance

For many identical particles, use InstancedMesh:

```tsx
const geometry = createNutGeometry();
const material = createNutMaterial();
const count = 1000;

const instancedMesh = new THREE.InstancedMesh(geometry, material, count);

for (let i = 0; i < count; i++) {
  const matrix = new THREE.Matrix4();
  // Set position, rotation, scale
  matrix.setPosition(x, y, z);
  instancedMesh.setMatrixAt(i, matrix);
}

scene.add(instancedMesh);
```

## Custom Materials and Shaders

### Using Custom Shader Material

```tsx
const customMaterial = new THREE.ShaderMaterial({
  uniforms: {
    time: { value: 0 },
    color: { value: new THREE.Color(0xff6b00) },
  },
  vertexShader: `
    uniform float time;
    void main() {
      vec3 pos = position;
      pos.y += sin(time + position.x) * 0.1;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    }
  `,
  fragmentShader: `
    uniform vec3 color;
    void main() {
      gl_FragColor = vec4(color, 1.0);
    }
  `,
});
```

## State Management

### Using Zustand for Complex State

The hero store can be extended for more complex interactions:

```tsx
// store/heroStore.ts
interface HeroState {
  mouseX: number;
  mouseY: number;
  scrollY: number;
  isSupported: boolean;
  isHeroVisible: boolean;
  particleCount: number;
  cameraMode: 'interactive' | 'orbital' | 'static';

  setMousePosition: (x: number, y: number) => void;
  setScrollY: (y: number) => void;
  setSupported: (supported: boolean) => void;
  setHeroVisible: (visible: boolean) => void;
  setParticleCount: (count: number) => void;
  setCameraMode: (mode: string) => void;
}

export const useHeroStore = create<HeroState>((set) => ({
  // ... existing state
  particleCount: 20,
  cameraMode: 'interactive',
  setParticleCount: (count) => set({ particleCount: count }),
  setCameraMode: (mode) => set({ cameraMode: mode as any }),
}));
```

## Content Section Transitions

### Advanced Section Triggering

```tsx
export interface ContentSection {
  id: string;
  triggerPoint: number; // pixels from top
  onEnter?: () => void;
  onExit?: () => void;
}

const sections: ContentSection[] = [
  {
    id: 'features',
    triggerPoint: window.innerHeight * 1.5,
    onEnter: () => console.log('Features section entered'),
    onExit: () => console.log('Features section exited'),
  },
  {
    id: 'testimonials',
    triggerPoint: window.innerHeight * 3,
  },
];

const handleScroll = () => {
  sections.forEach((section) => {
    if (window.scrollY > section.triggerPoint) {
      section.onEnter?.();
    }
  });
};
```

## Accessibility Considerations

### Respecting User Preferences

```tsx
// Respect prefers-reduced-motion
const prefersReducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;

if (prefersReducedMotion) {
  // Use static scene or simplified animations
  useSimplifiedScene();
}
```

### Keyboard Navigation

```tsx
useEffect(() => {
  const handleKeydown = (e: KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowUp':
        window.scrollBy(0, -100);
        break;
      case 'ArrowDown':
        window.scrollBy(0, 100);
        break;
    }
  };

  window.addEventListener('keydown', handleKeydown);
  return () => window.removeEventListener('keydown', handleKeydown);
}, []);
```

## Debugging and Testing

### Performance Profiling

```tsx
const measureScenePerformance = () => {
  const start = performance.now();

  // Render 60 frames
  for (let i = 0; i < 60; i++) {
    renderer.render(scene, camera);
  }

  const end = performance.now();
  const avgFrameTime = (end - start) / 60;
  console.log(`Average frame time: ${avgFrameTime.toFixed(2)}ms`);
};
```

### Scene Inspection

Add a scene inspector for development:

```tsx
import * as THREE from 'three';

const inspectScene = (scene: THREE.Scene) => {
  console.log('Scene objects:', scene.children.length);
  scene.traverse((object) => {
    console.log(object.name, object.type);
  });
};
```

## Real-World Examples

### E-commerce Product Showcase

Use the hero to showcase a 3D product model:

```tsx
// Load and display a 3D model
const loadModel = async () => {
  const loader = new GLTFLoader();
  const gltf = await loader.load('model.glb');
  scene.add(gltf.scene);
};
```

### SaaS Landing Page

Create a more corporate look with subtle animations:

```tsx
// Reduce particle count and use corporate colors
const customColors = {
  primary: 0x0066cc,
  accent: 0xff6b00,
  background: 0xfafafa,
};
```

### Creative Agency Portfolio

Showcase creativity with elaborate particle effects:

```tsx
// Use custom geometries and textures
const createArtisticParticles = () => {
  // Complex geometry generation
  // Custom shaders
  // Advanced lighting
};
```
