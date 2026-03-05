import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const GridContainer = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  grid-template-rows: 1fr 1fr;
  gap: ${({ theme }) => theme.spacing.sm};
  height: 500px;
  border-radius: ${({ theme }) => theme.borderRadius.xl};
  overflow: hidden;
  cursor: pointer;
  margin-bottom: ${({ theme }) => theme.spacing.xl};
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    grid-template-rows: 300px;
    height: 300px;
  }
`;

const ImageWrapper = styled(motion.div)`
  position: relative;
  overflow: hidden;
  
  /* Outer rounded corners only */
  ${({ position }) => {
        if (position === 'main') return `
      grid-row: 1 / 3;
      border-radius: 16px 0 0 16px;
      @media (max-width: 768px) {
        border-radius: 16px;
      }
    `;
        if (position === 'top-right') return `border-radius: 0 16px 0 0;`;
        if (position === 'bottom-right') return `border-radius: 0 0 16px 0;`;
        return '';
    }}
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform ${({ theme }) => theme.motion.hoverTransition};
  }
  
  &:hover img {
    transform: scale(1.05);
  }
`;

const ViewAllButton = styled(motion.button)`
  position: absolute;
  bottom: ${({ theme }) => theme.spacing.md};
  right: ${({ theme }) => theme.spacing.md};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  padding: ${({ theme }) => `${theme.spacing.sm} ${theme.spacing.md}`};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-family: ${({ theme }) => theme.typography.fontFamilyBody};
  font-size: ${({ theme }) => theme.typography.caption};
  font-weight: ${({ theme }) => theme.typography.weightSemibold};
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: all ${({ theme }) => theme.motion.hoverTransition};
  
  &:hover {
    transform: ${({ theme }) => theme.motion.hoverLift};
    box-shadow: ${({ theme }) => theme.shadows.md};
  }
`;

// Lightbox Modal
const Lightbox = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.95);
  z-index: ${({ theme }) => theme.zIndex.modal || 1000};
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${({ theme }) => theme.spacing.xl};
`;

const LightboxImage = styled(motion.img)`
  max-width: 90%;
  max-height: 90vh;
  object-fit: contain;
  border-radius: ${({ theme }) => theme.borderRadius.lg};
`;

const LightboxButton = styled(motion.button)`
  position: absolute;
  background: ${({ theme }) => theme.colors.glass};
  backdrop-filter: blur(12px);
  border: none;
  color: white;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background ${({ theme }) => theme.motion.hoverTransition};
  
  &:hover {
    background: ${({ theme }) => theme.colors.glassBorder};
  }
  
  ${({ position }) => {
        if (position === 'close') return 'top: 20px; right: 20px;';
        if (position === 'prev') return 'left: 20px;';
        if (position === 'next') return 'right: 20px;';
        return '';
    }}
`;

const ImageCounter = styled.div`
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  background: ${({ theme }) => theme.colors.glass};
  backdrop-filter: blur(12px);
  padding: ${({ theme }) => `${theme.spacing.sm} ${theme.spacing.md}`};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  color: white;
  font-family: ${({ theme }) => theme.typography.fontFamilyBody};
  font-size: ${({ theme }) => theme.typography.caption};
`;

const MasonryImageGrid = ({ images = [], title }) => {
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);

    // Ensure we have at least 5 images, use first image as fallback
    const displayImages = images.length >= 5
        ? images.slice(0, 5)
        : [...images, ...Array(5 - images.length).fill(images[0] || { url: '/placeholder.jpg' })];

    const handleImageClick = (index) => {
        setCurrentIndex(index);
        setLightboxOpen(true);
    };

    const handlePrevious = () => {
        setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    };

    const handleNext = () => {
        setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Escape') setLightboxOpen(false);
        if (e.key === 'ArrowLeft') handlePrevious();
        if (e.key === 'ArrowRight') handleNext();
    };

    return (
        <>
            <GridContainer>
                drag={false}
                {/* Main large image - left side */}
                <ImageWrapper
                    position="main"
                    onClick={() => handleImageClick(0)}
                    whileHover={{ scale: 0.98 }}
                >
                    <img src={displayImages[0].url} alt={`${title} - 1`} />
                </ImageWrapper>

                {/* Top right image */}
                <ImageWrapper
                    position="top-right"
                    onClick={() => handleImageClick(1)}
                    whileHover={{ scale: 0.98 }}
                >
                    <img src={displayImages[1].url} alt={`${title} - 2`} />
                </ImageWrapper>

                {/* Middle right image */}
                <ImageWrapper
                    onClick={() => handleImageClick(2)}
                    whileHover={{ scale: 0.98 }}
                >
                    <img src={displayImages[2].url} alt={`${title} - 3`} />
                </ImageWrapper>

                {/* Bottom left image */}
                <ImageWrapper
                    onClick={() => handleImageClick(3)}
                    whileHover={{ scale: 0.98 }}
                >
                    <img src={displayImages[3].url} alt={`${title} - 4`} />
                </ImageWrapper>

                {/* Bottom right image */}
                <ImageWrapper
                    position="bottom-right"
                    onClick={() => handleImageClick(4)}
                    whileHover={{ scale: 0.98 }}
                >
                    <img src={displayImages[4].url} alt={`${title} - 5`} />
                    {images.length > 5 && (
                        <ViewAllButton onClick={(e) => { e.stopPropagation(); handleImageClick(0); }}>
                            View all {images.length} photos
                        </ViewAllButton>
                    )}
                </ImageWrapper>
            </GridContainer>

            {/* Lightbox */}
            <AnimatePresence>
                {lightboxOpen && (
                    <Lightbox
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setLightboxOpen(false)}
                        onKeyDown={handleKeyDown}
                        tabIndex={0}
                    >
                        <LightboxButton
                            position="close"
                            onClick={() => setLightboxOpen(false)}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <FaTimes />
                        </LightboxButton>

                        <LightboxButton
                            position="prev"
                            onClick={(e) => { e.stopPropagation(); handlePrevious(); }}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <FaChevronLeft />
                        </LightboxButton>

                        <LightboxImage
                            src={images[currentIndex]?.url}
                            alt={`${title} - ${currentIndex + 1}`}
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                        />

                        <LightboxButton
                            position="next"
                            onClick={(e) => { e.stopPropagation(); handleNext(); }}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <FaChevronRight />
                        </LightboxButton>

                        <ImageCounter>
                            {currentIndex + 1} / {images.length}
                        </ImageCounter>
                    </Lightbox>
                )}
            </AnimatePresence>
        </>
    );
};

export default MasonryImageGrid;
