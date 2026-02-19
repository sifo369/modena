import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import './Cart.css';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, cartTotal, cartCount } = useCart();
  const { t, tProduct, tColor } = useLanguage();
  const location = useLocation();
  const orderSuccess = (location.state as { orderSuccess?: boolean })?.orderSuccess;

  if (cartCount === 0 && !orderSuccess) {
    return (
      <div className="page page-cart">
        <div className="cart-empty">
          <h2>{t('cart.empty')}</h2>
          <p>{t('cart.emptyDesc')}</p>
          <Link to="/" className="btn-primary">{t('btn.continueShopping')}</Link>
        </div>
      </div>
    );
  }

  if (orderSuccess) {
    return (
      <div className="page page-cart">
        <div className="cart-empty order-success">
          <h2>{t('order.thankYou')}</h2>
          <p>{t('order.confirmed')}</p>
          <Link to="/" className="btn-primary">{t('btn.continueShopping')}</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page page-cart">
      <h1 className="page-title">{t('cart.title')}</h1>
      <div className="cart-content">
        <div className="cart-items">
          {cart.map((item) => (
            <div key={`${item.id}-${item.image}`} className="cart-item">
              <img src={item.image} alt={item.name} className="cart-item-image" />
              <div className="cart-item-details">
                <h3 className="cart-item-name">
                  {tProduct(item.id, 'name', item.name)}
                  {item.color && <span className="cart-item-color"> — {tColor(item.color)}</span>}
                </h3>
                <p className="cart-item-price">${item.price.toFixed(2)} {t('cart.each')}</p>
                <div className="cart-item-actions">
                  <div className="quantity-control">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1, item.image)}
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span className="quantity-value">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1, item.image)}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id, item.image)}
                  >
                    {t('cart.remove')}
                  </button>
                </div>
              </div>
              <p className="cart-item-total">
                ${(item.price * item.quantity).toFixed(2)}
              </p>
            </div>
          ))}
        </div>
        <div className="cart-summary">
          <h3>{t('cart.orderSummary')}</h3>
          <p className="summary-total">
            {t('cart.total')}: <strong>${cartTotal.toFixed(2)}</strong>
          </p>
          <p className="summary-note">{t('cart.note')}</p>
          <Link to="/checkout" className="btn-primary btn-checkout">
            {t('btn.proceedToConfirm')}
          </Link>
        </div>
      </div>
    </div>
  );
}
