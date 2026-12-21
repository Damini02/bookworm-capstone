import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { getOrder, payOrder } from '../api/orderApi';
import type { Order } from '../types';
import { formatPrice, maskCard } from '../utils/helpers';

export default function PaymentPage() {
  const [searchParams] = useSearchParams();
  const orderId = Number(searchParams.get('orderId'));
  const navigate = useNavigate();

  const [order, setOrder] = useState<Order | null>(null);
  const [cardHolder, setCardHolder] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [method, setMethod] = useState<'CREDIT_CARD' | 'DEBIT_CARD'>('CREDIT_CARD');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!orderId) return;
    getOrder(orderId).then(({ data }) => setOrder(data)).catch(() => navigate('/cart'));
  }, [orderId]);

  const formatCardDisplay = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 16);
    return digits.replace(/(.{4})/g, '$1 ').trim();
  };

  const handlePay = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!order) return;

    const digits = cardNumber.replace(/\D/g, '');
    if (digits.length !== 16) { setError('Enter a valid 16-digit card number'); return; }
    if (!expiry.match(/^\d{2}\/\d{2}$/)) { setError('Enter expiry as MM/YY'); return; }
    if (cvv.length < 3) { setError('Enter a valid CVV'); return; }

    setError('');
    setLoading(true);
    try {
      await payOrder(order.id, cardHolder, maskCard(digits), method);
      navigate(`/order-confirmation/${order.id}`);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Payment failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!order) {
    return <div className="text-center py-16 text-gray-400">Loading order…</div>;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-white mb-8">Secure Payment</h1>

      <div className="grid md:grid-cols-[1fr_300px] gap-8">
        {/* Payment form */}
        <div className="card p-8">
          <div className="flex gap-3 mb-6">
            {(['CREDIT_CARD', 'DEBIT_CARD'] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMethod(m)}
                className={`flex-1 py-2 rounded-lg border text-sm font-medium transition-colors ${
                  method === m
                    ? 'border-accent-500 bg-accent-500 text-white'
                    : 'border-gray-600 text-gray-400 hover:border-gray-400'
                }`}
              >
                {m === 'CREDIT_CARD' ? '💳 Credit Card' : '🏧 Debit Card'}
              </button>
            ))}
          </div>

          {/* Visual card preview */}
          <div className="bg-gradient-to-r from-dark-500 to-dark-600 rounded-2xl p-6 mb-6 border border-gray-600">
            <p className="text-xs text-gray-400 mb-6">{method === 'CREDIT_CARD' ? 'CREDIT' : 'DEBIT'} CARD</p>
            <p className="text-xl font-mono tracking-widest text-white mb-4">
              {cardNumber ? formatCardDisplay(cardNumber).padEnd(19, '•').replace(/ /g, ' ') : '•••• •••• •••• ••••'}
            </p>
            <div className="flex justify-between text-sm">
              <span className="text-gray-300">{cardHolder || 'CARD HOLDER'}</span>
              <span className="text-gray-300">{expiry || 'MM/YY'}</span>
            </div>
          </div>

          <form onSubmit={handlePay} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Card Holder Name</label>
              <input value={cardHolder} onChange={(e) => setCardHolder(e.target.value)} required placeholder="Arjun Sharma" className="input-field" />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Card Number</label>
              <input
                value={formatCardDisplay(cardNumber)}
                onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, ''))}
                required maxLength={19} placeholder="4242 4242 4242 4242"
                className="input-field font-mono tracking-widest"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Expiry (MM/YY)</label>
                <input
                  value={expiry}
                  onChange={(e) => {
                    let v = e.target.value.replace(/\D/g, '').slice(0, 4);
                    if (v.length >= 3) v = v.slice(0, 2) + '/' + v.slice(2);
                    setExpiry(v);
                  }}
                  required placeholder="12/27" className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">CVV</label>
                <input value={cvv} onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').slice(0, 4))} required placeholder="•••" className="input-field" type="password" />
              </div>
            </div>

            {error && <p className="text-red-400 text-sm">{error}</p>}

            <p className="text-xs text-gray-500 mt-2">
              🔒 Your card details are never stored. This is a simulated payment.
            </p>

            <button type="submit" disabled={loading} className="btn-primary w-full text-lg py-3">
              {loading ? 'Processing Payment…' : `Pay ${formatPrice(order.totalAmount)}`}
            </button>
          </form>
        </div>

        {/* Order summary */}
        <div className="card p-6 h-fit">
          <h2 className="text-base font-bold text-white mb-3">Order #{order.id}</h2>
          <div className="space-y-2 text-sm mb-4">
            {order.items.map((item) => (
              <div key={item.id} className="flex justify-between text-gray-400">
                <span className="truncate max-w-[160px]">{item.book.title} ×{item.quantity}</span>
                <span>{formatPrice(item.subtotal)}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-700 pt-3 flex justify-between font-bold text-white">
            <span>Total</span>
            <span className="text-accent-500">{formatPrice(order.totalAmount)}</span>
          </div>
          {order.giftPointsUsed > 0 && (
            <p className="text-xs text-green-400 mt-2">🎁 {order.giftPointsUsed} gift points applied</p>
          )}
        </div>
      </div>
    </div>
  );
}
