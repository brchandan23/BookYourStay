import { createGlobalStyle } from 'styled-components';

export const GlobalStyles = createGlobalStyle`
  /* Fonts loaded via index.html for optimal performance */
  
  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html {
    font-size: 16px;
    scroll-behavior: smooth;
  }

  body {
    font-family: ${({ theme }) => theme.typography.fontFamilyBody};
    background-color: ${({ theme }) => theme.colors.backgroundSecondary};
    color: ${({ theme }) => theme.colors.text};
    transition: background-color ${({ theme }) => theme.motion.themeTransition}, 
                color ${({ theme }) => theme.motion.themeTransition};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    line-height: ${({ theme }) => theme.typography.lineHeightNormal};
    font-size: ${({ theme }) => theme.typography.body};
  }

  /* Typography Hierarchy */
  h1, h2, h3, h4, h5, h6 {
    font-family: ${({ theme }) => theme.typography.fontFamilyHeading};
    line-height: ${({ theme }) => theme.typography.lineHeightTight};
    margin-bottom: ${({ theme }) => theme.spacing.md};
    color: ${({ theme }) => theme.colors.text};
  }

  h1 {
    font-size: ${({ theme }) => theme.typography.displayH1};
    font-weight: ${({ theme }) => theme.typography.weightExtraBold};
    letter-spacing: ${({ theme }) => theme.typography.letterSpacingTight};
  }

  h2 {
    font-size: ${({ theme }) => theme.typography.h2};
    font-weight: ${({ theme }) => theme.typography.weightBold};
    letter-spacing: ${({ theme }) => theme.typography.letterSpacingNormal};
  }

  h3 {
    font-size: ${({ theme }) => theme.typography.h3};
    font-weight: ${({ theme }) => theme.typography.weightSemibold};
  }

  p {
    margin-bottom: ${({ theme }) => theme.spacing.md};
    color: ${({ theme }) => theme.colors.textSecondary};
    line-height: ${({ theme }) => theme.typography.lineHeightNormal};
  }

  a {
    color: ${({ theme }) => theme.colors.primary};
    text-decoration: none;
    transition: color ${({ theme }) => theme.motion.hoverTransition};

    &:hover {
      color: ${({ theme }) => theme.colors.primaryHover};
    }
  }

  button {
    cursor: pointer;
    font-family: inherit;
  }

  /* Premium Custom Scrollbar */
  ::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }

  ::-webkit-scrollbar-track {
    background: ${({ theme }) => theme.colors.backgroundSecondary};
  }

  ::-webkit-scrollbar-thumb {
    background: ${({ theme }) => theme.colors.border};
    border-radius: ${({ theme }) => theme.borderRadius.sm};
    transition: background ${({ theme }) => theme.motion.hoverTransition};
  }

  ::-webkit-scrollbar-thumb:hover {
    background: ${({ theme }) => theme.colors.textSecondary};
  }

  /* Firefox Scrollbar */
  * {
    scrollbar-width: thin;
    scrollbar-color: ${({ theme }) => theme.colors.border} ${({ theme }) => theme.colors.backgroundSecondary};
  }
`;

