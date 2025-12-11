# Performance Guide

This guide provides detailed information about optimizing the Three.js Hero component for maximum performance.

## Performance Metrics

### Target Performance

- **Desktop**: 60 FPS at 1080p
- **Tablet**: 30-60 FPS at 1440p  
- **Mobile**: Graceful fallback (no WebGL rendering)

### Monitoring Performance

Use the performance monitor hook:

```tsx
import { usePerformanceMonitor } from '@/hooks/usePerformanceMonitor';

const MyComponent = () => {
  const metrics = usePerformanceMonitor((perf) => {
    if (perf.fps < 60) {
      console.warn('Performance degradation detected');
    }
  });

  return <div>FPS: {metrics.fps}</div>;
};
```

## Optimization Techniques

### 1. Geometry Optimization

**Issue**: Complex geometries reduce frame rate

**Solutions**:
```tsx
// Use lower polygon count
const geometry = new THREE.IcosahedronGeometry(0.5, 2); // Instead of 4

// Buffer geometry for instanced rendering
const instancedGeometry = new THREE.BufferGeometry();

// Cache geometry and material
const cachedGeometry = geometryCache.get('nut');
```

### 2. Material Optimization

**Issue**: Multiple materials create draw calls

**Solutions**:
```tsx
// Reuse materials
const sharedMaterial = new THREE.MeshStandardMaterial(config);
const mesh1 = new THREE.Mesh(geometry, sharedMaterial);
const mesh2 = new THREE.Mesh(geometry, sharedMaterial);

// Use cheaper materials for distant objects
const farMaterial = new THREE.MeshBasicMaterial({ color: 0xff6b00 });

// Disable expensive features on lower-end devices
if (performanceTier === 'low') {
  material.metalness = 0;
  material.roughness = 1;
}
```

### 3. Rendering Optimization

**Issue**: Too many draw calls per frame

**Solutions**:
```tsx
// Use InstancedMesh for repeated geometry
const instancedMesh = new THREE.InstancedMesh(geometry, material, 1000);
scene.add(instancedMesh);

// Frustum culling (built into Three.js)
renderer.render(scene, camera); // Automatically culls invisible objects

// Level of detail (LOD)
const lod = new THREE.LOD();
lod.addLevel(highPolyMesh, 0);
lod.addLevel(mediumPolyMesh, 100);
lod.addLevel(lowPolyMesh, 300);
scene.add(lod);
```

### 4. Texture Optimization

**Issue**: Large textures consume memory and bandwidth

**Solutions**:
```tsx
// Use compressed textures
const textureLoader = new THREE.TextureLoader();
const compressedTexture = textureLoader.load('texture.ktx');

// Mipmaps for scaled textures
texture.generateMipmaps = true;
texture.minFilter = THREE.LinearMipmapLinearFilter;

// Lazy load textures
const lazyLoadTexture = async () => {
  const texture = await loadTextureAsync('path');
  material.map = texture;
};
```

### 5. Shadow Optimization

**Issue**: Shadow mapping is expensive

**Solutions**:
```tsx
// Reduce shadow map resolution
light.shadow.mapSize.width = 1024;  // Instead of 2048
light.shadow.mapSize.height = 1024;

// Disable shadows on lower-end devices
if (performanceTier !== 'low') {
  directionalLight.castShadow = true;
}

// Shadow frustum optimization
light.shadow.camera.near = 0.5;
light.shadow.camera.far = 500;

// Baked shadows for static objects
// Use pre-rendered shadow textures
```

### 6. Lighting Optimization

**Issue**: Multiple lights multiply calculation cost

**Solutions**:
```tsx
// Limit light count
const maxLights = performanceTier === 'high' ? 8 : 4;

// Use cheaper light types
// PointLight > SpotLight > DirectionalLight in performance cost
const light = new THREE.DirectionalLight(0xffffff, 1);

// Disable shadow casting for unnecessary lights
light.castShadow = false;
light.receiveShadow = false;
```

### 7. Animation Optimization

**Issue**: Inefficient animation loops

**Solutions**:
```tsx
// Use requestAnimationFrame (already implemented)
let animationFrameId;
const animate = () => {
  animationFrameId = requestAnimationFrame(animate);
  // Update scene
  renderer.render(scene, camera);
};

// Batch property updates
particles.forEach((p) => {
  p.position.x += velocity.x;
  p.position.y += velocity.y;
  p.position.z += velocity.z;
});

// Use BufferAttribute.needsUpdate sparingly
positionAttribute.needsUpdate = true; // Only when necessary
```

### 8. Memory Management

**Issue**: Memory leaks from unreleased resources

**Solutions**:
```tsx
// Always dispose of geometries and materials
mesh.geometry.dispose();
mesh.material.dispose();

// Use object pooling for frequently created/destroyed objects
class ObjectPool {
  private available: THREE.Mesh[] = [];
  private inUse: Set<THREE.Mesh> = new Set();

  get(): THREE.Mesh {
    const obj = this.available.pop() || createNewMesh();
    this.inUse.add(obj);
    return obj;
  }

  release(obj: THREE.Mesh) {
    this.inUse.delete(obj);
    this.available.push(obj);
  }
}

// Cancel animation frames properly
useEffect(() => {
  return () => {
    if (animationFrameId) {
      cancelAnimationFrame(animationFrameId);
    }
  };
}, []);
```

## Device Capability Detection

### Performance Tier Classification

```tsx
export const getPerformanceTier = (): 'high' | 'medium' | 'low' => {
  const cores = navigator.hardwareConcurrency || 1;
  const memory = (navigator as any).deviceMemory || 4;

  if (cores >= 4 && memory >= 8) return 'high';
  if (cores >= 2 && memory >= 4) return 'medium';
  return 'low';
};
```

### Configuration by Tier

```tsx
const sceneConfig = {
  high: {
    particleCount: 50,
    shadowResolution: 2048,
    pixelRatio: 2,
    fogDistance: 50,
    lights: 8,
  },
  medium: {
    particleCount: 30,
    shadowResolution: 1024,
    pixelRatio: 1.5,
    fogDistance: 40,
    lights: 4,
  },
  low: {
    particleCount: 10,
    shadowResolution: 512,
    pixelRatio: 1,
    fogDistance: 30,
    lights: 1,
  },
};

const config = sceneConfig[performanceTier];
```

## Rendering Pipeline

### Double Buffering

Three.js handles this automatically, but understanding it helps:
- Frame N is rendered while Frame N-1 is being displayed
- This ensures smooth 60 FPS

### Pixel Ratio Management

```tsx
// Adaptive pixel ratio based on device
const getOptimalPixelRatio = () => {
  const nativeRatio = window.devicePixelRatio;
  const performanceTier = getPerformanceTier();

  switch (performanceTier) {
    case 'high':
      return Math.min(nativeRatio, 2);
    case 'medium':
      return Math.min(nativeRatio, 1.5);
    case 'low':
      return 1;
  }
};

renderer.setPixelRatio(getOptimalPixelRatio());
```

## Profiling Tools

### Chrome DevTools

1. Open DevTools (F12)
2. Go to **Performance** tab
3. Click record button
4. Interact with the scene for ~10 seconds
5. Stop recording and analyze:
   - Frame rendering time (should be <16.67ms for 60 FPS)
   - GPU utilization
   - Memory usage

### WebGL Inspector

For deeper WebGL analysis:
1. Install WebGL Inspector extension
2. Open developer console
3. Inspect draw calls and GPU usage

### Lighthouse

Check overall page performance:
```bash
npm install -g lighthouse
lighthouse https://localhost:3000 --view
```

## Common Performance Issues

### Issue: Low FPS on Desktop

**Diagnosis**:
```tsx
const metrics = usePerformanceMonitor();
console.log(`FPS: ${metrics.fps}, Frame Time: ${metrics.frameTime}ms`);
```

**Solutions**:
1. Reduce particle count
2. Disable shadows
3. Lower geometry complexity
4. Reduce light count
5. Disable fog

### Issue: Mobile Crashes

**Cause**: WebGL disabled by default on mobile (correct behavior)

**If enabling is necessary**:
```tsx
// Extremely limited configuration
const shouldRender = supported && performanceTier === 'high';
```

### Issue: Memory Leaks

**Diagnosis**: Memory grows continuously over time

**Fix**: Ensure cleanup in useEffect:
```tsx
useEffect(() => {
  // Cleanup code
  return () => {
    renderer.dispose();
    geometry.dispose();
    material.dispose();
  };
}, []);
```

## Benchmarking

### Creating Benchmark Scenes

```tsx
const benchmarkScene = {
  simple: {
    particles: 10,
    lights: 2,
    shadows: false,
  },
  complex: {
    particles: 100,
    lights: 8,
    shadows: true,
  },
};

// Measure frame times
const measureFrameTime = async (config) => {
  const times: number[] = [];
  for (let i = 0; i < 300; i++) {
    const start = performance.now();
    renderer.render(scene, camera);
    times.push(performance.now() - start);
  }
  return {
    avg: times.reduce((a, b) => a + b) / times.length,
    min: Math.min(...times),
    max: Math.max(...times),
    p95: times.sort((a, b) => a - b)[Math.floor(times.length * 0.95)],
  };
};
```

## Next.js Specific Optimizations

### Code Splitting

```tsx
// Lazy load Three.js hero
import dynamic from 'next/dynamic';

const ThreeJsHero = dynamic(() => import('@/components/ThreeJsHero'), {
  loading: () => <HeroSkeleton />,
  ssr: false, // Disable server-side rendering
});
```

### Image Optimization

```tsx
// Optimize fallback images
import Image from 'next/image';

<Image
  src="/fallback-hero.jpg"
  alt="Hero background"
  fill
  priority
  quality={75}
/>
```

## Future Performance Improvements

- WebWorker-based particle physics
- WebGL compute shaders
- Progressive texture loading
- Dynamic quality adjustment based on FPS
- GPU memory pooling
- Streaming geometry loading
