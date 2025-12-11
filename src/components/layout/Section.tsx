import styled from 'styled-components';

export const Section = styled.section<{ $dark?: boolean }>`
  width: 100%;
  padding: ${({ theme }) => theme.spacing.xl} 0;
  background-color: ${({ theme, $dark }) => ($dark ? theme.colors.black : theme.colors.background)};
  color: ${({ theme, $dark }) => ($dark ? theme.colors.white : theme.colors.text)};
  position: relative;
`;
