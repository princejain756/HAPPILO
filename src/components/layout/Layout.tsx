import React from 'react';
import styled from 'styled-components';
import { Header } from './Header';
import { Footer } from './Footer';
import { SmoothScroll } from '../SmoothScroll';

const Main = styled.main`
  min-height: 100vh;
  padding-top: 80px; /* Header height */
`;

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <>
      <SmoothScroll />
      <Header />
      <Main>{children}</Main>
      <Footer />
    </>
  );
};
