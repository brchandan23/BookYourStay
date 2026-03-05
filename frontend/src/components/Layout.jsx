import React from 'react';
import styled from 'styled-components';
import Navbar from './Navbar';
import Footer from './Footer';

// The "Sticky" Layout Engine - CSS Grid ensures footer always at bottom
const LayoutContainer = styled.div`
  display: grid;
  grid-template-rows: auto 1fr auto; /* Header, Content, Footer */
  min-height: 100vh;
  background-color: var(--bg-secondary);
  transition: background-color var(--transition-base) var(--ease-out);
`;

const MainContent = styled.main`
  /* Generous whitespace - never less than 24px */
  padding: var(--space-2xl) var(--space-xl);
  
  /* Max-width constraint for readability */
  max-width: var(--container-max);
  margin: 0 auto;
  width: 100%;
  
  /* Responsive padding */
  @media (max-width: 1024px) {
    padding: var(--space-xl) var(--space-lg);
  }
  
  @media (max-width: 768px) {
    padding: var(--space-lg) var(--space-md);
  }
  
  @media (max-width: 480px) {
    padding: var(--space-lg) var(--space-sm);
  }
`;

const Layout = ({ children }) => {
  return (
    <LayoutContainer>
      <Navbar />
      <MainContent>{children}</MainContent>
      <Footer />
    </LayoutContainer>
  );
};

export default Layout;
