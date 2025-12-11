import { ThemeProvider } from 'styled-components';
import { theme } from './styles/theme';
import { GlobalStyles } from './styles/GlobalStyles';
import { Layout } from './components/layout/Layout';
import { Section } from './components/layout/Section';
import { Container } from './components/layout/Container';
import { HeroCanvas } from './components/HeroCanvas';
import styled from 'styled-components';

const HeroTitle = styled.h1`
  font-size: ${({ theme }) => theme.typography.h1.fontSize};
  margin-bottom: ${({ theme }) => theme.spacing.lg};
  color: ${({ theme }) => theme.colors.primary};
`;

const Subtitle = styled.p`
  font-size: ${({ theme }) => theme.typography.h3.fontSize};
  margin-bottom: ${({ theme }) => theme.spacing.xl};
  max-width: 600px;
`;

function App() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <Layout>
        <Section>
          <Container>
            <HeroTitle>Premium Healthy Snacks</HeroTitle>
            <Subtitle>
              Experience the best quality nuts and dry fruits delivered to your doorstep.
            </Subtitle>
            <HeroCanvas />
          </Container>
        </Section>

        <Section $dark>
          <Container>
            <h2>Our Products</h2>
            <p>Explore our wide range of products.</p>
            <div style={{ height: '400px' }}>{/* Placeholder for content */}</div>
          </Container>
        </Section>

        <Section>
          <Container>
            <h2>About Happilo</h2>
            <p>Happilo is a health food brand founded in 2016.</p>
          </Container>
        </Section>
      </Layout>
    </ThemeProvider>
  );
}

export default App;
