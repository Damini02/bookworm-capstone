import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getBook, getRelatedBooks, getReviews } from '../api/bookApi';
import type { Book, Review } from '../types';
import { formatPrice, estimatedDelivery } from '../utils/helpers';
import StarRating from '../components/StarRating';
import BookCard from '../components/BookCard';
import { useCart } from '../context/CartContext';

export default function BookDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addItem } = useCart();

  const [book, setBook] = useState<Book | null>(null);
  const [related, setRelated] = useState<Book[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState('');
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    const bookId = Number(id);
    Promise.all([
      getBook(bookId),
      getRelatedBooks(bookId),
      getReviews(bookId),
    ]).then(([bRes, rRes, revRes]) => {
      setBook(bRes.data);
      setRelated(rRes.data);
      setReviews(revRes.data as Review[]);
    }).finally(() => setLoading(false));
  }, [id]);

  const handleAddToCart = async () => {
    if (!book) return;
    await addItem(book.id, qty);
    setToast(`${qty} × "${book.title}" added to cart!`);
    setTimeout(() => setToast(''), 2500);
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center text-gray-400">
        <div className="text-5xl animate-pulse mb-4">📚</div>
        <p>Loading book details…</p>
      </div>
    );
  }

  if (!book) return <div className="text-center py-20 text-gray-400">Book not found.</div>;

  const fallback = 'https://via.placeholder.com/280x380/1a1a2e/e94560?text=📚';

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Book detail card */}
      <div className="card p-8 mb-10 grid md:grid-cols-[280px_1fr] gap-8">
        {/* Cover */}
        <div className="flex-shrink-0">
          <img
            src={book.coverImageUrl || fallback}
            alt={book.title}
            className="w-full max-w-xs rounded-xl shadow-2xl"
            onError={(e) => { (e.target as HTMLImageElement).src = fallback; }}
          />
        </div>

        {/* Info */}
        <div>
          <span className="badge bg-dark-600 text-gray-300 text-xs">{book.categoryName}</span>
          <h1 className="text-3xl font-bold text-white mt-3 mb-1">{book.title}</h1>
          <p className="text-gray-400 text-lg mb-2">by {book.authorNames?.join(', ')}</p>

          <div className="flex items-center gap-2 mb-4">
            <StarRating rating={book.averageRating} size="md" />
            <span className="text-gray-400 text-sm">{book.averageRating.toFixed(1)} ({book.reviewCount} reviews)</span>
          </div>

          <p className="text-gray-300 leading-relaxed mb-6">{book.description}</p>

          {/* Meta */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6 text-sm">
            {book.publishedYear && <div className="bg-dark-600 rounded-lg p-3"><p className="text-gray-400">Published</p><p className="text-white font-medium">{book.publishedYear}</p></div>}
            {book.pages && <div className="bg-dark-600 rounded-lg p-3"><p className="text-gray-400">Pages</p><p className="text-white font-medium">{book.pages}</p></div>}
            {book.language && <div className="bg-dark-600 rounded-lg p-3"><p className="text-gray-400">Language</p><p className="text-white font-medium">{book.language}</p></div>}
            {book.isbn && <div className="bg-dark-600 rounded-lg p-3"><p className="text-gray-400">ISBN</p><p className="text-white font-medium text-xs">{book.isbn}</p></div>}
          </div>

          {/* Delivery estimate */}
          <p className="text-sm text-green-400 mb-4">
            🚚 Estimated delivery by <strong>{estimatedDelivery()}</strong>
          </p>

          {/* Price + Add to Cart */}
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-3xl font-bold text-accent-500">{formatPrice(book.price)}</span>
            <div className="flex items-center gap-2">
              <button onClick={() => setQty(q => Math.max(1, q - 1))} className="w-8 h-8 rounded-full bg-dark-600 hover:bg-dark-500 text-white">−</button>
              <span className="w-8 text-center">{qty}</span>
              <button onClick={() => setQty(q => q + 1)} className="w-8 h-8 rounded-full bg-dark-600 hover:bg-dark-500 text-white">+</button>
            </div>
            <button onClick={handleAddToCart} className="btn-primary">
              Add to Cart 🛒
            </button>
            <button onClick={() => navigate('/cart')} className="btn-secondary">
              View Cart
            </button>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-white mb-5">Customer Reviews</h2>
        {reviews.length === 0 ? (
          <p className="text-gray-400">No reviews yet. Be the first to review!</p>
        ) : (
          <div className="space-y-4">
            {reviews.map((r) => (
              <div key={r.id} className="card p-5">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-9 h-9 rounded-full bg-dark-500 flex items-center justify-center text-sm font-bold text-accent-500">
                    {r.userName?.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium text-white">{r.userName}</p>
                    <StarRating rating={r.rating} />
                  </div>
                  <span className="ml-auto text-xs text-gray-500">{new Date(r.createdAt).toLocaleDateString('en-IN')}</span>
                </div>
                {r.comment && <p className="text-gray-300 text-sm">{r.comment}</p>}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Related books */}
      {related.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold text-white mb-5">Related Books</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {related.map((b) => (
              <BookCard key={b.id} book={b} onAddToCart={() => addItem(b.id)} />
            ))}
          </div>
        </section>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-green-700 text-white px-6 py-3 rounded-xl shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}
