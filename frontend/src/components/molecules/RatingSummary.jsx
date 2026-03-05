import React from 'react';
import styled from 'styled-components';
import { FaStar } from 'react-icons/fa';
import { H3, Text } from '../atoms/Typography';

const SummaryContainer = styled.div`
  margin-bottom: ${({ theme }) => theme.spacing.xxl};
  padding: ${({ theme }) => theme.spacing.xl};
  background: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
`;

const OverallRating = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};
  margin-bottom: ${({ theme }) => theme.spacing.xl};
  
  .rating-number {
    font-size: 48px;
    font-weight: ${({ theme }) => theme.typography.weightExtraBold};
    color: ${({ theme }) => theme.colors.text};
  }
  
  .rating-meta {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
`;

const RatingBar = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  
  .stars {
    display: flex;
    gap: 4px;
    min-width: 100px;
    font-size: ${({ theme }) => theme.typography.caption};
    font-weight: ${({ theme }) => theme.typography.weightSemibold};
    color: ${({ theme }) => theme.colors.textSecondary};
  }
  
  .bar-container {
    flex: 1;
    height: 8px;
    background: ${({ theme }) => theme.colors.backgroundSecondary};
    border-radius: ${({ theme }) => theme.borderRadius.md};
    overflow: hidden;
  }
  
  .bar-fill {
    height: 100%;
    background: ${({ theme }) => theme.colors.primary};
    transition: width 0.5s ease-out;
  }
  
  .count {
    min-width: 60px;
    text-align: right;
    font-size: ${({ theme }) => theme.typography.caption};
    color: ${({ theme }) => theme.colors.textSecondary};
  }
`;

const RatingSummary = ({ reviews = [] }) => {
    if (reviews.length === 0) {
        return (
            <SummaryContainer>
                <H3>No reviews yet</H3>
                <Text>Be the first to review this listing!</Text>
            </SummaryContainer>
        );
    }

    // Calculate rating distribution
    const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    let totalRating = 0;

    reviews.forEach(review => {
        const rating = Math.floor(review.rating);
        if (rating >= 1 && rating <= 5) {
            distribution[rating]++;
            totalRating += review.rating;
        }
    });

    const averageRating = (totalRating / reviews.length).toFixed(2);
    const maxCount = Math.max(...Object.values(distribution));

    return (
        <SummaryContainer>
            <OverallRating>
                <div className="rating-number">{averageRating}</div>
                <div className="rating-meta">
                    <div style={{ display: 'flex', gap: '4px' }}>
                        {[1, 2, 3, 4, 5].map((star) => (
                            <FaStar key={star} color="#FFD700" size={20} />
                        ))}
                    </div>
                    <Text style={{ marginBottom: 0 }}>
                        Based on {reviews.length} {reviews.length === 1 ? 'review' : 'reviews'}
                    </Text>
                </div>
            </OverallRating>

            {/* Rating bars */}
            {[5, 4, 3, 2, 1].map((stars) => (
                <RatingBar key={stars}>
                    <div className="stars">
                        {stars} {stars === 1 ? 'star' : 'stars'}
                    </div>
                    <div className="bar-container">
                        <div
                            className="bar-fill"
                            style={{
                                width: maxCount > 0 ? `${(distribution[stars] / maxCount) * 100}%` : '0%'
                            }}
                        />
                    </div>
                    <div className="count">{distribution[stars]}</div>
                </RatingBar>
            ))}
        </SummaryContainer>
    );
};

export default RatingSummary;
