import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import ListingForm from '../components/ListingForm';
import axios from '../api/axios';
import { H1, Text } from '../components/atoms/Typography';

const PageContainer = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  padding: ${({ theme }) => theme.spacing.xxl} ${({ theme }) => theme.spacing.xl};
  min-height: calc(100vh - 200px);
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: ${({ theme }) => theme.spacing.xxl};
`;

const GradientTitle = styled(H1)`
  background: ${({ theme }) => theme.gradients.primary};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: ${({ theme }) => theme.spacing.sm};
`;

const ErrorMessage = styled(motion.div)`
  background: ${({ theme }) => theme.colors.error};
  color: white;
  padding: ${({ theme }) => theme.spacing.md};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  margin-bottom: ${({ theme }) => theme.spacing.lg};
  text-align: center;
`;

const LoadingContainer = styled.div`
  text-align: center;
  padding: ${({ theme }) => theme.spacing.xxl};
`;

const Skeleton = styled(motion.div)`
  background: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  height: 60px;
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

const EditListing = () => {
  const [listing, setListing] = useState(null);
  const [error, setError] = useState(null);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchListing = async () => {
      try {
        const response = await axios.get(`/listings/${id}`);
        setListing(response.data);
      } catch (err) {
        setError('Failed to fetch listing data.');
        console.error(err);
      }
    };
    fetchListing();
  }, [id]);

  const handleSubmit = async (formData) => {
    try {
      const response = await axios.put(`/listings/${id}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      navigate(`/listings/${response.data._id}`);
    } catch (err) {
      setError('Failed to update listing. Please try again.');
      console.error(err);
    }
  };

  if (!listing && !error) {
    return (
      <PageContainer>
        <LoadingContainer>
          <Text>Loading listing data...</Text>
          {[...Array(4)].map((_, i) => (
            <Skeleton
              key={i}
              initial={{ opacity: 0.5 }}
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.1 }}
            />
          ))}
        </LoadingContainer>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <Header>
        <GradientTitle
          as={motion.h1}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Edit Your Listing
        </GradientTitle>
        <Text
          as={motion.p}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Update your property details and images
        </Text>
      </Header>

      {error && (
        <ErrorMessage
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {error}
        </ErrorMessage>
      )}

      {listing && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <ListingForm onSubmit={handleSubmit} initialData={listing} />
        </motion.div>
      )}
    </PageContainer>
  );
};

export default EditListing;
