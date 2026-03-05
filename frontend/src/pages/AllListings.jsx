import React, { useState, useCallback } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import axios from '../api/axios';
import ListingCard from '../components/molecules/ListingCard';
import ListingCardSkeleton from '../components/molecules/ListingCardSkeleton';
import CategoryFilter from '../components/molecules/CategoryFilter';
import { H2, Text } from '../components/atoms/Typography';
import { useInfiniteScroll } from '../hooks/useInfiniteScroll';
import { useIsMobile, useIsTablet } from '../hooks/useMediaQuery';

const PageContainer = styled.div`
  padding-top: ${({ theme }) => theme.spacing.md};
`;

// Responsive Grid - 1/2-3/4-5 columns based on viewport
const Grid = styled(motion.div)`
  display: grid;
  gap: ${({ theme }) => theme.spacing.lg};
  
  /* Mobile: 1 column */
  grid-template-columns: 1fr;
  
  /* Tablet: 2-3 columns */
  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (min-width: 900px) {
    grid-template-columns: repeat(3, 1fr);
  }
  
  /* Desktop: 4-5 columns */
  @media (min-width: 1200px) {
    grid-template-columns: repeat(4, 1fr);
  }
  
  @media (min-width: 1400px) {
    grid-template-columns: repeat(5, 1fr);
  }
`;

const MessageContainer = styled.div`
  text-align: center;
  padding: ${({ theme }) => theme.spacing.xxl};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const LoadingMore = styled.div`
  text-align: center;
  padding: ${({ theme }) => theme.spacing.xl};
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: ${({ theme }) => theme.typography.body};
`;

const AllListings = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [currentCategory, setCurrentCategory] = useState(null);
  const [currentSearch, setCurrentSearch] = useState(null);

  // Fetch function for infinite scroll
  const fetchListings = useCallback(async (page) => {
    const category = searchParams.get('category');
    const search = searchParams.get('search');

    try {
      const response = await axios.get('/listings', {
        params: {
          category,
          search,
          page,
          limit: 20 // Fetch 20 listings per page
        }
      });

      const data = response.data;

      // Handle different API response structures
      const listings = Array.isArray(data) ? data : data.listings || [];
      const total = data.total || listings.length;
      const hasMore = page * 20 < total;

      return {
        data: listings,
        hasMore: hasMore && listings.length > 0
      };
    } catch (err) {
      console.error('Error fetching listings:', err);
      throw new Error('Failed to fetch listings');
    }
  }, [searchParams]);

  // Use infinite scroll hook
  const { data: listings, loading, hasMore, error } = useInfiniteScroll(
    fetchListings,
    0.8 // Trigger at 80% scroll
  );

  const handleSelectCategory = (category) => {
    const newSearchParams = new URLSearchParams(searchParams);
    if (category) {
      newSearchParams.set('category', category);
    } else {
      newSearchParams.delete('category');
    }
    navigate(`/?${newSearchParams.toString()}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Determine number of skeleton cards based on viewport
  const isMobile = useIsMobile();
  const isTablet = useIsTablet();
  const skeletonCount = isMobile ? 4 : isTablet ? 6 : 8;

  const renderContent = () => {
    // Initial loading state
    if (loading && listings.length === 0) {
      return (
        <Grid>
          {[...Array(skeletonCount)].map((_, i) => (
            <ListingCardSkeleton key={`skeleton-${i}`} />
          ))}
        </Grid>
      );
    }

    //Error state
    if (error && listings.length === 0) {
      return (
        <MessageContainer>
          <H2>Oops! Something went wrong</H2>
          <Text>{error}</Text>
        </MessageContainer>
      );
    }

    // Empty state
    if (listings.length === 0) {
      return (
        <MessageContainer>
          <H2>No listings found</H2>
          <Text>Try a different category or search term.</Text>
        </MessageContainer>
      );
    }

    // Listings grid
    return (
      <>
        <Grid
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          {listings.map((listing, index) => (
            <motion.div
              key={listing._id || index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <ListingCard listing={listing} />
            </motion.div>
          ))}
        </Grid>

        {/* Loading more indicator */}
        {loading && (
          <Grid style={{ marginTop: '2rem' }}>
            {[...Array(4)].map((_, i) => (
              <ListingCardSkeleton key={`loading-more-${i}`} />
            ))}
          </Grid>
        )}

        {/* End of results indicator */}
        {!hasMore && listings.length > 0 && (
          <LoadingMore>
            You've reached the end! ✨
          </LoadingMore>
        )}
      </>
    );
  };

  return (
    <PageContainer>
      <CategoryFilter onSelectCategory={handleSelectCategory} />
      {renderContent()}
    </PageContainer>
  );
};

export default AllListings;

