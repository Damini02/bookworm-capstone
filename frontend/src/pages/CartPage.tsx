import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { listBooks } from '../api/bookApi';
import type { Book } from '../types';
import CartItemRow from '../components/CartItemRow';
import BookCard from '../components/BookCard';
import { formatPrice } from '../utils/helpers';

export default function CartPage() {
  const { cart, loading, updateItem, removeItem, addItem } = useCart();
  const [recommended, setRecommended] = useState<Book[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Load a few recommended books
    listBooks({ sort: 'rating', size: 4 })
      .then(({ data }) => setRecommended(data.content))
      .catch(() => {});
  }, []);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center text-gray-400">
        <div className="text-5xl animate-pulse mb-4">🛒</div>
        <p>Loading cart…</p>
      </div>
    );
  }

  const isEmpty = !cart || cart.items.length === 0;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-white mb-6">Shopping Cart</h1>

      {isEmpty ? (
        <div className="text-center py-20">
          <p className="text-6xl mb-4">🛒</p>
          <p className="text-gray-400 text-xl mb-6">Your cart is empty</p>
          <Link to="/catalogue" className="btn-primary">Browse Books</Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-[1fr_320px] gap-8">
          {/* Items */}
          <div>
            <div className="card p-6">
              {cart.items.map((item) => (
                <CartItemRow
                  key={item.id}
                  item={item}
                  onUpdate={updateItem}
                  onRemove={removeItem}
                />
              ))}
            </div>
          </div>

          {/* Summary */}
          <div className="space-y-4">
            <div className="card p-6">
              <h2 className="text-lg font-bold text-white mb-4">Order Summary</h2>
              <div className="space-y-2 text-sm mb-4">
                {cart.items.map((item) => (
                  <div key={item.id} className="flex justify-between text-gray-400">
                    <span className="truncate max-w-[180px]">{item.book.title} ×{item.quantity}</span>
                    <span>{formatPrice(item.subtotal)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-700 pt-3 flex justify-between font-bold text-white">
                <span>Total</span>
                <span className="text-accent-500">{formatPrice(cart.totalPrice)}</span>
              </div>
              <button
                onClick={() => navigate('/checkout')}
                className="btn-primary w-full mt-4"
              >
                Proceed to Checkout →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Recommended */}
      {recommended.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-bold text-white mb-5">You Might Also Like</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {recommended.map((book) => (
              <BookCard key={book.id} book={book} onAddToCart={() => addItem(book.id)} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
