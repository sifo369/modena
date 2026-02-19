import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import './Header.css';

export default function Header() {
  const { cartCount } = useCart();
  const { t, language, setLanguage } = useLanguage();

  return (
    <header className="header">
      <Link to="/" className="logo">
        <span className="logo-text">Modena Bags</span>
        <span className="logo-tagline">{t('logo.tagline')}</span>
      </Link>
      <nav className="header-nav">
        <Link to="/" className="nav-link">{t('nav.shop')}</Link>
        <Link to="/collections" className="nav-link">{t('nav.collections')}</Link>
        <Link to="/cart" className="nav-link cart-link">
          {t('nav.cart')}
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </Link>
        <button
          type="button"
          className="lang-toggle"
          onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
          aria-label={language === 'en' ? 'Switch to Arabic' : 'Switch to English'}
        >
          {language === 'en' ? 'العربية' : 'English'}
        </button>
      </nav>
    </header>
  );
}
