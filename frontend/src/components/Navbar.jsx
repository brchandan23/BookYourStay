import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaSun, FaMoon } from 'react-icons/fa';
import { AuthContext } from '../providers/AuthContext';
import { ThemeContext } from '../context/ThemeContext';
import styles from './Navbar.module.css';

const Navbar = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const { user, logout } = useContext(AuthContext);
  const { theme, toggleTheme } = useContext(ThemeContext);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/?search=${searchTerm.trim()}`);
    }
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.navLeft}>
        <Link to="/" className={styles.logo}>Wanderlust</Link>
      </div>

      <div className={styles.navCenter}>
        <form onSubmit={handleSearch} className={styles.searchForm}>
          <input
            type="text"
            placeholder="Search destinations..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={styles.searchInput}
          />
          <button type="submit" className={styles.searchButton}>Search</button>
        </form>
      </div>

      <div className={styles.navRight}>
        <button onClick={toggleTheme} className={styles.themeToggle}>
          {theme === 'light' ? <FaMoon /> : <FaSun />}
        </button>
        <Link to="/listings/new" className={styles.navLink}>Add New Listing</Link>
        {user ? (
          <>
            <Link to="/profile" className={styles.navLink}>{user.username}</Link>
            <button onClick={logout} className={styles.navButton}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className={styles.navLink}>Login</Link>
            <Link to="/signup" className_name={styles.navLink}>Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
