import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import BookCard from '../../components/BookCard';
import type { Book } from '../../types';

const sampleBook: Book = {
  id: 1,
  title: 'Atomic Habits',
  authorNames: ['James Clear'],
  categoryName: 'Self-Help',
  price: 499,
  coverImageUrl: '',
  averageRating: 4.8,
  reviewCount: 120,
  featured: true,
};

describe('BookCard', () => {
  it('renders title and author', () => {
    render(
      <MemoryRouter>
        <BookCard book={sampleBook} />
      </MemoryRouter>
    );
    expect(screen.getByText('Atomic Habits')).toBeInTheDocument();
    expect(screen.getByText('James Clear')).toBeInTheDocument();
  });

  it('shows the price formatted', () => {
    render(
      <MemoryRouter>
        <BookCard book={sampleBook} />
      </MemoryRouter>
    );
    expect(screen.getByText(/499/)).toBeInTheDocument();
  });

  it('shows Featured badge when featured is true', () => {
    render(
      <MemoryRouter>
        <BookCard book={sampleBook} />
      </MemoryRouter>
    );
    expect(screen.getByText('Featured')).toBeInTheDocument();
  });

  it('renders Add to Cart button when callback provided', () => {
    const mockAdd = vi.fn();
    render(
      <MemoryRouter>
        <BookCard book={sampleBook} onAddToCart={mockAdd} />
      </MemoryRouter>
    );
    expect(screen.getByRole('button', { name: /cart/i })).toBeInTheDocument();
  });
});
