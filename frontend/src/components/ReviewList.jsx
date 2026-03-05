import React, { useContext } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { FaStar, FaTrash } from 'react-icons/fa';
import { AuthContext } from '../providers/AuthContext';
import axios from '../api/axios';
import { Text, H3 } from './atoms/Typography';
import Card from './atoms/Card';

const ReviewListContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: ${({ theme }) => theme.spacing.lg};
  margin-top: ${({ theme }) => theme.spacing.lg};
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ReviewCard = styled(Card)`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.sm};
  padding: ${({ theme }) => theme.spacing.lg};
  background: ${({ theme }) => theme.colors.surface};
  transition: all ${({ theme }) => theme.motion.hoverTransition};
  
  &:hover {
    transform: ${({ theme }) => theme.motion.hoverLift};
    box-shadow: ${({ theme }) => theme.shadows.hoverLift};
  }
`;

const ReviewHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: ${({ theme }) => theme.spacing.xs};
`;

const AuthorName = styled(H3)`
  font-size: 16px;
  font-weight: ${({ theme }) => theme.typography.weightSemibold};
  color: ${({ theme }) => theme.colors.text};
  margin: 0;
`;

const RatingContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  color: ${({ theme }) => theme.colors.warning};
  font-size: 14px;
`;

const ReviewComment = styled(Text)`
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.6;
  margin: ${({ theme }) => theme.spacing.sm} 0;
  font-size: 14px;
`;

const DeleteButton = styled(motion.button)`
  align-self: flex-end;
  padding: ${({ theme }) => `${theme.spacing.xs} ${theme.spacing.md}`};
  background: transparent;
  border: 1px solid ${({ theme }) => theme.colors.error};
  color: ${({ theme }) => theme.colors.error};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-family: ${({ theme }) => theme.typography.fontFamilyBody};
  font-size: ${({ theme }) => theme.typography.caption};
  font-weight: ${({ theme }) => theme.typography.weightMedium};
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs};
  transition: all ${({ theme }) => theme.motion.hoverTransition};
  
  &:hover {
    background: ${({ theme }) => theme.colors.error};
    color: white;
    transform: scale(1.05);
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: ${({ theme }) => theme.spacing.xxl};
  color: ${({ theme }) => theme.colors.textSecondary};
  font-style: italic;
`;

const ReviewList = ({ reviews, listingId, onReviewDeleted }) => {
  const { user } = useContext(AuthContext);

  const handleDelete = async (reviewId) => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      try {
        await axios.delete(`/listings/${listingId}/reviews/${reviewId}`);
        onReviewDeleted(); // Callback to tell parent to refetch
      } catch (err) {
        console.error('Failed to delete review', err);
        alert('Failed to delete review.');
      }
    }
  };

  if (!reviews || reviews.length === 0) {
    return <EmptyState>No reviews yet. Be the first to share your experience!</EmptyState>;
  }

  return (
    <ReviewListContainer>
      <AnimatePresence>
        {reviews.map((review, index) => (
          <ReviewCard
            as={motion.div}
            key={review._id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
          >
            <ReviewHeader>
              <AuthorName>
                {review.author ? review.author.username : 'Anonymous'}
              </AuthorName>
              <RatingContainer>
                <FaStar />
                <span>{review.rating}.0</span>
              </RatingContainer>
            </ReviewHeader>

            <ReviewComment>{review.comment}</ReviewComment>

            {user && review.author && user._id === review.author._id && (
              <DeleteButton
                onClick={() => handleDelete(review._id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaTrash size={12} />
                Delete
              </DeleteButton>
            )}
          </ReviewCard>
        ))}
      </AnimatePresence>
    </ReviewListContainer>
  );
};

export default ReviewList;
