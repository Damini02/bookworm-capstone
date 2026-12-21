import React from 'react';
import { Link } from 'react-router-dom';
import type { Book } from '../types';
import { formatPrice } from '../utils/helpers';
import StarRating from './StarRating';

interface Props {
  book: Book;
  onAddToCart?: (bookId: number) => void;
  layout?: 'grid' | 'list';
}

export default function BookCard({ book, onAddToCart, layout = 'list' }: Props) {
  const fallback = `https://placehold.co/120x170/1a1d2e/e94560?text=${encodeURIComponent(book.title.slice(0, 2))}`;
  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + 3);
  const deliveryStr = deliveryDate.toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' });

  if (layout === 'grid') {
    return (
      <div className="bg-[#1a1d2e] border border-[#252840] rounded-xl overflow-hidden hover:border-[#e94560] transition-colors group flex flex-col">
        <Link to={`/books/${book.id}`} className="relative overflow-hidden">
          <img
            src={book.coverImageUrl || fallback}
            alt={book.title}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => { (e.target as HTMLImageElement).src = fallback; }}
          />
          {book.featured && (
            <span className="absolute top-2 left-2 bg-[#e94560] text-white text-[10px] font-bold px-2 py-0.5 rounded">Featured</span>
          )}
        </Link>
        <div className="p-3 flex flex-col flex-1">
          <span className="text-[10px] text-[#8b8fa8] mb-0.5">{book.categoryName}</span>
          <Link to={`/books/${book.id}`} className="font-semibold text-sm text-gray-100 hover:text-[#e94560] line-clamp-2 mb-1 leading-snug">
            {book.title}
          </Link>
          <p className="text-[11px] text-[#8b8fa8] mb-2">{book.authorNames.join(', ')}</p>
          <div className="flex items-center gap-1 mb-2">
            <StarRating rating={book.averageRating} />
            <span className="text-[10px] text-[#8b8fa8]">({book.reviewCount})</span>
          </div>
          <div className="mt-auto flex items-center justify-between">
            <span className="text-base font-bold text-[#e94560]">{formatPrice(book.price)}</span>
            {onAddToCart && (
              <button onClick={() => onAddToCart(book.id)}
                className="text-xs bg-[#252840] hover:bg-[#e94560] text-white py-1.5 px-3 rounded-lg transition-colors">
                + Cart
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // List layout — horizontal card matching wireframe
  return (
    <div className="bg-[#1a1d2e] border border-[#252840] rounded-xl p-4 flex gap-4 hover:border-[#e94560] transition-colors group">
      {/* Cover */}
      <Link to={`/books/${book.id}`} className="flex-shrink-0">
        <img
          src={book.coverImageUrl || fallback}
          alt={book.title}
          className="w-[90px] h-[128px] object-cover rounded-lg group-hover:opacity-90 transition-opacity"
          onError={(e) => { (e.target as HTMLImageElement).src = fallback; }}
        />
      </Link>

      {/* Details */}
      <div className="flex flex-col flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <Link to={`/books/${book.id}`} className="font-semibold text-gray-100 hover:text-[#e94560] line-clamp-1 leading-snug text-sm">
              {book.title}
            </Link>
            <p className="text-xs text-[#8b8fa8] mt-0.5">
              by{' '}
              {book.authorNames.map((a, i) => (
                <span key={i}>
                  <Link to={`/catalogue?search=${encodeURIComponent(a)}`} className="text-[#e94560] hover:underline">{a}</Link>
                  {i < book.authorNames.length - 1 && ', '}
                </span>
              ))}
            </p>
          </div>
          <span className="text-lg font-bold text-[#e94560] flex-shrink-0">{formatPrice(book.price)}</span>
        </div>

        {book.description && (
          <p className="text-xs text-[#8b8fa8] mt-1.5 line-clamp-2 leading-relaxed">{book.description}</p>
        )}

        <div className="flex items-center gap-2 mt-2">
          <div className="flex items-center gap-1">
            <StarRating rating={book.averageRating} size="sm" />
            <span className="text-[10px] text-[#8b8fa8]">({book.reviewCount})</span>
          </div>
          <span className="text-[10px] bg-[#252840] text-[#8b8fa8] px-2 py-0.5 rounded">Paperback</span>
          <Link to={`/catalogue?categoryId=${book.categoryName}`}
            className="text-[10px] bg-[#1e2240] border border-[#333652] text-[#8b8fa8] hover:text-[#e94560] px-2 py-0.5 rounded transition-colors">
            {book.categoryName}
          </Link>
        </div>

        <div className="flex items-center justify-between mt-auto pt-2">
          <span className="text-[10px] text-green-400">📦 Delivery by {deliveryStr}</span>
          {onAddToCart && (
            <button onClick={() => onAddToCart(book.id)}
              className="text-xs bg-[#e94560] hover:bg-[#c73652] text-white py-1.5 px-4 rounded-lg transition-colors font-medium">
              Add to Cart
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
