import styled, { keyframes } from 'styled-components';

// Shimmer animation for skeleton loaders
const shimmer = keyframes`
  0% {
    background-position: -1000px 0;
  }
  100% {
    background-position: 1000px 0;
  }
`;

const SkeletonBase = styled.div`
  background: var(--bg-secondary);
  background-image: linear-gradient(
    90deg,
    var(--bg-secondary) 0px,
    var(--bg-tertiary) 40px,
    var(--bg-secondary) 80px
  );
  background-size: 1000px 100%;
  animation: ${shimmer} 2s infinite linear;
  border-radius: ${({ $radius }) =>
    $radius === 'sm' ? 'var(--radius-sm)' :
      $radius === 'md' ? 'var(--radius-md)' :
        $radius === 'lg' ? 'var(--radius-lg)' :
          $radius === 'xl' ? 'var(--radius-xl)' :
            'var(--radius-md)'
  };
  width: ${({ $width }) => $width || '100%'};
  height: ${({ $height }) => $height || '20px'};
  margin-bottom: ${({ $noMargin }) => $noMargin ? '0' : 'var(--space-sm)'};
`;

export const Skeleton = ({ width, height, radius = 'md', noMargin, ...props }) => {
  return (
    <SkeletonBase
      $width={width}
      $height={height}
      $radius={radius}
      $noMargin={noMargin}
      {...props}
    />
  );
};

// Circular skeleton for avatars
export const SkeletonCircle = styled(SkeletonBase)`
  border-radius: 50%;
  width: ${({ $size }) => $size || '40px'};
  height: ${({ $size }) => $size || '40px'};
`;

// Text skeleton with automatic height based on lines
export const SkeletonText = ({ lines = 3, width = '100%' }) => {
  return (
    <>
      {Array.from({ length: lines }).map((_, index) => (
        <Skeleton
          key={index}
          width={index === lines - 1 ? `${Math.random() * 30 + 60}%` : width}
          height="16px"
        />
      ))}
    </>
  );
};

export default Skeleton;
