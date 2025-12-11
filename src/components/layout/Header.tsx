import styled from 'styled-components';
import { Container } from './Container';

const HeaderWrapper = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 80px;
  background-color: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  z-index: 1000;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

const NavContainer = styled(Container)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 100%;
`;

const Logo = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.primary};
`;

const Nav = styled.nav`
  display: flex;
  gap: ${({ theme }) => theme.spacing.lg};
`;

const NavLink = styled.a`
  text-decoration: none;
  color: ${({ theme }) => theme.colors.text};
  font-weight: 500;
  transition: color 0.2s;

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

export const Header = () => {
  return (
    <HeaderWrapper>
      <NavContainer>
        <Logo>HAPPILO</Logo>
        <Nav>
          <NavLink href='#home'>Home</NavLink>
          <NavLink href='#products'>Products</NavLink>
          <NavLink href='#about'>About</NavLink>
          <NavLink href='#contact'>Contact</NavLink>
        </Nav>
      </NavContainer>
    </HeaderWrapper>
  );
};
