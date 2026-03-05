import React, { createContext, useState, useEffect } from 'react';
import axios from '../api/axios';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const checkUser = async () => {
      try {
        const response = await axios.get('/me');
        setUser(response.data.user);
      } catch (error) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    checkUser();
  }, []);

  const login = async (credentials) => {
    try {
      const response = await axios.post('/login', credentials);
      setUser(response.data.user);
    } catch (error) {
      console.error('Login failed', error);
      const message = error.response?.data?.message || 'Login failed. Please check your connection.';
      throw { message };
    }
  };

  const signup = async (userInfo) => {
    try {
      const response = await axios.post('/signup', userInfo);
      setUser(response.data.user);
    } catch (error) {
      console.error('Signup failed', error);
      throw error.response.data;
    }
  };

  const logout = async () => {
    try {
      await axios.get('/logout');
      setUser(null);
      navigate('/');
    } catch (error) {
      console.error('Logout failed', error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export { AuthContext };
export default AuthContext;

