import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { listOrders, cancelOrder } from '../api/orderApi';
import { buyAgain } from '../api/cartApi';
import type { Order } from '../types';
import { formatPrice, formatDate, isCancellable, estimatedDelivery } from '../utils/helpers';
import { useCart } from '../context/CartContext';

const STATUS_COLORS: Record<string, string> = {
  PENDING:   'bg-yellow-900 text-yellow-300',
  CONFIRMED: 'bg-blue-900 text-blue-300',
  SHIPPED:   'bg-indigo-900 text-indigo-300',
  DELIVERED: 'bg-green-900 text-green-300',
  CANCELLED: 'bg-red-900 text-red-400',
};

export default function OrderHistoryPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState('');
  const { refreshCart } = useCart();
  const navigate = useNavigate();

  const fetchOrders = () => {
    listOrders()
      .then(({ data }) => setOrders(data))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchOrders(); }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  };

  const handleBuyAgain = async (orderId: number) => {
    await buyAgain(orderId);
    await refreshCart();
    showToast('Items added to cart!');
    navigate('/cart');
  };

  const handleCancel = async (orderId: number) => {
    if (!confirm('Are you sure you want to cancel this order?')) return;
    try {
      await cancelOrder(orderId);
      showToast('Order cancelled successfully');
      fetchOrders();
    } catch (err: any) {
      showToast(err.response?.data?.message || 'Could not cancel order');
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center text-gray-400">
        <div className="text-5xl animate-pulse mb-4">📦</div>
        <p>Loading orders…</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-white mb-6">Order History</h1>

      {orders.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-6xl mb-4">📦</p>
          <p className="text-gray-400 text-xl mb-6">No orders yet</p>
          <Link to="/catalogue" className="btn-primary">Start Shopping</Link>
        </div>
      ) : (
        <div className="space-y-5">
          {orders.map((order) => (
            <div key={order.id} className="card p-6">
              {/* Order header */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <h3 className="font-bold text-white">Order #{order.id}</h3>
                  <p className="text-sm text-gray-400">{formatDate(order.createdAt)}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`badge ${STATUS_COLORS[order.status] || 'bg-gray-700 text-gray-300'}`}>
                    {order.status}
                  </span>
                  <span className="font-bold text-accent-500">{formatPrice(order.totalAmount)}</span>
                </div>
              </div>

              {/* Items */}
              <div className="flex flex-wrap gap-3 mb-4">
                {order.items.map((item) => (
                  <div key={item.id} className="flex items-center gap-2">
                    <img
                      src={item.book.coverImageUrl}
                      alt={item.book.title}
                      className="w-10 h-14 object-cover rounded"
                      onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                    />
                    <div className="text-xs">
                      <p className="text-gray-200 font-medium max-w-[120px] truncate">{item.book.title}</p>
                      <p className="text-gray-400">×{item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Delivery info */}
              {order.status === 'CONFIRMED' && (
                <p className="text-xs text-green-400 mb-3">
                  🚚 Est. delivery: {estimatedDelivery(order.createdAt)}
                </p>
              )}

              {/* Actions */}
              <div className="flex flex-wrap gap-2">
                <Link to={`/order-confirmation/${order.id}`} className="btn-secondary text-sm py-1.5 px-4">
                  View Details
                </Link>
                {order.status !== 'CANCELLED' && (
                  <button
                    onClick={() => handleBuyAgain(order.id)}
                    className="btn-primary text-sm py-1.5 px-4"
                  >
                    🔄 Buy Again
                  </button>
                )}
                {['PENDING', 'CONFIRMED'].includes(order.status) && isCancellable(order.createdAt) && (
                  <button
                    onClick={() => handleCancel(order.id)}
                    className="text-sm py-1.5 px-4 rounded-lg border border-red-700 text-red-400 hover:bg-red-900 transition-colors"
                  >
                    Cancel Order
                  </button>
                )}
              </div>

              {order.giftPointsUsed > 0 && (
                <p className="text-xs text-gray-500 mt-2">🎁 {order.giftPointsUsed} gift points were used</p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-dark-600 border border-gray-600 text-white px-6 py-3 rounded-xl shadow-xl">
          {toast}
        </div>
      )}
    </div>
  );
}
