import React from 'react';
import styled from 'styled-components';
import { Skeleton } from '../atoms/Skeleton';

const SkeletonCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.sm};
`;

const ListingCardSkeleton = () => {
    return (
        <SkeletonCard>
            {/* Image skeleton - 1:1 aspect ratio */}
            <Skeleton height="280px" radius="lg" />

            {/* Title and rating row */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Skeleton width="60%" height="16px" noMargin />
                <Skeleton width="50px" height="16px" noMargin />
            </div>

            {/* Subtitle */}
            <Skeleton width="45%" height="14px" />

            {/* Date */}
            <Skeleton width="40%" height="14px" />

            {/* Price */}
            <Skeleton width="35%" height="16px" />
        </SkeletonCard>
    );
};

export default ListingCardSkeleton;
