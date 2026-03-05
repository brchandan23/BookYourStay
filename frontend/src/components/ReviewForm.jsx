import React, { useState, useContext } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaStar } from 'react-icons/fa';
import axios from '../api/axios';
import { AuthContext } from '../providers/AuthContext';
import Button from './atoms/Button';
import { Text, H3 } from './atoms/Typography';
import Card from './atoms/Card';

const FormContainer = styled(Card)`
  padding: ${({ theme }) => theme.spacing.xl};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  margin-top: ${({ theme }) => theme.spacing.lg};
`;

const FormTitle = styled(H3)`
  margin-bottom: ${({ theme }) => theme.spacing.lg};
  color: ${({ theme }) => theme.colors.text};
`;

const RatingSelector = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.sm};
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

const StarButton = styled(motion.button)`
  background: transparent;
  border: none;
  font-size: 28px;
  cursor: pointer;
  color: ${({ $selected, theme }) =>
    $selected ? theme.colors.warning : theme.colors.border};
  transition: all ${({ theme }) => theme.motion.hoverTransition};
  
  &:hover {
    transform: scale(1.2);
    color: ${({ theme }) => theme.colors.warning};
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  min-height: 120px;
  padding: ${({ theme }) => theme.spacing.md};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-family: ${({ theme }) => theme.typography.fontFamilyBody};
  font-size: ${({ theme }) => theme.typography.body};
  color: ${({ theme }) => theme.colors.text};
  background: ${({ theme }) => theme.colors.background};
  resize: vertical;
  transition: all ${({ theme }) => theme.motion.hoverTransition};
  
  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 0 0 3px ${({ theme }) => theme.colors.primary}20;
  }
  
  &::placeholder {
    color: ${({ theme }) => theme.colors.textSecondary};
  }
`;

const ErrorMessage = styled(Text)`
  color: ${({ theme }) => theme.colors.error};
  margin-top: ${({ theme }) => theme.spacing.sm};
  font-size: ${({ theme }) => theme.typography.caption};
`;

const SuccessMessage = styled(Text)`
  color: ${({ theme }) => theme.colors.success};
  margin-top: ${({ theme }) => theme.spacing.sm};
  font-size: ${({ theme }) => theme.typography.caption};
`;

const ReviewForm = ({ listingId, onReviewAdded }) => {
  const { user } = useContext(AuthContext);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!user) {
      setError('You must be logged in to submit a review.');
      return;
    }

    if (rating === 0) {
      setError('Please select a rating.');
      return;
    }

    if (!comment.trim()) {
      setError('Please write a comment.');
      return;
    }

    setLoading(true);

    try {
      // Backend expects data in { review: { rating, comment } } format
      await axios.post(`/listings/${listingId}/reviews`, {
        review: {
          rating,
          comment: comment.trim()
        }
      });

      setSuccess('Review submitted successfully!');
      setRating(0);
      setComment('');

      if (onReviewAdded) {
        onReviewAdded();
      }
    } catch (err) {
      console.error('Error submitting review:', err);
      setError(err.response?.data?.message || 'Failed to submit review. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <FormContainer>
        <Text>Please log in to leave a review.</Text>
      </FormContainer>
    );
  }

  return (
    <FormContainer
      as={motion.div}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <FormTitle>Leave a Review</FormTitle>

      <form onSubmit={handleSubmit}>
        <RatingSelector>
          {[1, 2, 3, 4, 5].map((star) => (
            <StarButton
              key={star}
              type="button"
              $selected={star <= rating}
              onClick={() => setRating(star)}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaStar />
            </StarButton>
          ))}
        </RatingSelector>

        <TextArea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Share your experience with this property..."
          maxLength={500}
        />

        {error && <ErrorMessage>{error}</ErrorMessage>}
        {success && <SuccessMessage>{success}</SuccessMessage>}

        <Button
          type="submit"
          disabled={loading}
          style={{ marginTop: '16px', width: '100%' }}
        >
          {loading ? 'Submitting...' : 'Submit Review'}
        </Button>
      </form>
    </FormContainer>
  );
};

export default ReviewForm;
