import { useState, FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { API_BASE_URL } from '../api/config';
import './Checkout.css';

export default function Checkout() {
  const navigate = useNavigate();
  const { cart, cartTotal, clearCart } = useCart();
  const { t, tProduct } = useLanguage();
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [city, setCity] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const items = cart.map((item) => ({
      id: item.id,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      image: item.image,
      color: item.color,
    }));

    try {
      const res = await fetch(`${API_BASE_URL}/api/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer_name: name.trim(),
          mobile: mobile.trim(),
          city: city.trim(),
          items,
          total: cartTotal,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to place order');
      }

      clearCart();
      navigate('/cart', { state: { orderSuccess: true } });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setSubmitting(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="page page-checkout">
        <div className="checkout-empty">
          <h2>{t('cart.empty')}</h2>
          <Link to="/" className="btn-primary">{t('btn.continueShopping')}</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page page-checkout">
      <h1 className="page-title">{t('checkout.title')}</h1>
      <p className="checkout-intro">{t('checkout.intro')}</p>

      <form onSubmit={handleSubmit} className="checkout-form">
        <div className="form-group">
          <label htmlFor="name">{t('checkout.fullName')}</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            placeholder={t('checkout.namePlaceholder')}
          />
        </div>
        <div className="form-group">
          <label htmlFor="mobile">{t('checkout.mobile')}</label>
          <input
            id="mobile"
            type="tel"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            required
            placeholder={t('checkout.phonePlaceholder')}
          />
        </div>
        <div className="form-group">
          <label htmlFor="city">{t('checkout.city')}</label>
          <input
            id="city"
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            required
            placeholder={t('checkout.cityPlaceholder')}
          />
        </div>

        <div className="order-summary">
          <h3>{t('cart.orderSummary')}</h3>
          <ul>
            {cart.map((item) => (
              <li key={`${item.id}-${item.image}`}>
                {tProduct(item.id, 'name', item.name)} × {item.quantity} — ${(item.price * item.quantity).toFixed(2)}
              </li>
            ))}
          </ul>
          <p className="order-total">{t('cart.total')}: <strong>${cartTotal.toFixed(2)}</strong></p>
        </div>

        {error && <p className="form-error">{error}</p>}

        <button type="submit" className="btn-primary btn-submit" disabled={submitting}>
          {submitting ? t('btn.confirming') : t('btn.confirmOrder')}
        </button>
      </form>
    </div>
  );
}
