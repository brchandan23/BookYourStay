import React from 'react';
import styled, { css } from 'styled-components';
import { motion } from 'framer-motion';

const StyledCard = styled(motion.div)`
  /* Layer 1 - Content Areas */
  background-color: var(--bg-primary);
  border-radius: var(--radius-lg);
  padding: ${({ $padding }) => $padding || 'var(--space-lg)'};
  box-shadow: var(--shadow-md);
  overflow: hidden;
  
  /* Transitions */
  transition: transform var(--transition-base) var(--ease-out),
              box-shadow var(--transition-base) var(--ease-out);
  
  /* Glassmorphism Variant (Layer 2) */
  ${({ $glass }) =>
    $glass &&
    css`
      background: var(--glass-bg);
      backdrop-filter: blur(var(--glass-blur));
      -webkit-backdrop-filter: blur(var(--glass-blur));
      border: 1px solid var(--glass-border);
    `}
  
  /* Hoverable Cards */
  ${({ $hoverable }) =>
    $hoverable &&
    css`
      cursor: pointer;
      
      &:hover {
        transform: translateY(-2px);
        box-shadow: var(--shadow-lg);
      }
      
      &:active {
        transform: scale(0.99);
      }
    `}
    
  /* No Padding Variant */
  ${({ $noPadding }) =>
    $noPadding &&
    css`
      padding: 0;
    `}
    
  /* Border Variant (for rare cases) */
  ${({ $bordered }) =>
    $bordered &&
    css`
      border: 1px solid var(--border-subtle);
    `}
`;

const Card = ({
  children,
  glass = false,
  hoverable = false,
  noPadding = false,
  bordered = false,
  padding,
  className,
  onClick,
  ...props
}) => {
  return (
    <StyledCard
      $glass={glass}
      $hoverable={hoverable}
      $noPadding={noPadding}
      $bordered={bordered}
      $padding={padding}
      className={className}
      onClick={onClick}
      {...props}
    >
      {children}
    </StyledCard>
  );
};

export default Card;
