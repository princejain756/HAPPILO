import * as THREE from 'three';

/**
 * Create a simplified nut-like geometry (dodecahedron approximation)
 */
export const createNutGeometry = (): THREE.BufferGeometry => {
  const geometry = new THREE.IcosahedronGeometry(0.5, 3);

  // Add some roughness to make it look more organic
  const positionAttribute = geometry.getAttribute('position');
  const positions = positionAttribute.array as Float32Array;

  for (let i = 0; i < positions.length; i += 3) {
    const x = positions[i];
    const y = positions[i + 1];
    const z = positions[i + 2];

    // Add subtle noise to vertices
    const noise =
      (Math.random() - 0.5) * 0.15 * Math.sqrt(x * x + y * y + z * z);
    positions[i] += noise * x;
    positions[i + 1] += noise * y;
    positions[i + 2] += noise * z;
  }

  positionAttribute.needsUpdate = true;
  geometry.computeVertexNormals();

  return geometry;
};

/**
 * Create a material suitable for nuts
 */
export const createNutMaterial = (): THREE.Material => {
  return new THREE.MeshStandardMaterial({
    color: 0xd4a574,
    metalness: 0.3,
    roughness: 0.6,
    emissive: 0x3d3d3d,
    emissiveIntensity: 0.2,
  });
};

/**
 * Create a group of nut particles
 */
export interface NutParticle {
  mesh: THREE.Mesh;
  velocity: THREE.Vector3;
  angularVelocity: THREE.Vector3;
  initialPosition: THREE.Vector3;
  initialRotation: THREE.Euler;
  life: number;
  maxLife: number;
}

export const createNutParticles = (count: number): NutParticle[] => {
  const geometry = createNutGeometry();
  const material = createNutMaterial();
  const particles: NutParticle[] = [];

  for (let i = 0; i < count; i++) {
    const mesh = new THREE.Mesh(geometry.clone(), material.clone());

    // Random position in a sphere
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.random() * Math.PI;
    const radius = 3 + Math.random() * 4;

    mesh.position.x = Math.sin(phi) * Math.cos(theta) * radius;
    mesh.position.y = Math.sin(phi) * Math.sin(theta) * radius;
    mesh.position.z = Math.cos(phi) * radius;

    // Random rotation
    mesh.rotation.x = Math.random() * Math.PI * 2;
    mesh.rotation.y = Math.random() * Math.PI * 2;
    mesh.rotation.z = Math.random() * Math.PI * 2;

    // Random velocity (slow, drifting)
    const velocity = new THREE.Vector3(
      (Math.random() - 0.5) * 0.02,
      (Math.random() - 0.5) * 0.02,
      (Math.random() - 0.5) * 0.02
    );

    // Random angular velocity
    const angularVelocity = new THREE.Vector3(
      (Math.random() - 0.5) * 0.01,
      (Math.random() - 0.5) * 0.01,
      (Math.random() - 0.5) * 0.01
    );

    particles.push({
      mesh,
      velocity,
      angularVelocity,
      initialPosition: mesh.position.clone(),
      initialRotation: mesh.rotation.clone() as THREE.Euler,
      life: 1,
      maxLife: Math.random() * 3 + 5,
    });
  }

  return particles;
};

/**
 * Update nut particles
 */
export const updateNutParticles = (
  particles: NutParticle[],
  deltaTime: number,
  _mouseX?: number,
  _mouseY?: number,
  _scrollY?: number
) => {
  particles.forEach((particle) => {
    // Apply velocity
    particle.mesh.position.add(particle.velocity.clone().multiplyScalar(deltaTime));

    // Apply angular velocity
    particle.mesh.rotation.x += particle.angularVelocity.x * deltaTime;
    particle.mesh.rotation.y += particle.angularVelocity.y * deltaTime;
    particle.mesh.rotation.z += particle.angularVelocity.z * deltaTime;

    // Floating animation - oscillate around initial position
    const time = performance.now() * 0.001;
    const floatStrength = 0.02;
    particle.mesh.position.y +=
      Math.sin(time * 0.5 + particle.initialPosition.length()) *
      floatStrength *
      deltaTime;

    // Boundary wrapping
    const bounds = 8;
    if (Math.abs(particle.mesh.position.x) > bounds)
      particle.velocity.x *= -1;
    if (Math.abs(particle.mesh.position.y) > bounds)
      particle.velocity.y *= -1;
    if (Math.abs(particle.mesh.position.z) > bounds)
      particle.velocity.z *= -1;
  });
};
