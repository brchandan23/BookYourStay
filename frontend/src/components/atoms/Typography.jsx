import styled from 'styled-components';

export const H1 = styled.h1`
  font-family: ${({ theme }) => theme.typography.fontFamilyHeading};
  font-size: ${({ theme }) => theme.typography.displayH1};
  font-weight: ${({ theme }) => theme.typography.weightExtraBold};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacingTight};
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: ${({ theme }) => theme.spacing.md};
  line-height: ${({ theme }) => theme.typography.lineHeightTight};
`;

export const H2 = styled.h2`
  font-family: ${({ theme }) => theme.typography.fontFamilyHeading};
  font-size: ${({ theme }) => theme.typography.h2};
  font-weight: ${({ theme }) => theme.typography.weightBold};
  letter-spacing: ${({ theme }) => theme.typography.letterSpacingNormal};
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  line-height: ${({ theme }) => theme.typography.lineHeightTight};
`;

export const H3 = styled.h3`
  font-family: ${({ theme }) => theme.typography.fontFamilyHeading};
  font-size: ${({ theme }) => theme.typography.h3};
  font-weight: ${({ theme }) => theme.typography.weightSemibold};
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  line-height: ${({ theme }) => theme.typography.lineHeightTight};
`;

export const Text = styled.p`
  font-family: ${({ theme }) => theme.typography.fontFamilyBody};
  font-size: ${({ theme, size }) =>
    size === 'large' ? theme.typography.bodyLarge : theme.typography.body};
  color: ${({ theme, color }) => color || theme.colors.textSecondary};
  line-height: ${({ theme }) => theme.typography.lineHeightNormal};
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

export const Caption = styled.span`
  font-family: ${({ theme }) => theme.typography.fontFamilyBody};
  font-size: ${({ theme }) => theme.typography.caption};
  font-weight: ${({ theme }) => theme.typography.weightMedium};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

