import React from 'react';
import type { CartItem } from '../types';
import { formatPrice } from '../utils/helpers';

interface Props {
  item: CartItem;
  onUpdate: (itemId: number, quantity: number) => void;
  onRemove: (itemId: number) => void;
}

export default function CartItemRow({ item, onUpdate, onRemove }: Props) {
  const fallback = 'https://via.placeholder.com/80x100/1a1a2e/e94560?text=📚';

  return (
    <div className="flex items-center gap-4 py-4 border-b border-gray-700">
      <img
        src={item.book.coverImageUrl || fallback}
        alt={item.book.title}
        className="w-16 h-20 object-cover rounded-lg flex-shrink-0"
        onError={(e) => { (e.target as HTMLImageElement).src = fallback; }}
      />

      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-gray-100 truncate">{item.book.title}</h3>
        <p className="text-sm text-gray-400">{item.book.authorNames?.join(', ')}</p>
        <p className="text-sm text-accent-500 font-medium mt-1">{formatPrice(item.unitPrice)} each</p>
      </div>

      {/* Qty controls */}
      <div className="flex items-center gap-2 flex-shrink-0">
        <button
          onClick={() => item.quantity > 1 && onUpdate(item.id, item.quantity - 1)}
          disabled={item.quantity <= 1}
          className="w-7 h-7 rounded-full bg-dark-600 hover:bg-dark-500 text-white flex items-center justify-center disabled:opacity-30"
        >
          −
        </button>
        <span className="w-6 text-center text-gray-100">{item.quantity}</span>
        <button
          onClick={() => onUpdate(item.id, item.quantity + 1)}
          className="w-7 h-7 rounded-full bg-dark-600 hover:bg-dark-500 text-white flex items-center justify-center"
        >
          +
        </button>
      </div>

      <div className="text-right flex-shrink-0 min-w-[80px]">
        <p className="font-bold text-gray-100">{formatPrice(item.subtotal)}</p>
        <button
          onClick={() => onRemove(item.id)}
          className="text-xs text-red-400 hover:text-red-300 mt-1"
        >
          Remove
        </button>
      </div>
    </div>
  );
}
