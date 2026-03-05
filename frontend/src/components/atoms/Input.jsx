import React from 'react';
import styled, { css, keyframes } from 'styled-components';
import { motion } from 'framer-motion';

// Shake animation for validation errors
const shake = keyframes`
  0%, 100% { transform: translateX(0); }
  10%, 30%, 50%, 70%, 90% { transform: translateX(-4px); }
  20%, 40%, 60%, 80% { transform: translateX(4px); }
`;

const InputWrapper = styled.div`
  position: relative;
  width: 100%;
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const Label = styled(motion.label)`
  position: absolute;
  left: 12px;
  top: 14px;
  font-size: ${({ theme }) => theme.typography.body};
  font-family: ${({ theme }) => theme.typography.fontFamilyBody};
  color: ${({ theme }) => theme.colors.textSecondary};
  pointer-events: none;
  transition: all ${({ theme }) => theme.motion.hoverTransition};
  background-color: ${({ theme }) => theme.colors.surface};
  padding: 0 4px;

  ${({ active }) =>
    active &&
    css`
      top: -10px;
      font-size: ${({ theme }) => theme.typography.caption};
      color: ${({ theme }) => theme.colors.primary};
      font-weight: ${({ theme }) => theme.typography.weightSemibold};
    `}
`;

const StyledInput = styled.input`
  width: 100%;
  padding: 14px 12px;
  height: 48px;
  font-size: ${({ theme }) => theme.typography.body};
  font-family: ${({ theme }) => theme.typography.fontFamilyBody};
  border: 1px solid ${({ theme, error }) => (error ? theme.colors.error : theme.colors.border)};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  background-color: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  outline: none;
  transition: border-color ${({ theme }) => theme.motion.hoverTransition};
  
  /* Shake animation on error */
  ${({ error }) => error && css`
    animation: ${shake} 0.5s ease-in-out;
  `}

  &:focus {
    border-color: ${({ theme }) => theme.colors.primary};
  }

  &:focus + ${Label} {
    top: -10px;
    font-size: ${({ theme }) => theme.typography.caption};
    color: ${({ theme }) => theme.colors.primary};
    font-weight: ${({ theme }) => theme.typography.weightSemibold};
  }
`;

const ErrorMessage = styled(motion.span)`
  display: block;
  font-size: ${({ theme }) => theme.typography.caption};
  font-family: ${({ theme }) => theme.typography.fontFamilyBody};
  color: ${({ theme }) => theme.colors.error};
  margin-top: 4px;
`;

const Input = ({ label, error, value, onChange, type = 'text', ...props }) => {
  const isActive = value && value.length > 0;

  return (
    <InputWrapper>
      <StyledInput
        value={value}
        onChange={onChange}
        type={type}
        error={error}
        {...props}
      />
      {label && <Label active={isActive}>{label}</Label>}
      {error && (
        <ErrorMessage
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {error}
        </ErrorMessage>
      )}
    </InputWrapper>
  );
};

export default Input;

