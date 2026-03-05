import React, { useState } from 'react';
import styled from 'styled-components';
import { FaGithub, FaTwitter, FaLinkedin, FaChevronDown } from 'react-icons/fa';
import { Caption } from '../atoms/Typography';

const FooterContainer = styled.footer`
  background: ${({ theme }) => theme.colors.surface};
  border-top: 1px solid ${({ theme }) => theme.colors.border};
`;

const FooterMain = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: ${({ theme }) => `${theme.spacing.xxl} ${theme.spacing.xl}`};
  
  @media (max-width: 768px) {
    padding: ${({ theme }) => `${theme.spacing.xl} ${theme.spacing.lg}`};
  }
`;

// 4-Column Grid Structure
const FooterGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: ${({ theme }) => theme.spacing.xxl};
  margin-bottom: ${({ theme }) => theme.spacing.xxl};
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: ${({ theme }) => theme.spacing.md};
  }
`;

const FooterColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
`;

const ColumnTitle = styled.h4`
  font-family: ${({ theme }) => theme.typography.fontFamilyHeading};
  font-size: ${({ theme }) => theme.typography.body};
  font-weight: ${({ theme }) => theme.typography.weightSemibold};
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  
  @media (min-width: 769px) {
    cursor: default;
  }
`;

const MobileToggleIcon = styled(FaChevronDown)`
  display: none;
  transition: transform ${({ theme }) => theme.motion.hoverTransition};
  transform: ${({ $isOpen }) => $isOpen ? 'rotate(180deg)' : 'rotate(0)'};
  
  @media (max-width: 768px) {
    display: block;
  }
`;

const ColumnLinks = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.sm};
  
  @media (max-width: 768px) {
    max-height: ${({ $isOpen }) => $isOpen ? '500px' : '0'};
    overflow: hidden;
    transition: max-height ${({ theme }) => theme.motion.hoverTransition};
  }
`;

const FooterLink = styled.a`
  font-family: ${({ theme }) => theme.typography.fontFamilyBody};
  font-size: ${({ theme }) => theme.typography.body};
  color: ${({ theme }) => theme.colors.textSecondary};
  text-decoration: none;
  transition: color ${({ theme }) => theme.motion.hoverTransition};
  
  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

// Bottom Bar with Separator
const BottomBar = styled.div`
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  padding: ${({ theme }) => `${theme.spacing.lg} ${theme.spacing.xl}`};
  
  @media (max-width: 768px) {
    padding: ${({ theme }) => `${theme.spacing.md} ${theme.spacing.lg}`};
  }
`;

const BottomBarContent = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.md};
  
  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
  }
`;

const BottomBarLeft = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.lg};
  flex-wrap: wrap;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: ${({ theme }) => theme.spacing.sm};
  }
`;

const SocialIcons = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.md};
`;

const SocialLink = styled.a`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 20px;
  transition: color ${({ theme }) => theme.motion.hoverTransition}, 
              transform ${({ theme }) => theme.motion.hoverTransition};
  
  &:hover {
    color: ${({ theme }) => theme.colors.primary};
    transform: ${({ theme }) => theme.motion.hoverLift};
  }
`;

const LanguagePicker = styled.button`
  background: transparent;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  padding: ${({ theme }) => `${theme.spacing.sm} ${theme.spacing.md}`};
  font-family: ${({ theme }) => theme.typography.fontFamilyBody};
  font-size: ${({ theme }) => theme.typography.caption};
  color: ${({ theme }) => theme.colors.text};
  cursor: pointer;
  transition: border-color ${({ theme }) => theme.motion.hoverTransition};
  
  &:hover {
    border-color: ${({ theme }) => theme.colors.text};
  }
`;

const Footer = () => {
  const [openSections, setOpenSections] = useState({
    support: false,
    community: false,
    hosting: false,
    about: false
  });

  const toggleSection = (section) => {
    setOpenSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  return (
    <FooterContainer>
      <FooterMain>
        <FooterGrid>
          <FooterColumn>
            <ColumnTitle onClick={() => toggleSection('support')}>
              Support
              <MobileToggleIcon $isOpen={openSections.support} />
            </ColumnTitle>
            <ColumnLinks $isOpen={openSections.support}>
              <FooterLink href="#">Help Center</FooterLink>
              <FooterLink href="#">Safety Information</FooterLink>
              <FooterLink href="#">Cancellation Options</FooterLink>
              <FooterLink href="#">Our COVID-19 Response</FooterLink>
            </ColumnLinks>
          </FooterColumn>

          <FooterColumn>
            <ColumnTitle onClick={() => toggleSection('community')}>
              Community
              <MobileToggleIcon $isOpen={openSections.community} />
            </ColumnTitle>
            <ColumnLinks $isOpen={openSections.community}>
              <FooterLink href="#">Airbnb.org: Disaster Relief</FooterLink>
              <FooterLink href="#">Support: Afghan Refugees</FooterLink>
              <FooterLink href="#">Combating Discrimination</FooterLink>
            </ColumnLinks>
          </FooterColumn>

          <FooterColumn>
            <ColumnTitle onClick={() => toggleSection('hosting')}>
              Hosting
              <MobileToggleIcon $isOpen={openSections.hosting} />
            </ColumnTitle>
            <ColumnLinks $isOpen={openSections.hosting}>
              <FooterLink href="#">Try Hosting</FooterLink>
              <FooterLink href="#">AirCover: Protection for Hosts</FooterLink>
              <FooterLink href="#">Explore Hosting Resources</FooterLink>
              <FooterLink href="#">Visit Our Community Forum</FooterLink>
            </ColumnLinks>
          </FooterColumn>

          <FooterColumn>
            <ColumnTitle onClick={() => toggleSection('about')}>
              About
              <MobileToggleIcon $isOpen={openSections.about} />
            </ColumnTitle>
            <ColumnLinks $isOpen={openSections.about}>
              <FooterLink href="#">Newsroom</FooterLink>
              <FooterLink href="#">Learn About New Features</FooterLink>
              <FooterLink href="#">Careers</FooterLink>
              <FooterLink href="#">Investors</FooterLink>
            </ColumnLinks>
          </FooterColumn>
        </FooterGrid>
      </FooterMain>

      <BottomBar>
        <BottomBarContent>
          <BottomBarLeft>
            <Caption style={{ marginBottom: 0 }}>
              © 2025 BookYourStay, Inc. All rights reserved.
            </Caption>
            <LanguagePicker>🌐 English (US)</LanguagePicker>
          </BottomBarLeft>

          <SocialIcons>
            <SocialLink href="#" aria-label="GitHub">
              <FaGithub />
            </SocialLink>
            <SocialLink href="#" aria-label="Twitter">
              <FaTwitter />
            </SocialLink>
            <SocialLink href="#" aria-label="LinkedIn">
              <FaLinkedin />
            </SocialLink>
          </SocialIcons>
        </BottomBarContent>
      </BottomBar>
    </FooterContainer>
  );
};

export default Footer;

