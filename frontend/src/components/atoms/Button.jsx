import React from 'react';
import styled, { css } from 'styled-components';
import { motion } from 'framer-motion';

const variants = {
  primary: css`
    background: var(--primary-gradient);
    color: #FFFFFF;
    border: none;
    box-shadow: var(--shadow-sm);
    
    &:hover:not(:disabled) {
      box-shadow: 0 10px 20px -5px rgba(255, 56, 92, 0.4);
    }
  `,
  secondary: css`
    background-color: var(--bg-secondary);
    color: var(--text-primary);
    border: 1px solid var(--border-subtle);
    
    &:hover:not(:disabled) {
      background-color: var(--bg-tertiary);
      border-color: var(--border-default);
    }
  `,
  outline: css`
    background: transparent;
    color: var(--primary-solid);
    border: 2px solid var(--primary-solid);
    
    &:hover:not(:disabled) {
      background-color: var(--primary-solid);
      color: #FFFFFF;
    }
  `,
  danger: css`
    background-color: var(--error);
    color: #FFFFFF;
    border: none;
    
    &:hover:not(:disabled) {
      box-shadow: 0 10px 20px -5px rgba(239, 68, 68, 0.4);
    }
  `,
  success: css`
    background-color: var(--success);
    color: #FFFFFF;
    border: none;
    
    &:hover:not(:disabled) {
      box-shadow: 0 10px 20px -5px rgba(16, 185, 129, 0.4);
    }
  `,
  ghost: css`
    background: transparent;
    color: var(--text-primary);
    border: none;
    
    &:hover:not(:disabled) {
      background-color: var(--bg-secondary);
    }
  `,
};

const sizes = {
  sm: css`
    height: 36px;
    padding: 0 var(--space-md);
    font-size: var(--text-caption);
  `,
  md: css`
    height: 48px;
    padding: 0 var(--space-lg);
    font-size: var(--text-body);
  `,
  lg: css`
    height: 56px;
    padding: 0 var(--space-xl);
    font-size: var(--text-body-lg);
  `,
};

const StyledButton = styled(motion.button)`
  /* Layout */
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-xs);
  
  /* Typography - Optical Centering */
  font-family: var(--font-body);
  font-weight: var(--weight-semibold);
  line-height: 1;
  text-align: center;
  white-space: nowrap;
  
  /* Visual */
  border-radius: var(--radius-md);
  cursor: pointer;
  user-select: none;
  outline: none;
  
  /* Transitions */
  transition: transform var(--transition-base) var(--ease-out),
              box-shadow var(--transition-base) var(--ease-out),
              background-color var(--transition-base) var(--ease-out),
              opacity var(--transition-base) var(--ease-out);
  
  /* Apply variant and size */
  ${({ $variant }) => variants[$variant] || variants.primary}
  ${({ $size }) => sizes[$size] || sizes.md}
  
  /* Hover State - Signature Lift */
  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: var(--shadow-lg);
  }
  
  /* Active State - Tactile Feedback */
  &:active:not(:disabled) {
    transform: scale(0.98);
  }
  
  /* Disabled State */
  ${({ disabled }) =>
    disabled &&
    css`
      opacity: 0.5;
      cursor: not-allowed;
      pointer-events: none;
    `}

  /* Full Width */
  ${({ $fullWidth }) =>
    $fullWidth &&
    css`
      width: 100%;
    `}
    
  /* Loading State */
  ${({ $isLoading }) =>
    $isLoading &&
    css`
      position: relative;
      color: transparent;
      pointer-events: none;
      
      &::after {
        content: '';
        position: absolute;
        width: 16px;
        height: 16px;
        top: 50%;
        left: 50%;
        margin-left: -8px;
        margin-top: -8px;
        border: 2px solid transparent;
        border-top-color: currentColor;
        border-radius: 50%;
        animation: spin 0.6s linear infinite;
      }
      
      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }
    `}
`;

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading,
  disabled,
  fullWidth,
  onClick,
  type = 'button',
  ...props
}) => {
  return (
    <StyledButton
      $variant={variant}
      $size={size}
      $isLoading={isLoading}
      $fullWidth={fullWidth}
      disabled={disabled || isLoading}
      onClick={onClick}
      type={type}
      whileTap={{ scale: 0.98 }}
      {...props}
    >
      {children}
    </StyledButton>
  );
};

export default Button;
