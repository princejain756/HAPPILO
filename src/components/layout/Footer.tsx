import styled from 'styled-components';
import { Container } from './Container';

const FooterWrapper = styled.footer`
  background-color: ${({ theme }) => theme.colors.secondary};
  color: ${({ theme }) => theme.colors.white};
  padding: ${({ theme }) => theme.spacing.xl} 0;
`;

const FooterContent = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: ${({ theme }) => theme.spacing.xl};
`;

const Column = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
`;

const FooterLink = styled.a`
  color: ${({ theme }) => theme.colors.white};
  text-decoration: none;
  opacity: 0.8;
  transition: opacity 0.2s;

  &:hover {
    opacity: 1;
  }
`;

export const Footer = () => {
  return (
    <FooterWrapper>
      <Container>
        <FooterContent>
          <Column>
            <h3>HAPPILO</h3>
            <p>Premium healthy snacks for your daily life.</p>
          </Column>
          <Column>
            <h4>Links</h4>
            <FooterLink href='#'>Shop</FooterLink>
            <FooterLink href='#'>About Us</FooterLink>
            <FooterLink href='#'>Contact</FooterLink>
          </Column>
          <Column>
            <h4>Social</h4>
            <FooterLink href='#'>Instagram</FooterLink>
            <FooterLink href='#'>Facebook</FooterLink>
            <FooterLink href='#'>Twitter</FooterLink>
          </Column>
        </FooterContent>
      </Container>
    </FooterWrapper>
  );
};
