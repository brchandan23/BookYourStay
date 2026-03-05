import React, { useState } from 'react';
import styles from './CategoryFilter.module.css';
import { FaUmbrellaBeach, FaMountain, FaSwimmingPool, FaCity, FaTree, FaCampground, FaSnowflake, FaFortAwesome } from 'react-icons/fa';

const categories = [
  { name: 'Beach', icon: <FaUmbrellaBeach /> },
  { name: 'Mountain', icon: <FaMountain /> },
  { name: 'Pool', icon: <FaSwimmingPool /> },
  { name: 'City', icon: <FaCity /> },
  { name: 'Forest', icon: <FaTree /> },
  { name: 'Camping', icon: <FaCampground /> },
  { name: 'Arctic', icon: <FaSnowflake /> },
  { name: 'Castle', icon: <FaFortAwesome /> },
];

const CategoryFilter = ({ onSelectCategory }) => {
  const [selectedCategory, setSelectedCategory] = useState(null);

  const handleCategoryClick = (category) => {
    setSelectedCategory(category.name);
    onSelectCategory(category.name);
  };

  return (
    <div className={styles.categoryFilter}>
      {categories.map((category) => (
        <button
          key={category.name}
          className={`${styles.categoryButton} ${selectedCategory === category.name ? styles.selected : ''}`}
          onClick={() => handleCategoryClick(category)}
        >
          <span className={styles.icon}>{category.icon}</span>
          <span className={styles.name}>{category.name}</span>
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;