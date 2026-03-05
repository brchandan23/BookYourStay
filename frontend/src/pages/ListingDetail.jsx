import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { FaHeart, FaShare, FaMapMarkerAlt, FaStar, FaEdit, FaTrash, FaUsers, FaBed, FaBath } from 'react-icons/fa';
import axios from '../api/axios';
import { AuthContext } from '../providers/AuthContext';
import ReviewList from '../components/ReviewList';
import ReviewForm from '../components/ReviewForm';
import MapComponent from '../components/MapComponent';
import Button from '../components/atoms/Button';
import { H1, H2, H3, Text } from '../components/atoms/Typography';
import Card from '../components/atoms/Card';

// Sticky Header Component (Airbnb-style)
const StickyHeader = styled(motion.div)`
  position: fixed;
  top: 70px; /* Adjusted to reduce gap */
  left: 0;
  right: 0;
  background: ${({ theme }) => theme.colors.glass};
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  box-shadow: ${({ theme }) => theme.shadows.navbar};
  z-index: ${({ theme }) => theme.zIndex.navbar - 1};
  padding: ${({ theme }) => theme.spacing.sm} 0; /* Reduced padding */
  transition: all ${({ theme }) => theme.motion.hoverTransition};

  @media (min-width: 969px) {
    display: none !important;
  }
`;



const StickyContent = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 ${({ theme }) => theme.spacing.lg};
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.lg};
  
  @media (max-width: 968px) {
    gap: ${({ theme }) => theme.spacing.md};
  }
  
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: ${({ theme }) => theme.spacing.sm};
  }
`;

const StickyTitle = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
  min-width: 0;
  
  h2 {
    font-size: 18px;
    font-weight: ${({ theme }) => theme.typography.weightSemibold};
    color: ${({ theme }) => theme.colors.text};
    margin: 0;
    line-height: 1.3;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  
  p {
    font-size: 13px;
    color: ${({ theme }) => theme.colors.textSecondary};
    margin: 0;
    line-height: 1.2;
    display: flex;
    align-items: center;
    gap: 4px;
  }
`;

const StickyPriceWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};
  
  @media (max-width: 768px) {
    width: 100%;
    justify-content: space-between;
  }
`;

const StickyPrice = styled.div`
  display: flex;
  align-items: baseline;
  gap: 6px;
  white-space: nowrap;
  
  .price {
    font-size: 18px;
    font-weight: ${({ theme }) => theme.typography.weightBold};
    color: ${({ theme }) => theme.colors.text};
    line-height: 1;
  }
  
  .period {
    font-size: 13px;
    color: ${({ theme }) => theme.colors.textSecondary};
    line-height: 1;
  }
`;

const StickyBookButton = styled(Button)`
  background: ${({ theme }) => theme.gradients.primary};
  padding: 10px 24px;
  font-weight: ${({ theme }) => theme.typography.weightSemibold};
  font-size: 14px;
  white-space: nowrap;
  
  @media (max-width: 768px) {
    width: 100%;
  }
`;

const PageContainer = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: ${({ theme }) => theme.spacing.lg};
`;

const HeroSection = styled(motion.div)`
  position: relative;
  margin-bottom: ${({ theme }) => theme.spacing.xl};
  border-radius: ${({ theme }) => theme.borderRadius.xl};
  overflow: hidden;
  height: 500px;
  
  @media (max-width: 768px) {
    height: 300px;
  }
`;

const HeroImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const FloatingActions = styled.div`
  position: absolute;
  top: 20px;
  right: 20px;
  display: flex;
  gap: ${({ theme }) => theme.spacing.sm};
  z-index: 10;
`;

const ActionButton = styled(motion.button)`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: none;
  background: ${({ theme }) => theme.colors.glass};
  backdrop-filter: blur(10px);
  color: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;

  &:hover {
    transform: scale(1.1);
    background: rgba(255, 255, 255, 0.3);
  }
`;

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: ${({ theme }) => theme.spacing.xl};
  
  @media (max-width: 968px) {
    grid-template-columns: 1fr;
  }
`;

const MainContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};
`;

const TitleSection = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: ${({ theme }) => theme.spacing.lg};
  padding-bottom: ${({ theme }) => theme.spacing.md};
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: ${({ theme }) => theme.spacing.md};
  }
`;

const TitleContent = styled.div`
  flex: 1;
  min-width: 0;
`;

const OwnerBadge = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};
  background: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  border: 1px solid ${({ theme }) => theme.colors.border};
  white-space: nowrap;
  
  @media (max-width: 768px) {
    align-self: flex-start;
  }
`;

const InfoCard = styled(Card)`
  padding: ${({ theme }) => theme.spacing.lg};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
`;

const InfoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: ${({ theme }) => theme.spacing.lg};
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

const InfoItem = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  
  svg {
    color: ${({ theme }) => theme.colors.primary};
    font-size: 20px;
  }
`;

const BookingCard = styled(Card)`
  position: sticky;
  top: 100px;
  padding: ${({ theme }) => theme.spacing.xl};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  height: fit-content;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
  
  @media (max-width: 968px) {
    position: relative;
    top: 0;
  }
`;

const PriceTag = styled.div`
  display: flex;
  align-items: baseline;
  gap: 8px;
  
  .price {
    font-size: 32px;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.text};
  }
  
  .period {
    font-size: 16px;
    color: ${({ theme }) => theme.colors.textSecondary};
  }
`;

const BookButton = styled(Button)`
  width: 100%;
  background: ${({ theme }) => theme.gradients.primary};
  border: none;
  padding: 16px;
  font-size: 16px;
  font-weight: 600;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 20px rgba(102, 126, 234, 0.3);
  }
`;

const DisclaimerText = styled(Text)`
  text-align: center;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin: 0;
`;

const MapSection = styled.div`
  margin: ${({ theme }) => theme.spacing.xl} 0;
  border-radius: ${({ theme }) => theme.borderRadius.xl};
  overflow: hidden;
  height: 400px;
`;

const ReviewsSection = styled.div`
  margin-top: ${({ theme }) => theme.spacing.xxl};
`;

const Divider = styled.hr`
  border: none;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  margin: ${({ theme }) => theme.spacing.xl} 0;
`;

const OwnerActions = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.md};
  margin-top: ${({ theme }) => theme.spacing.lg};
`;

const LoadingContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 400px;
`;

const Skeleton = styled(motion.div)`
  background: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  
  &.hero {
    height: 500px;
    margin-bottom: ${({ theme }) => theme.spacing.xl};
  }
`;

const ListingDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [showStickyHeader, setShowStickyHeader] = useState(false);

  // Scroll detection for sticky header
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      // Show sticky header after scrolling 300px
      setShowStickyHeader(scrollPosition > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll to top on mount and when listing ID changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [id]);

  const fetchListing = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`/listings/${id}`);
      setListing(response.data);
      setLikeCount(response.data.likes ? response.data.likes.length : 0);
      if (user && response.data.likes) {
        setIsLiked(response.data.likes.includes(user._id));
      }
    } catch (err) {
      setError('Failed to fetch listing.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchListing();
  }, [id]);

  const handleDeleteListing = async () => {
    if (window.confirm('Are you sure you want to delete this listing?')) {
      try {
        await axios.delete(`/listings/${id}`);
        navigate('/');
      } catch (err) {
        setError('Failed to delete listing.');
        console.error(err);
      }
    }
  };

  const handleReviewDeleted = () => {
    fetchListing();
  };

  const handleLike = async () => {
    if (!user) {
      alert("Please login to like a listing!");
      return;
    }
    try {
      const response = await axios.post(`/listings/${id}/like`);
      setIsLiked(response.data.isLiked);
      setLikeCount(response.data.likesCount);
    } catch (err) {
      console.error("Failed to toggle like", err);
    }
  };

  if (loading) {
    return (
      <PageContainer>
        <Skeleton
          className="hero"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        />
      </PageContainer>
    );
  }

  if (error) {
    return (
      <PageContainer>
        <Text style={{ textAlign: 'center', padding: '60px 0' }}>{error}</Text>
      </PageContainer>
    );
  }

  if (!listing) {
    return (
      <PageContainer>
        <Text style={{ textAlign: 'center', padding: '60px 0' }}>Listing not found.</Text>
      </PageContainer>
    );
  }

  const isOwner = user && listing.owner && user._id === listing.owner._id;

  return (
    <>
      {/* Sticky Header - Shows on Scroll */}
      <AnimatePresence>
        {showStickyHeader && listing && (
          <StickyHeader
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            <StickyContent>
              <StickyTitle>
                <h2>{listing.title}</h2>
                <p>
                  <FaMapMarkerAlt size={12} />
                  {listing.location}
                </p>
              </StickyTitle>
              <StickyPriceWrapper>
                <StickyPrice>
                  <span className="price">₹{listing.price.toLocaleString()}</span>
                  <span className="period">/ night</span>
                </StickyPrice>
                <StickyBookButton>
                  Reserve
                </StickyBookButton>
              </StickyPriceWrapper>
            </StickyContent>
          </StickyHeader>
        )}
      </AnimatePresence>

      <PageContainer>
        <HeroSection
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <HeroImage src={listing.image.url} alt={listing.title} />
          <FloatingActions>
            <ActionButton
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleLike}
            >
              <FaHeart color={isLiked ? '#ff385c' : 'white'} />
            </ActionButton>
            {/* Display Like Count if needed, or just keep it simple */}
            {likeCount > 0 && (
              <div style={{
                position: 'absolute',
                top: '65px',
                right: '30px',
                color: 'white',
                fontWeight: 'bold',
                textShadow: '0 2px 4px rgba(0,0,0,0.5)'
              }}>
                {likeCount} likes
              </div>
            )}
            <ActionButton whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
              <FaShare />
            </ActionButton>
          </FloatingActions>
        </HeroSection>

        <ContentGrid>
          <MainContent>
            <TitleSection>
              <TitleContent>
                <H1 style={{ marginBottom: '8px' }}>{listing.title}</H1>
                <InfoItem>
                  <FaMapMarkerAlt />
                  <Text style={{ marginBottom: 0 }}>
                    {listing.location}, {listing.country}
                  </Text>
                </InfoItem>
              </TitleContent>
              <OwnerBadge>
                <Text style={{ marginBottom: 0, fontSize: '14px' }}>
                  Hosted by <strong>{listing.owner ? listing.owner.username : 'Unknown'}</strong>
                </Text>
              </OwnerBadge>
            </TitleSection>

            <InfoCard
              as={motion.div}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <H3>About this place</H3>
              <Text>{listing.description}</Text>
            </InfoCard>

            {isOwner && (
              <OwnerActions>
                <Button
                  variant="outline"
                  onClick={() => navigate(`/listings/${id}/edit`)}
                >
                  <FaEdit style={{ marginRight: '8px' }} />
                  Edit Listing
                </Button>
                <Button variant="outline" onClick={handleDeleteListing}>
                  <FaTrash style={{ marginRight: '8px' }} />
                  Delete Listing
                </Button>
              </OwnerActions>
            )}

            {listing.geometry && listing.geometry.coordinates && (
              <MapSection>
                <MapComponent
                  coordinates={listing.geometry.coordinates}
                  location={listing.location}
                />
              </MapSection>
            )}

            <Divider />

            <ReviewsSection>
              <H2 style={{ marginBottom: '24px' }}>
                <FaStar style={{ color: '#ffd700', marginRight: '8px' }} />
                Reviews
              </H2>
              <ReviewList
                reviews={listing.reviews}
                listingId={id}
                onReviewDeleted={handleReviewDeleted}
              />
              {user && <ReviewForm listingId={id} onReviewAdded={fetchListing} />}
            </ReviewsSection>
          </MainContent>

          <aside>
            <BookingCard
              as={motion.div}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <PriceTag>
                <span className="price">₹{listing.price.toLocaleString('en-IN')}</span>
                <span className="period">/ night</span>
              </PriceTag>
              <BookButton type="button">Reserve</BookButton>
              <DisclaimerText>
                You won't be charged yet
              </DisclaimerText>
            </BookingCard>
          </aside>
        </ContentGrid>
      </PageContainer>
    </>
  );
};

export default ListingDetail;
