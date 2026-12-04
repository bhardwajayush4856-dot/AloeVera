import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatInr, PRODUCT_CONFIG } from '../data/storeConfig';
import { BotanicalImage } from './BotanicalImage';

interface CheckoutFormState {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
}

interface OrderConfirmation {
  orderNumber: string;
  customerName: string;
  totalInr: number;
  itemCount: number;
}

export function CartDrawer() {
  const {
    items,
    subtotalInr,
    totalCount,
    isCartOpen,
    isDemoCheckout,
    closeCart,
    openDemoCheckout,
    closeDemoCheckout,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const [form, setForm] = useState<CheckoutFormState>({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
  });
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderConfirmation | null>(null);

  if (!isCartOpen) {
    return null;
  }

  const handleClose = () => {
    setConfirmedOrder(null);
    setFormError('');
    closeCart();
  };

  const handlePlaceDemoOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.email.trim() || !form.phone.trim() || !form.address.trim() || !form.postalCode.trim()) {
      setFormError('Please fill in all delivery fields to preview the demo order confirmation.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setFormError('Please enter a valid email address.');
      return;
    }
    setFormError('');
    const orderNumber = `AG-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedOrder({
      orderNumber,
      customerName: form.fullName.trim(),
      totalInr: subtotalInr,
      itemCount: totalCount,
    });
    clearCart();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping bag">
      <div
        className="fixed inset-0 bg-ink/40 backdrop-blur-[2px] transition-opacity"
        onClick={handleClose}
      />

      <aside className="relative z-10 w-full max-w-md bg-cream text-ink h-full flex flex-col border-l border-linen shadow-2xl">
        {/* Drawer Header */}
        <div className="px-6 py-5 border-b border-linen flex items-center justify-between">
          <div className="flex items-center gap-3">
            {isDemoCheckout && !confirmedOrder && (
              <button
                type="button"
                onClick={closeDemoCheckout}
                aria-label="Back to shopping bag"
                className="p-1.5 rounded-lg hover:bg-beige text-forest transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <h2 className="font-display text-2xl font-semibold text-forest">
              {confirmedOrder
                ? 'Demo Order Confirmed'
                : isDemoCheckout
                  ? 'Demo Checkout'
                  : `Your Bag (${totalCount})`}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close bag"
            className="p-2 rounded-lg text-muted hover:text-forest hover:bg-beige transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {confirmedOrder ? (
            <div className="space-y-6 py-4">
              <div className="p-6 rounded-2xl bg-sage-wash border border-linen text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-forest mx-auto" strokeWidth={1.5} />
                <p className="text-xs font-medium uppercase tracking-wider text-muted">
                  Demonstration Receipt
                </p>
                <h3 className="font-display text-2xl font-semibold text-forest">
                  Order #{confirmedOrder.orderNumber}
                </h3>
                <p className="text-sm text-muted">
                  Thank you, {confirmedOrder.customerName}. This demo checkout recorded{' '}
                  <span className="tabular-nums font-medium text-ink">
                    {confirmedOrder.itemCount} item{confirmedOrder.itemCount > 1 ? 's' : ''}
                  </span>{' '}
                  totaling{' '}
                  <span className="tabular-nums font-semibold text-forest">
                    {formatInr(confirmedOrder.totalInr)}
                  </span>
                  . No real payment was processed.
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="w-full py-3 px-6 rounded-xl bg-forest text-cream text-sm font-medium hover:bg-forest-deep transition-colors cursor-pointer"
              >
                Continue Exploring ALOE GLOW
              </button>
            </div>
          ) : isDemoCheckout ? (
            <form onSubmit={handlePlaceDemoOrder} className="space-y-4">
              <div className="p-3.5 rounded-xl bg-beige border border-linen text-xs text-muted leading-relaxed">
                <strong className="text-forest font-semibold">Demo Checkout Mode:</strong> No payment integration is active. Submit this form to test the complete order confirmation experience.
              </div>

              <div className="p-4 rounded-xl bg-beige/60 border border-linen flex items-center justify-between text-sm">
                <span className="text-muted">Demo Order Total ({totalCount} items)</span>
                <span className="font-semibold text-forest tabular-nums">{formatInr(subtotalInr)}</span>
              </div>

              {formError && (
                <p role="alert" className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                  {formError}
                </p>
              )}

              <div>
                <label htmlFor="checkout-name" className="block text-xs font-medium text-forest mb-1">
                  Full Name
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="Aarav Kapoor"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-linen text-sm text-ink focus:border-forest focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="checkout-email" className="block text-xs font-medium text-forest mb-1">
                    Email
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-linen text-sm text-ink focus:border-forest focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="checkout-phone" className="block text-xs font-medium text-forest mb-1">
                    Phone Number
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98000 00000"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-linen text-sm text-ink focus:border-forest focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="checkout-address" className="block text-xs font-medium text-forest mb-1">
                  Delivery Street Address
                </label>
                <input
                  id="checkout-address"
                  type="text"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="Apartment, Street, Landmark"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-linen text-sm text-ink focus:border-forest focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="checkout-city" className="block text-xs font-medium text-forest mb-1">
                    City
                  </label>
                  <input
                    id="checkout-city"
                    type="text"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    placeholder="Bengaluru"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-linen text-sm text-ink focus:border-forest focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="checkout-pin" className="block text-xs font-medium text-forest mb-1">
                    PIN Code
                  </label>
                  <input
                    id="checkout-pin"
                    type="text"
                    value={form.postalCode}
                    onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                    placeholder="560038"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-linen text-sm text-ink focus:border-forest focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-2 py-3 px-6 rounded-xl bg-forest text-cream text-sm font-medium hover:bg-forest-deep transition-colors cursor-pointer"
              >
                Place Demo Order ({formatInr(subtotalInr)})
              </button>
            </form>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-beige flex items-center justify-center text-forest">
                <ShoppingBag className="w-6 h-6" strokeWidth={1.5} />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display text-2xl font-semibold text-forest">Your bag is empty</h3>
                <p className="text-sm text-muted max-w-xs">
                  Add ALOE GLOW Pure Aloe Vera Gel to preview the shopping bag and demo checkout flow.
                </p>
              </div>
              <Link
                to="/product"
                onClick={handleClose}
                className="inline-flex items-center justify-center px-6 py-2.5 rounded-xl bg-forest text-cream text-sm font-medium hover:bg-forest-deep transition-colors"
              >
                View Pure Aloe Vera Gel
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-linen">
              {items.map((item) => (
                <li key={item.key} className="py-4 flex gap-4">
                  <div className="w-20 h-20 rounded-xl overflow-hidden bg-beige shrink-0 border border-linen">
                    <BotanicalImage src={item.image} alt={item.name} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-semibold text-forest truncate">{item.name}</h3>
                        <p className="text-xs text-muted mt-0.5">{item.sizeLabel}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.key)}
                        aria-label={`Remove ${item.name}`}
                        className="text-muted hover:text-red-700 p-1 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center border border-linen rounded-lg bg-white">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="p-1.5 text-forest hover:bg-beige rounded-l-lg transition-colors cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-xs font-medium tabular-nums text-ink">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity + 1)}
                          aria-label="Increase quantity"
                          disabled={item.quantity >= PRODUCT_CONFIG.maxQuantityPerOrder}
                          className="p-1.5 text-forest hover:bg-beige rounded-r-lg transition-colors disabled:opacity-40 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <span className="text-sm font-semibold text-forest tabular-nums">
                        {formatInr(item.priceInr * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && !isDemoCheckout && !confirmedOrder && (
          <div className="p-6 border-t border-linen bg-beige/50 space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex items-center justify-between text-muted">
                <span>Demo Subtotal</span>
                <span className="font-semibold text-forest tabular-nums">{formatInr(subtotalInr)}</span>
              </div>
              <p className="text-xs text-muted">
                Configurable demo INR pricing. Shipping & payment gateway apply when live store is connected.
              </p>
            </div>
            <button
              type="button"
              onClick={openDemoCheckout}
              className="w-full py-3 px-6 rounded-xl bg-forest text-cream text-sm font-medium hover:bg-forest-deep transition-colors cursor-pointer"
            >
              Proceed to Demo Checkout
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
