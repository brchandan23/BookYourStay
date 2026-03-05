import React, { useEffect, useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { FaEdit, FaTrash, FaStar, FaHome, FaComments, FaAward } from 'react-icons/fa';
import axios from '../api/axios';
import { AuthContext } from '../providers/AuthContext';
import { showSuccessToast, showErrorToast } from '../utils/toast';
import Button from '../components/atoms/Button';
import { H1, H2, H3, Text } from '../components/atoms/Typography';
import Card from '../components/atoms/Card';

const PageContainer = styled.div`
  min-height: calc(100vh - 200px);
  `;

const HeroHeader = styled.div`
  background: ${({ theme }) => theme.gradients.primary};
  padding: ${({ theme }) => theme.spacing.xxl} ${({ theme }) => theme.spacing.xl};
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
  position: absolute;
  width: 300px;
  height: 300px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  top: -100px;
  right: -100px;
  }
  `;

const HeroContent = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
  color: white;
  text-align: center;
  `;

const UserAvatar = styled.div`
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: white;
  margin: 0 auto ${({ theme }) => theme.spacing.md};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 48px;
  font-weight: 700;
  color: #667eea;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
  `;

const UserName = styled(H1)`
  color: white;
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  `;

const StatsContainer = styled.div`
  max-width: 1280px;
  margin: -40px auto 0;
  padding: 0 ${({ theme }) => theme.spacing.xl};
  position: relative;
  z-index: 2;
  `;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: ${({ theme }) => theme.spacing.lg};
  margin-bottom: ${({ theme }) => theme.spacing.xxl};
  `;

const StatCard = styled(motion.div)`
  background: ${({ theme }) => theme.colors.surface};
  padding: ${({ theme }) => theme.spacing.xl};
  border-radius: ${({ theme }) => theme.borderRadius.xl};
  box-shadow: ${({ theme }) => theme.shadows.lg};
  border: 1px solid ${({ theme }) => theme.colors.border};
  text-align: center;

  svg {
    font - size: 32px;
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  }

  .stat-value {
    font - size: 36px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  display: block;
  margin-bottom: ${({ theme }) => theme.spacing.xs};
  }

  .stat-label {
    font - size: 14px;
  color: ${({ theme }) => theme.colors.textSecondary};
  }
  `;

const ContentSection = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 ${({ theme }) => theme.spacing.xl} ${({ theme }) => theme.spacing.xxl};
  `;

const TabContainer = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.md};
  margin-bottom: ${({ theme }) => theme.spacing.xl};
  border-bottom: 2px solid ${({ theme }) => theme.colors.border};
  `;

const Tab = styled.button`
  padding: ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.lg};
  background: none;
  border: none;
  color: ${({ active, theme }) => (active ? theme.colors.text : theme.colors.textSecondary)};
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  position: relative;
  transition: color 0.3s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.text};
  }

  ${({ active, theme }) =>
    active &&
    `
    &::after {
      content: '';
      position: absolute;
      bottom: -2px;
      left: 0;
      right: 0;
      height: 2px;
      background: ${theme.gradients.primary};
    }
  `}
  `;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: ${({ theme }) => theme.spacing.lg};
  `;

const ListingCard = styled(Card)`
  padding: 0;
  overflow: hidden;
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-4px);
  }
  `;

const ListingImage = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
  `;

const ListingContent = styled.div`
  padding: ${({ theme }) => theme.spacing.md};
  `;

const ListingActions = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.sm};
  padding: ${({ theme }) => theme.spacing.md};
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  `;

const ReviewCard = styled(Card)`
  padding: ${({ theme }) => theme.spacing.lg};
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
  `;

const ReviewHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  `;

const RatingBadge = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 12px;
  background: ${({ theme }) => theme.gradients.warning};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  color: white;
  font-weight: 600;
  font-size: 14px;
  `;

const EmptyState = styled.div`
  text-align: center;
  padding: ${({ theme }) => theme.spacing.xxl};

  svg {
    font - size: 64px;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: ${({ theme }) => theme.spacing.md};
  opacity: 0.5;
  }
  `;

const LoadingContainer = styled.div`
  text-align: center;
  padding: ${({ theme }) => theme.spacing.xxl};
  `;

const Profile = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [data, setData] = useState({ listings: [], reviews: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('listings');

  const fetchData = async () => {
    try {
      const response = await axios.get('/profile');
      setData(response.data);
    } catch (err) {
      setError('Failed to fetch profile data.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchData();
    } else {
      setLoading(false);
    }
  }, [user]);

  const handleDeleteListing = async (listingId) => {
    if (window.confirm('Are you sure you want to delete this listing?')) {
      try {
        await axios.delete(`/listings/${listingId}`);
        showSuccessToast('Listing deleted successfully!');
        setData((prevData) => ({
          ...prevData,
          listings: prevData.listings.filter((l) => l._id !== listingId),
        }));
      } catch (err) {
        showErrorToast('Failed to delete listing.');
      }
    }
  };

  const handleDeleteReview = async (review) => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      try {
        await axios.delete(`/listings/${review.listing._id}/reviews/${review._id}`);
        showSuccessToast('Review deleted successfully!');
        setData((prevData) => ({
          ...prevData,
          reviews: prevData.reviews.filter((r) => r._id !== review._id),
        }));
      } catch (err) {
        showErrorToast('Failed to delete review.');
      }
    }
  };

  if (loading) {
    return <LoadingContainer><Text>Loading profile...</Text></LoadingContainer>;
  }

  if (error) {
    return <LoadingContainer><Text>{error}</Text></LoadingContainer>;
  }

  if (!user) {
    return <LoadingContainer><Text>Please log in to view your profile.</Text></LoadingContainer>;
  }

  const stats = {
    listings: data.listings?.length || 0,
    reviews: data.reviews?.length || 0,
    rating: data.reviews?.length
      ? (data.reviews.reduce((acc, r) => acc + r.rating, 0) / data.reviews.length).toFixed(1)
      : '0.0',
  };

  return (
    <PageContainer>
      <HeroHeader>
        <HeroContent>
          <UserAvatar>{user.fName?.charAt(0)}{user.lName?.charAt(0)}</UserAvatar>
          <UserName as={motion.h1} initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
            {user.fName} {user.lName}
          </UserName>
          <Text as={motion.p} initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ color: 'rgba(255,255,255,0.9)', marginBottom: 0 }}>
            @{user.username}
          </Text>
        </HeroContent>
      </HeroHeader>

      <StatsContainer>
        <StatsGrid>
          <StatCard
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <FaHome />
            <span className="stat-value">{stats.listings}</span>
            <span className="stat-label">Listings</span>
          </StatCard>
          <StatCard
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <FaComments />
            <span className="stat-value">{stats.reviews}</span>
            <span className="stat-label">Reviews</span>
          </StatCard>
          <StatCard
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <FaAward />
            <span className="stat-value">{stats.rating}</span>
            <span className="stat-label">Avg Rating</span>
          </StatCard>
        </StatsGrid>
      </StatsContainer>

      <ContentSection>
        <TabContainer>
          <Tab active={activeTab === 'listings'} onClick={() => setActiveTab('listings')}>
            My Listings
          </Tab>
          <Tab active={activeTab === 'reviews'} onClick={() => setActiveTab('reviews')}>
            My Reviews
          </Tab>
        </TabContainer>

        <AnimatePresence mode="wait">
          {activeTab === 'listings' && (
            <motion.div
              key="listings"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              {data.listings && data.listings.length > 0 ? (
                <Grid>
                  {data.listings.map((listing) => (
                    <ListingCard key={listing._id} as={motion.div} layout>
                      <ListingImage src={listing.image.url} alt={listing.title} />
                      <ListingContent>
                        <H3 style={{ fontSize: '18px', marginBottom: '8px' }}>{listing.title}</H3>
                        <Text style={{ fontSize: '14px', marginBottom: 0 }}>
                          ₹{listing.price.toLocaleString('en-IN')} / night
                        </Text>
                      </ListingContent>
                      <ListingActions>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => navigate(`/listings/${listing._id}/edit`)}
                          style={{ flex: 1 }}
                        >
                          <FaEdit style={{ marginRight: '4px' }} />
                          Edit
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDeleteListing(listing._id)}
                          style={{ flex: 1 }}
                        >
                          <FaTrash style={{ marginRight: '4px' }} />
                          Delete
                        </Button>
                      </ListingActions>
                    </ListingCard>
                  ))}
                </Grid>
              ) : (
                <EmptyState>
                  <FaHome />
                  <H3>No listings yet</H3>
                  <Text>Start by creating your first listing!</Text>
                  <Button onClick={() => navigate('/listings/new')}>Create Listing</Button>
                </EmptyState>
              )}
            </motion.div>
          )}

          {activeTab === 'reviews' && (
            <motion.div
              key="reviews"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              {data.reviews && data.reviews.length > 0 ? (
                <Grid>
                  {data.reviews.map((review) => (
                    <ReviewCard key={review._id} as={motion.div} layout>
                      <ReviewHeader>
                        <div>
                          <Text style={{ fontSize: '14px', fontWeight: 600, marginBottom: '4px' }}>
                            {review.listing ? review.listing.title : 'Unknown Listing'}
                          </Text>
                          <Text style={{ fontSize: '12px', marginBottom: 0 }}>"{review.comment}"</Text>
                        </div>
                        <RatingBadge>
                          <FaStar size={12} />
                          {review.rating}
                        </RatingBadge>
                      </ReviewHeader>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDeleteReview(review)}
                      >
                        <FaTrash style={{ marginRight: '4px' }} />
                        Delete
                      </Button>
                    </ReviewCard>
                  ))}
                </Grid>
              ) : (
                <EmptyState>
                  <FaComments />
                  <H3>No reviews yet</H3>
                  <Text>Share your experience by leaving a review!</Text>
                </EmptyState>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </ContentSection>
    </PageContainer>
  );
};

export default Profile;
