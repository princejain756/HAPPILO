import { useEffect, useRef, useCallback } from 'react';
import * as THREE from 'three';
import { createScene, handleSceneResize } from '@/lib/sceneSetup';
import {
  createNutParticles,
  updateNutParticles,
  NutParticle,
} from '@/lib/nutGeometry';
import { useHeroStore } from '@/store/heroStore';

interface UseThreeSceneOptions {
  container: HTMLElement | null;
  enabled: boolean;
}

export const useThreeScene = ({ container, enabled }: UseThreeSceneOptions) => {
  const sceneRef = useRef<{
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    renderer: THREE.WebGLRenderer;
    particles: NutParticle[];
    cameraTarget: THREE.Vector3;
    animationFrameId: number | null;
  } | null>(null);

  const mouseX = useHeroStore((s) => s.mouseX);
  const mouseY = useHeroStore((s) => s.mouseY);
  const scrollY = useHeroStore((s) => s.scrollY);

  const animateScene = useCallback(() => {
    if (!sceneRef.current) return;

    const { scene, camera, renderer, particles, cameraTarget } =
      sceneRef.current;

    const animate = () => {
      const frameId = requestAnimationFrame(animate);
      sceneRef.current!.animationFrameId = frameId;

      const deltaTime = 0.016; // ~60fps

      // Update particles
      updateNutParticles(particles, deltaTime, mouseX, mouseY, scrollY);

      // Interactive camera movement based on mouse
      const targetX = (mouseX / window.innerWidth - 0.5) * 0.5;
      const targetY = (mouseY / window.innerHeight - 0.5) * 0.5;
      const targetZ = 5 + scrollY * 0.001;

      camera.position.x += (targetX - camera.position.x) * 0.1;
      camera.position.y += (targetY - camera.position.y) * 0.1;
      camera.position.z += (targetZ - camera.position.z) * 0.05;

      // Look towards center with slight offset
      cameraTarget.x = targetX * 0.3;
      cameraTarget.y = -targetY * 0.3;
      cameraTarget.z = 0;
      camera.lookAt(cameraTarget);

      renderer.render(scene, camera);
    };

    animate();
  }, [mouseX, mouseY, scrollY]);

  const initScene = useCallback(() => {
    if (!container || !enabled) return;

    const width = container.clientWidth;
    const height = container.clientHeight;
    const pixelRatio = window.devicePixelRatio || 1;

    try {
      const { scene, camera, renderer } = createScene({
        container,
        width,
        height,
        pixelRatio,
      });

      // Create particles
      const particles = createNutParticles(20);
      particles.forEach((p) => scene.add(p.mesh));

      // Add some static elements
      const geometry = new THREE.TorusGeometry(2, 0.5, 16, 100);
      const material = new THREE.MeshStandardMaterial({
        color: 0xff6b00,
        metalness: 0.5,
        roughness: 0.4,
        emissive: 0xff6b00,
        emissiveIntensity: 0.2,
      });
      const torus = new THREE.Mesh(geometry, material);
      torus.rotation.x = Math.PI * 0.25;
      torus.position.z = -3;
      scene.add(torus);

      sceneRef.current = {
        scene,
        camera,
        renderer,
        particles,
        cameraTarget: new THREE.Vector3(0, 0, 0),
        animationFrameId: null,
      };

      // Start animation loop
      animateScene();
    } catch (error) {
      console.error('Failed to initialize Three.js scene:', error);
      useHeroStore.getState().setSupported(false);
    }
  }, [container, enabled, animateScene]);

  const handleResize = useCallback(() => {
    if (!container || !sceneRef.current) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    handleSceneResize(
      sceneRef.current.camera,
      sceneRef.current.renderer,
      width,
      height
    );
  }, [container]);

  useEffect(() => {
    if (!enabled) return;

    initScene();

    const resizeHandler = handleResize;
    window.addEventListener('resize', resizeHandler);

    return () => {
      window.removeEventListener('resize', resizeHandler);

      if (sceneRef.current) {
        if (sceneRef.current.animationFrameId !== null) {
          cancelAnimationFrame(sceneRef.current.animationFrameId);
        }
        sceneRef.current.renderer.dispose();
        sceneRef.current.particles.forEach((p) => {
          p.mesh.geometry.dispose();
          (p.mesh.material as THREE.Material).dispose();
        });
        sceneRef.current.scene.clear();
      }
    };
  }, [enabled, initScene, handleResize]);
};
