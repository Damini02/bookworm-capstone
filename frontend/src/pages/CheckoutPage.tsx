import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAddresses, getGiftPoints } from '../api/userApi';
import { placeOrder } from '../api/orderApi';
import type { Address, GiftPoints } from '../types';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/helpers';

export default function CheckoutPage() {
  const { cart, refreshCart } = useCart();
  const navigate = useNavigate();

  const [addresses, setAddresses] = useState<Address[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState<number | null>(null);
  const [giftPoints, setGiftPoints] = useState<GiftPoints | null>(null);
  const [pointsToRedeem, setPointsToRedeem] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([getAddresses(), getGiftPoints()])
      .then(([addrRes, gpRes]) => {
        setAddresses(addrRes.data);
        if (addrRes.data.length > 0) setSelectedAddressId(addrRes.data[0].id);
        setGiftPoints(gpRes.data);
      })
      .catch(() => {});
  }, []);

  const subtotal = cart?.totalPrice ?? 0;
  const discount = Math.min(pointsToRedeem, giftPoints?.balance ?? 0);
  const total = Math.max(0, subtotal - discount);

  const handleProceed = async () => {
    if (!selectedAddressId) { setError('Please select a delivery address'); return; }
    if (!cart || cart.items.length === 0) { setError('Your cart is empty'); return; }
    setError('');
    setLoading(true);
    try {
      const { data: order } = await placeOrder(selectedAddressId, Math.min(pointsToRedeem, giftPoints?.balance ?? 0));
      navigate(`/payment?orderId=${order.id}`);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  if (!cart || cart.items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center text-gray-400">
        <p className="text-5xl mb-4">🛒</p>
        <p>Your cart is empty. <a href="/catalogue" className="text-accent-500">Go shopping!</a></p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-white mb-8">Checkout</h1>

      <div className="grid lg:grid-cols-[1fr_340px] gap-8">
        <div className="space-y-6">
          {/* Delivery Address */}
          <div className="card p-6">
            <h2 className="text-lg font-bold text-white mb-4">Delivery Address</h2>
            {addresses.length === 0 ? (
              <p className="text-gray-400">No saved addresses. Please add one in your account.</p>
            ) : (
              <div className="space-y-3">
                {addresses.map((addr) => (
                  <label key={addr.id} className={`flex gap-3 p-4 rounded-xl border cursor-pointer transition-colors ${
                    selectedAddressId === addr.id ? 'border-accent-500 bg-dark-600' : 'border-gray-700 hover:border-gray-500'
                  }`}>
                    <input
                      type="radio"
                      name="address"
                      value={addr.id}
                      checked={selectedAddressId === addr.id}
                      onChange={() => setSelectedAddressId(addr.id)}
                      className="mt-1 accent-pink-500"
                    />
                    <div className="text-sm">
                      <p className="font-medium text-white">{addr.recipientName} {addr.label && <span className="badge bg-dark-500 text-gray-400">{addr.label}</span>}</p>
                      <p className="text-gray-400">{addr.street}, {addr.city}, {addr.state} — {addr.postalCode}</p>
                      <p className="text-gray-400">{addr.phone}</p>
                    </div>
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* Gift Points */}
          {giftPoints && giftPoints.balance > 0 && (
            <div className="card p-6">
              <h2 className="text-lg font-bold text-white mb-3">🎁 Redeem Gift Points</h2>
              <p className="text-sm text-gray-400 mb-3">
                You have <span className="text-gold font-bold">{giftPoints.balance} points</span> (1 point = ₹1 discount)
              </p>
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  min={0}
                  max={giftPoints.balance}
                  value={pointsToRedeem}
                  onChange={(e) => setPointsToRedeem(Math.max(0, Math.min(giftPoints.balance, Number(e.target.value))))}
                  className="input-field w-32"
                />
                <button
                  onClick={() => setPointsToRedeem(Math.min(giftPoints.balance, Math.floor(subtotal)))}
                  className="text-sm text-accent-500 hover:text-accent-400"
                >
                  Use maximum
                </button>
                {pointsToRedeem > 0 && (
                  <button onClick={() => setPointsToRedeem(0)} className="text-sm text-gray-400 hover:text-white">
                    Remove
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Order summary */}
        <div className="card p-6 h-fit">
          <h2 className="text-lg font-bold text-white mb-4">Order Summary</h2>
          <div className="space-y-2 text-sm mb-4">
            {cart.items.map((item) => (
              <div key={item.id} className="flex justify-between text-gray-400">
                <span className="truncate max-w-[200px]">{item.book.title} ×{item.quantity}</span>
                <span>{formatPrice(item.subtotal)}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-700 pt-3 space-y-2 text-sm">
            <div className="flex justify-between text-gray-400">
              <span>Subtotal</span><span>{formatPrice(subtotal)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-green-400">
                <span>Gift Points Discount</span><span>−{formatPrice(discount)}</span>
              </div>
            )}
            <div className="flex justify-between font-bold text-white text-base pt-2 border-t border-gray-700">
              <span>Total</span><span className="text-accent-500">{formatPrice(total)}</span>
            </div>
          </div>

          {error && <p className="text-red-400 text-sm mt-3">{error}</p>}

          <button
            onClick={handleProceed}
            disabled={loading}
            className="btn-primary w-full mt-4"
          >
            {loading ? 'Processing…' : 'Proceed to Payment →'}
          </button>
        </div>
      </div>
    </div>
  );
}
