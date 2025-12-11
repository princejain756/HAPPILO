import * as THREE from 'three';

export interface SceneSetupOptions {
  container: HTMLElement;
  width: number;
  height: number;
  pixelRatio: number;
}

export interface SceneSetup {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer;
  dispose: () => void;
}

/**
 * Create and setup a Three.js scene with camera and renderer
 */
export const createScene = (options: SceneSetupOptions): SceneSetup => {
  const { container, width, height, pixelRatio } = options;

  // Scene
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0a0a0a);
  scene.fog = new THREE.Fog(0x0a0a0a, 10, 50);

  // Camera
  const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
  camera.position.z = 5;

  // Renderer
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: false,
    powerPreference: 'high-performance',
  });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(pixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  container.appendChild(renderer.domElement);

  // Lights
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
  scene.add(ambientLight);

  const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
  directionalLight.position.set(5, 10, 7);
  directionalLight.castShadow = true;
  directionalLight.shadow.mapSize.width = 2048;
  directionalLight.shadow.mapSize.height = 2048;
  scene.add(directionalLight);

  const pointLight = new THREE.PointLight(0xff6b00, 0.6);
  pointLight.position.set(-5, 3, 8);
  scene.add(pointLight);

  const dispose = () => {
    renderer.dispose();
    container.removeChild(renderer.domElement);
  };

  return { scene, camera, renderer, dispose };
};

/**
 * Handle window resize for Three.js scene
 */
export const handleSceneResize = (
  camera: THREE.PerspectiveCamera,
  renderer: THREE.WebGLRenderer,
  width: number,
  height: number
) => {
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height);
};
