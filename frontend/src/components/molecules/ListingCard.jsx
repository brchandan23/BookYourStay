import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaStar, FaHeart } from 'react-icons/fa';

const CardWrapper = styled(Link)`
  display: block;
  text-decoration: none;
  color: inherit;
`;

const StyledCard = styled(motion.div)`
  /* Remove default card styles, build from scratch */
  background: transparent;
  padding: 0;
  border: none;
  box-shadow: none;
  
  /* Hover behavior on the entire card */
  transition: transform var(--transition-base) var(--ease-out);
  
  &:hover {
    transform: translateY(-4px);
  }
`;

const ImageContainer = styled.div`
  position: relative;
  aspect-ratio: 1 / 1;
  border-radius: var(--radius-md);
  overflow: hidden;
  margin-bottom: var(--space-sm);
  box-shadow: var(--shadow-md);
  transition: box-shadow var(--transition-base) var(--ease-out);
  
  ${StyledCard}:hover & {
    box-shadow: var(--shadow-lg);
  }
`;

const CardImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-slow) var(--ease-out);

  ${StyledCard}:hover & {
    transform: scale(1.05);
  }
`;

const HeartButton = styled.button`
  position: absolute;
  top: var(--space-sm);
  right: var(--space-sm);
  
  /* Layout */
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  
  /* Visual */
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(8px);
  border: none;
  border-radius: var(--radius-full);
  
  /* Icon */
  color: rgba(0, 0, 0, 0.6);
  font-size: 16px;
  
  /* Interaction */
  cursor: pointer;
  z-index: 2;
  transition: all var(--transition-fast) var(--ease-out);

  &:hover {
    transform: scale(1.1);
    color: var(--primary-solid);
    background: #FFFFFF;
  }
  
  &:active {
    transform: scale(0.95);
  }
`;

const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

const TitleRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 2px;
`;

const Location = styled.h3`
  font-family: var(--font-body);
  font-size: var(--text-body);
  font-weight: var(--weight-semibold);
  color: var(--text-primary);
  margin: 0;
  
  /* Truncate if too long */
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 70%;
`;

const Rating = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: var(--text-caption);
  font-weight: var(--weight-medium);
  color: var(--text-primary);
  
  svg {
    color: var(--text-primary);
  }
`;

const Title = styled.p`
  font-family: var(--font-body);
  font-size: var(--text-body);
  font-weight: var(--weight-regular);
  color: var(--text-secondary);
  margin: 0;
  
  /* Truncate */
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const DateRange = styled.p`
  font-family: var(--font-body);
  font-size: var(--text-caption);
  font-weight: var(--weight-regular);
  color: var(--text-tertiary);
  margin: 0;
`;

const Price = styled.div`
  margin-top: 4px;
  font-family: var(--font-body);
  font-size: var(--text-body);
  color: var(--text-secondary);
  
  span {
    font-weight: var(--weight-semibold);
    color: var(--text-primary);
  }
`;

const ListingCard = ({ listing }) => {
  const { _id, title, image, price, location, rating } = listing;

  return (
    <CardWrapper to={`/listings/${_id}`}>
      <StyledCard
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <ImageContainer>
          <CardImage
            src={image?.url || image || '/placeholder.jpg'}
            alt={title}
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/400x400?text=No+Image';
            }}
          />
          <HeartButton
            onClick={(e) => {
              e.preventDefault();
              // Handle wishlist logic
            }}
            aria-label="Add to wishlist"
          >
            <FaHeart />
          </HeartButton>
        </ImageContainer>
        <Content>
          <TitleRow>
            <Location>{location}</Location>
            <Rating>
              <FaStar size={12} />
              <span>{rating || 'New'}</span>
            </Rating>
          </TitleRow>
          <Title>{title}</Title>
          <DateRange>Available Now</DateRange>
          <Price>
            <span>${price}</span> night
          </Price>
        </Content>
      </StyledCard>
    </CardWrapper>
  );
};

export default ListingCard;
