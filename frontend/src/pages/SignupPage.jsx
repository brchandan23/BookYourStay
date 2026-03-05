import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaEye, FaEyeSlash, FaUser, FaEnvelope, FaLock } from 'react-icons/fa';
import { AuthContext } from '../providers/AuthContext';
import { showErrorToast, showSuccessToast } from '../utils/toast';
import Button from '../components/atoms/Button';
import { H1, Text } from '../components/atoms/Typography';

const PageContainer = styled.div`
  min-height: 100vh;
  display: flex;
  background: ${({ theme }) => theme.colors.background};
  
  @media (max-width: 768px) {
    flex-direction: column-reverse;
  }
`;

const LeftPanel = styled(motion.div)`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: ${({ theme }) => theme.spacing.xxl};
  background: ${({ theme }) => theme.colors.background};

  @media (max-width: 768px) {
    padding: ${({ theme }) => theme.spacing.lg};
  }
`;

const RightPanel = styled(motion.div)`
  flex: 1;
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: ${({ theme }) => theme.spacing.xxl};
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    width: 500px;
    height: 500px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 50%;
    top: -150px;
    right: -150px;
    animation: float 7s ease-in-out infinite;
  }

  &::after {
    content: '';
    position: absolute;
    width: 350px;
    height: 350px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 50%;
    bottom: -100px;
    left: -100px;
    animation: float 9s ease-in-out infinite;
  }

  @keyframes float {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    50% { transform: translateY(30px) rotate(5deg); }
  }

  @media (max-width: 768px) {
    padding: ${({ theme }) => theme.spacing.xl};
    min-height: 300px;
  }
`;

const WelcomeText = styled(motion.div)`
  color: white;
  text-align: center;
  z-index: 1;
`;

const Logo = styled(motion.h1)`
  font-size: 48px;
  font-weight: 800;
  color: white;
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

const WelcomeSubtitle = styled(Text)`
  font-size: 18px;
  color: rgba(255, 255, 255, 0.9);
  max-width: 400px;
  line-height: 1.6;
`;

const FormContainer = styled(motion.div)`
  width: 100%;
  max-width: 450px;
`;

const FormTitle = styled(H1)`
  text-align: center;
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const FormSubtitle = styled(Text)`
  text-align: center;
  margin-bottom: ${({ theme }) => theme.spacing.xl};
`;

const StyledForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
`;

const InputRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => theme.spacing.md};

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

const InputWrapper = styled.div`
  position: relative;
`;

const InputIcon = styled.div`
  position: absolute;
  left: 16px;
  top: 50%;
  transform: translateY(-50%);
  color: ${({ theme }) => theme.colors.textSecondary};
  display: flex;
  align-items: center;
  z-index: 1;
`;

const StyledInput = styled.input`
  width: 100%;
  padding: 14px 14px 14px 48px;
  font-size: 15px;
  border: 2px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  background-color: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  outline: none;
  transition: all 0.3s ease;

  &:focus {
    border-color: #f093fb;
    box-shadow: 0 0 0 4px rgba(240, 147, 251, 0.1);
  }

  &::placeholder {
    color: ${({ theme }) => theme.colors.textSecondary};
  }
`;

const PasswordToggle = styled.button`
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: ${({ theme }) => theme.colors.textSecondary};
  cursor: pointer;
  padding: 8px;
  display: flex;
  align-items: center;
  transition: color 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.text};
  }
`;

const SubmitButton = styled(Button)`
  width: 100%;
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  border: none;
  padding: 16px;
  font-size: 16px;
  font-weight: 600;
  margin-top: ${({ theme }) => theme.spacing.lg};

  &:hover {
    background: linear-gradient(135deg, #e082ea 0%, #e4465b 100%);
    transform: translateY(-2px);
    box-shadow: 0 10px 20px rgba(240, 147, 251, 0.3);
  }
`;

const TermsText = styled.div`
  text-align: center;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-top: ${({ theme }) => theme.spacing.md};
  line-height: 1.5;

  a {
    color: #f093fb;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
`;

const LoginPrompt = styled.div`
  text-align: center;
  margin-top: ${({ theme }) => theme.spacing.lg};
  font-size: 14px;
  color: ${({ theme }) => theme.colors.textSecondary};

  a {
    color: #f093fb;
    font-weight: 600;
    text-decoration: none;
    margin-left: 4px;

    &:hover {
      text-decoration: underline;
    }
  }
`;

const ProgressBar = styled.div`
  display: flex;
  gap: 8px;
  margin-bottom: ${({ theme }) => theme.spacing.xl};
`;

const ProgressDot = styled.div`
  flex: 1;
  height: 4px;
  background: ${({ active, theme }) =>
    active
      ? 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
      : theme.colors.border};
  border-radius: 2px;
  transition: all 0.3s ease;
`;

const SignupPage = () => {
  const [formData, setFormData] = useState({
    fName: '',
    lName: '',
    username: '',
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { signup } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const calculateProgress = () => {
    const fields = Object.values(formData);
    const filledFields = fields.filter((field) => field.length > 0).length;
    return (filledFields / fields.length) * 5;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await signup(formData);
      showSuccessToast('Account created successfully! Welcome aboard.');
      navigate('/profile');
    } catch (err) {
      showErrorToast(err.message || 'Failed to sign up');
    } finally {
      setIsLoading(false);
    }
  };

  const progress = calculateProgress();

  return (
    <PageContainer>
      <LeftPanel
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <FormContainer
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <FormTitle>Create Account</FormTitle>
          <FormSubtitle>Join Wanderlust and start exploring</FormSubtitle>

          <ProgressBar>
            {[...Array(5)].map((_, index) => (
              <ProgressDot key={index} active={index < progress} />
            ))}
          </ProgressBar>

          <StyledForm onSubmit={handleSubmit}>
            <InputRow>
              <InputWrapper>
                <InputIcon>
                  <FaUser size={16} />
                </InputIcon>
                <StyledInput
                  type="text"
                  name="fName"
                  placeholder="First Name"
                  value={formData.fName}
                  onChange={handleChange}
                  required
                />
              </InputWrapper>

              <InputWrapper>
                <InputIcon>
                  <FaUser size={16} />
                </InputIcon>
                <StyledInput
                  type="text"
                  name="lName"
                  placeholder="Last Name"
                  value={formData.lName}
                  onChange={handleChange}
                  required
                />
              </InputWrapper>
            </InputRow>

            <InputWrapper>
              <InputIcon>
                <FaUser size={16} />
              </InputIcon>
              <StyledInput
                type="text"
                name="username"
                placeholder="Username"
                value={formData.username}
                onChange={handleChange}
                required
              />
            </InputWrapper>

            <InputWrapper>
              <InputIcon>
                <FaEnvelope size={16} />
              </InputIcon>
              <StyledInput
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </InputWrapper>

            <InputWrapper>
              <InputIcon>
                <FaLock size={16} />
              </InputIcon>
              <StyledInput
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                required
              />
              <PasswordToggle
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash size={16} /> : <FaEye size={16} />}
              </PasswordToggle>
            </InputWrapper>

            <SubmitButton type="submit" isLoading={isLoading}>
              {isLoading ? 'Creating Account...' : 'Create Account'}
            </SubmitButton>

            <TermsText>
              By signing up, you agree to our{' '}
              <a href="#">Terms of Service</a> and{' '}
              <a href="#">Privacy Policy</a>
            </TermsText>
          </StyledForm>

          <LoginPrompt>
            Already have an account?
            <Link to="/login">Sign in</Link>
          </LoginPrompt>
        </FormContainer>
      </LeftPanel>

      <RightPanel
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <WelcomeText>
          <Logo
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            Join Wanderlust
          </Logo>
          <WelcomeSubtitle
            as={motion.p}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            Create an account to list your property, save your favorite places, and connect with travelers worldwide.
          </WelcomeSubtitle>
        </WelcomeText>
      </RightPanel>
    </PageContainer>
  );
};

export default SignupPage;
