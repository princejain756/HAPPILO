import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ThreeJsHero from '@/components/ThreeJsHero';

// Mock Three.js
jest.mock('three', () => ({
  Scene: jest.fn(),
  PerspectiveCamera: jest.fn(),
  WebGLRenderer: jest.fn(),
  Color: jest.fn(),
  Fog: jest.fn(),
  AmbientLight: jest.fn(),
  DirectionalLight: jest.fn(),
  PointLight: jest.fn(),
  TorusGeometry: jest.fn(),
  MeshStandardMaterial: jest.fn(),
  Mesh: jest.fn(),
  IcosahedronGeometry: jest.fn(),
  Vector3: jest.fn(() => ({
    add: jest.fn(),
    clone: jest.fn(),
    multiplyScalar: jest.fn(),
  })),
  Euler: jest.fn(),
  SRGBColorSpace: 'sRGBColorSpace',
}));

describe('ThreeJsHero Component', () => {
  it('renders heading text', () => {
    render(<ThreeJsHero heading="Test Heading" />);
    expect(screen.getByText('Test Heading')).toBeInTheDocument();
  });

  it('renders subheading text', () => {
    render(<ThreeJsHero subheading="Test Subheading" />);
    expect(screen.getByText('Test Subheading')).toBeInTheDocument();
  });

  it('renders CTA button', () => {
    render(<ThreeJsHero ctaText="Click Me" ctaHref="/test" />);
    const button = screen.getByText('Click Me') as HTMLAnchorElement;
    expect(button).toBeInTheDocument();
    expect(button.href).toContain('/test');
  });

  it('renders default props when not provided', () => {
    render(<ThreeJsHero />);
    expect(screen.getByText('Welcome to Innovation')).toBeInTheDocument();
    expect(
      screen.getByText('Experience the next generation')
    ).toBeInTheDocument();
  });
});
