import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getOrder } from '../api/orderApi';
import type { Order } from '../types';
import { formatPrice, estimatedDelivery, formatDate } from '../utils/helpers';

export default function OrderConfirmationPage() {
  const { orderId } = useParams<{ orderId: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!orderId) return;
    getOrder(Number(orderId))
      .then(({ data }) => setOrder(data))
      .finally(() => setLoading(false));
  }, [orderId]);

  if (loading) {
    return <div className="text-center py-16 text-gray-400 animate-pulse">Loading confirmation…</div>;
  }

  if (!order) {
    return <div className="text-center py-16 text-gray-400">Order not found.</div>;
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      {/* Success banner */}
      <div className="text-center mb-8">
        <div className="text-6xl mb-4">🎉</div>
        <h1 className="text-3xl font-bold text-white">Order Confirmed!</h1>
        <p className="text-gray-400 mt-2">Thank you for your purchase. Your books are on their way!</p>
      </div>

      {/* Order details */}
      <div className="card p-6 mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-bold text-white">Order #{order.id}</h2>
          <span className="badge bg-green-800 text-green-300">{order.status}</span>
        </div>

        <p className="text-sm text-gray-400 mb-4">Placed on {formatDate(order.createdAt)}</p>

        <div className="space-y-3 mb-4">
          {order.items.map((item) => (
            <div key={item.id} className="flex gap-3 items-center">
              <img
                src={item.book.coverImageUrl}
                alt={item.book.title}
                className="w-12 h-16 object-cover rounded"
                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
              />
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-100 truncate">{item.book.title}</p>
                <p className="text-sm text-gray-400">Qty: {item.quantity} × {formatPrice(item.unitPrice)}</p>
              </div>
              <span className="text-gray-100 font-medium">{formatPrice(item.subtotal)}</span>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-700 pt-3 space-y-1 text-sm">
          {order.giftPointsUsed > 0 && (
            <div className="flex justify-between text-green-400">
              <span>Gift Points Used</span><span>{order.giftPointsUsed} pts</span>
            </div>
          )}
          <div className="flex justify-between font-bold text-white text-base">
            <span>Total Paid</span><span className="text-accent-500">{formatPrice(order.totalAmount)}</span>
          </div>
        </div>
      </div>

      {/* Delivery info */}
      <div className="card p-6 mb-6">
        <h3 className="font-bold text-white mb-3">Delivery Details</h3>
        {order.deliveryAddress && (
          <p className="text-sm text-gray-400">
            {order.deliveryAddress.recipientName}<br />
            {order.deliveryAddress.street}, {order.deliveryAddress.city}<br />
            {order.deliveryAddress.state} — {order.deliveryAddress.postalCode}<br />
            📞 {order.deliveryAddress.phone}
          </p>
        )}
        <p className="text-sm text-green-400 mt-3">
          🚚 Estimated delivery by <strong>{estimatedDelivery(order.createdAt)}</strong>
        </p>
      </div>

      <div className="flex gap-3">
        <Link to="/catalogue" className="btn-primary flex-1 text-center">Continue Shopping</Link>
        <Link to="/orders" className="btn-secondary flex-1 text-center">View Orders</Link>
      </div>
    </div>
  );
}
