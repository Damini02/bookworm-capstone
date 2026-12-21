import React from 'react';

interface Props {
  rating: number;
  max?: number;
  size?: 'sm' | 'md';
}

export default function StarRating({ rating, max = 5, size = 'sm' }: Props) {
  const sz = size === 'sm' ? 'text-sm' : 'text-lg';
  return (
    <div className={`flex items-center gap-0.5 ${sz}`} aria-label={`${rating} out of ${max} stars`}>
      {Array.from({ length: max }).map((_, i) => {
        const filled = i < Math.floor(rating);
        const half = !filled && i < rating;
        return (
          <span key={i} className={filled ? 'text-gold' : half ? 'text-gold opacity-60' : 'text-gray-600'}>
            ★
          </span>
        );
      })}
    </div>
  );
}
