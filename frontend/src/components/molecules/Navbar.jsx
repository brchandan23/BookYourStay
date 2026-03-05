import React, { useState, useContext, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { FaSun, FaMoon, FaSearch, FaUserCircle } from 'react-icons/fa';
import { AuthContext } from '../../providers/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import Button from '../atoms/Button';
import Input from '../atoms/Input';

// The Glassmorphic Header - Layer 2
const NavContainer = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: ${({ theme }) => `${theme.spacing.md} ${theme.spacing.xl}`};
  background: ${({ theme }) => theme.colors.glass};
  backdrop-filter: blur(${({ theme }) => theme.colors.glassBlur});
  -webkit-backdrop-filter: blur(${({ theme }) => theme.colors.glassBlur});
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  position: sticky;
  top: 0;
  z-index: ${({ theme }) => theme.zIndex.navbar};
  transition: box-shadow ${({ theme }) => theme.motion.hoverTransition};
  
  /* Scroll-triggered shadow enhancement */
  box-shadow: ${({ $scrolled, theme }) =>
        $scrolled ? theme.shadows.navbarScrolled : theme.shadows.navbar};
  
  @media (max-width: 768px) {
    padding: ${({ theme }) => `${theme.spacing.sm} ${theme.spacing.md}`};
  }
`;

const Logo = styled(Link)`
  font-family: ${({ theme }) => theme.typography.fontFamilyHeading};
  font-size: 24px;
  font-weight: ${({ theme }) => theme.typography.weightExtraBold};
  color: ${({ theme }) => theme.colors.primary};
  display: flex;
  align-items: center;
  gap: 8px;
  letter-spacing: -0.5px;
  
  &:hover {
    color: ${({ theme }) => theme.colors.primaryHover};
  }
`;

const SearchContainer = styled.form`
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  max-width: 400px;
  position: relative;

  @media (max-width: 768px) {
    display: none;
  }
`;

const NavActions = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};
  
  @media (max-width: 768px) {
    gap: ${({ theme }) => theme.spacing.sm};
  }
`;

const UserMenu = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const IconButton = styled(Button)`
  min-width: 40px;
  width: 40px;
  height: 40px;
  padding: 0;
  
  svg {
    width: 18px;
    height: 18px;
  }
`;

const Navbar = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [scrolled, setScrolled] = useState(false);
    const { user, logout } = useContext(AuthContext);
    const { theme, toggleTheme } = useTheme();
    const navigate = useNavigate();

    // Scroll listener for shadow enhancement
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            navigate(`/?search=${searchTerm.trim()}`);
        }
    };

    return (
        <NavContainer $scrolled={scrolled}>
            <Logo to="/">
                BookYourStay
            </Logo>

            <SearchContainer onSubmit={handleSearch}>
                <Input
                    placeholder="Search destinations..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{ marginBottom: 0 }}
                />
                <Button type="submit" variant="primary" size="sm" style={{ position: 'absolute', right: '4px', top: '4px', bottom: '4px' }}>
                    <FaSearch />
                </Button>
            </SearchContainer>

            <NavActions>
                <IconButton variant="ghost" onClick={toggleTheme} size="sm">
                    {theme === 'light' ? <FaMoon /> : <FaSun />}
                </IconButton>

                <Link to="/listings/new">
                    <Button variant="outline" size="sm">Airbnb your home</Button>
                </Link>

                {user ? (
                    <UserMenu>
                        <Link to="/profile">
                            <Button variant="ghost" size="sm">
                                <FaUserCircle size={20} style={{ marginRight: '4px' }} />
                                {user.username}
                            </Button>
                        </Link>
                        <Button variant="ghost" size="sm" onClick={logout}>
                            Logout
                        </Button>
                    </UserMenu>
                ) : (
                    <>
                        <Link to="/login">
                            <Button variant="ghost" size="sm">Login</Button>
                        </Link>
                        <Link to="/signup">
                            <Button variant="primary" size="sm">Sign Up</Button>
                        </Link>
                    </>
                )}
            </NavActions>
        </NavContainer>
    );
};

export default Navbar;

