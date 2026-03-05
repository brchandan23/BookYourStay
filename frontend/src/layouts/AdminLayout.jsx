import React, { useState, useContext } from 'react';
import styled from 'styled-components';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
    FaChartPie,
    FaUsers,
    FaHome,
    FaSignOutAlt,
    FaBars,
    FaBell,
    FaSearch
} from 'react-icons/fa';
import { AuthContext } from '../providers/AuthContext';

const LayoutContainer = styled.div`
  display: flex;
  min-height: 100vh;
  background-color: #f1f5f9;
  font-family: 'Inter', sans-serif;
`;

const Sidebar = styled.aside`
  width: 260px;
  background-color: #ffffff;
  border-right: 1px solid #e2e8f0;
  display: flex;
  flex-direction: column;
  position: fixed;
  height: 100vh;
  transition: transform 0.3s ease;
  z-index: 50;

  @media (max-width: 768px) {
    transform: ${({ $isOpen }) => ($isOpen ? 'translateX(0)' : 'translateX(-100%)')};
  }
`;

const LogoContainer = styled.div`
  height: 64px;
  display: flex;
  align-items: center;
  padding: 0 24px;
  border-bottom: 1px solid #e2e8f0;
  
  h1 {
    font-size: 18px;
    font-weight: 700;
    color: #0f172a;
    margin: 0;
    background: linear-gradient(135deg, #FF385C 0%, #E00B41 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
`;

const NavMenu = styled.nav`
  padding: 24px 16px;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const NavItem = styled(Link)`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-radius: 8px;
  text-decoration: none;
  color: ${({ $active }) => ($active ? '#FF385C' : '#64748b')};
  background-color: ${({ $active }) => ($active ? '#fff1f2' : 'transparent')};
  font-weight: ${({ $active }) => ($active ? '600' : '500')};
  font-size: 14px;
  transition: all 0.2s ease;

  &:hover {
    background-color: ${({ $active }) => ($active ? '#fff1f2' : '#f8fafc')};
    color: ${({ $active }) => ($active ? '#FF385C' : '#0f172a')};
  }
`;

const MainContent = styled.div`
  flex: 1;
  margin-left: 260px;
  display: flex;
  flex-direction: column;

  @media (max-width: 768px) {
    margin-left: 0;
  }
`;

const TopBar = styled.header`
  height: 64px;
  background-color: #ffffff;
  border-bottom: 1px solid #e2e8f0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  position: sticky;
  top: 0;
  z-index: 40;
`;

const MenuButton = styled.button`
  background: none;
  border: none;
  font-size: 20px;
  color: #64748b;
  cursor: pointer;
  display: none;

  @media (max-width: 768px) {
    display: block;
  }
`;

const SearchBar = styled.div`
  display: flex;
  align-items: center;
  background-color: #f1f5f9;
  border-radius: 8px;
  padding: 8px 16px;
  width: 300px;
  
  svg {
    color: #94a3b8;
    margin-right: 8px;
  }

  input {
    border: none;
    background: transparent;
    outline: none;
    width: 100%;
    font-size: 14px;
    color: #0f172a;

    &::placeholder {
      color: #94a3b8;
    }
  }

  @media (max-width: 768px) {
    display: none;
  }
`;

const UserMenu = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const IconButton = styled.button`
  background: none;
  border: none;
  color: #64748b;
  font-size: 18px;
  cursor: pointer;
  position: relative;
  
  &:hover {
    color: #0f172a;
  }

  &::after {
    content: '';
    position: absolute;
    top: -2px;
    right: -2px;
    width: 8px;
    height: 8px;
    background-color: #ef4444;
    border-radius: 50%;
    border: 2px solid #ffffff;
  }
`;

const Avatar = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: linear-gradient(135deg, #FF385C 0%, #E00B41 100%);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 14px;
`;

const ContentArea = styled.main`
  padding: 32px;
  flex: 1;
  overflow-y: auto;
`;

const AdminLayout = ({ children }) => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const location = useLocation();
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const menuItems = [
        { path: '/admin/dashboard', icon: <FaChartPie />, label: 'Dashboard' },
        { path: '/admin/users', icon: <FaUsers />, label: 'Users' },
        { path: '/admin/listings', icon: <FaHome />, label: 'Listings' },
    ];

    return (
        <LayoutContainer>
            <Sidebar $isOpen={sidebarOpen}>
                <LogoContainer>
                    <h1>Admin Panel</h1>
                </LogoContainer>
                <NavMenu>
                    {menuItems.map((item) => (
                        <NavItem
                            key={item.path}
                            to={item.path}
                            $active={location.pathname === item.path}
                            onClick={() => setSidebarOpen(false)}
                        >
                            {item.icon}
                            {item.label}
                        </NavItem>
                    ))}
                    <NavItem as="button" onClick={handleLogout} style={{ marginTop: 'auto', cursor: 'pointer', border: 'none', width: '100%', textAlign: 'left' }}>
                        <FaSignOutAlt />
                        Logout
                    </NavItem>
                </NavMenu>
            </Sidebar>

            <MainContent>
                <TopBar>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <MenuButton onClick={() => setSidebarOpen(!sidebarOpen)}>
                            <FaBars />
                        </MenuButton>
                        <SearchBar>
                            <FaSearch />
                            <input type="text" placeholder="Search..." />
                        </SearchBar>
                    </div>

                    <UserMenu>
                        <IconButton>
                            <FaBell />
                        </IconButton>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ fontSize: '14px', fontWeight: '500', color: '#0f172a' }}>
                                {user?.username || 'Admin'}
                            </span>
                            <Avatar>
                                {user?.username?.charAt(0).toUpperCase() || 'A'}
                            </Avatar>
                        </div>
                    </UserMenu>
                </TopBar>

                <ContentArea>
                    {children}
                </ContentArea>
            </MainContent>
        </LayoutContainer>
    );
};

export default AdminLayout;
