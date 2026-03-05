import React, { useState } from 'react';
import styled, { css } from 'styled-components';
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

// Container with fading gradients
const FilterWrapper = styled.div`
  position: relative;
  margin-bottom: var(--space-xl);
  
  /* Fading gradients to indicate scrollable content */
  &::before,
  &::after {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    width: 60px;
    z-index: 10;
    pointer-events: none;
  }
  
  &::before {
    left: 0;
    background: linear-gradient(to right, var(--bg-primary), transparent);
  }
  
  &::after {
    right: 0;
    background: linear-gradient(to left, var(--bg-primary), transparent);
  }
`;

const FilterContainer = styled.div`
  display: flex;
  gap: var(--space-md);
  overflow-x: auto;
  padding: var(--space-md) var(--space-sm);
  
  /* Hide scrollbar */
  -ms-overflow-style: none;  /* IE and Edge */
  scrollbar-width: none;  /* Firefox */

  &::-webkit-scrollbar {
    display: none;
  }
  
  /* Scroll snap for smooth scrolling */
  scroll-snap-type: x mandatory;
  scroll-behavior: smooth;
`;

const CategoryButton = styled.button`
  /* Layout */
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-xs);
  min-width: 80px;
  padding: var(--space-md) var(--space-lg);
  
  /* Visual */
  background: var(--bg-secondary);
  border: 2px solid transparent;
  border-radius: var(--radius-md);
  color: var(--text-secondary);
  cursor: pointer;
  
  /* Scroll snap alignment */
  scroll-snap-align: start;
  
  /* Transitions */
  transition: all var(--transition-base) var(--ease-out);

  /* Default hover state */
  &:hover {
    color: var(--text-primary);
    background: var(--bg-tertiary);
    transform: translateY(-2px);
    box-shadow: var(--shadow-sm);
  }
  
  &:active {
    transform: scale(0.98);
  }

  /* Active state - Electric Rose gradient */
  ${({ $active }) =>
    $active &&
    css`
      background: var(--primary-gradient);
      color: #FFFFFF;
      border-color: transparent;
      box-shadow: 0 4px 12px rgba(255, 56, 92, 0.3);
      
      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 6px 16px rgba(255, 56, 92, 0.4);
      }
    `}
`;

const IconWrapper = styled.span`
  font-size: 24px;
  transition: transform var(--transition-base) var(--ease-out);
  
  ${CategoryButton}:hover & {
    transform: scale(1.1);
  }
`;

const CategoryName = styled.span`
  font-family: var(--font-body);
  font-size: var(--text-caption);
  font-weight: var(--weight-semibold);
  white-space: nowrap;
  letter-spacing: 0.5px;
  text-transform: uppercase;
`;

const CategoryFilter = ({ onSelectCategory }) => {
  const [selectedCategory, setSelectedCategory] = useState(null);

  const handleCategoryClick = (category) => {
    const newCategory = selectedCategory === category.name ? null : category.name;
    setSelectedCategory(newCategory);
    onSelectCategory(newCategory);
  };

  return (
    <FilterWrapper>
      <FilterContainer>
        {categories.map((category) => (
          <CategoryButton
            key={category.name}
            $active={selectedCategory === category.name}
            onClick={() => handleCategoryClick(category)}
            aria-label={`Filter by ${category.name}`}
          >
            <IconWrapper>{category.icon}</IconWrapper>
            <CategoryName>{category.name}</CategoryName>
          </CategoryButton>
        ))}
      </FilterContainer>
    </FilterWrapper>
  );
};

export default CategoryFilter;
