import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Three.js Hero - Interactive Landing',
  description:
    'Immersive landing hero with Three.js animated particles and interactive camera movement',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-dark-900">{children}</body>
    </html>
  );
}
