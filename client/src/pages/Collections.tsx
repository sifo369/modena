import { Link, useParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { useLanguage } from '../context/LanguageContext';
import './Collections.css';

const categories = ['Tote', 'Crossbody', 'Top Handle', 'Clutch', 'Flap', 'Bucket', 'Satchel'];

export default function Collections() {
  const { category } = useParams();
  const { t, tCategory } = useLanguage();
  const filtered = category
    ? products.filter((p) => p.category.toLowerCase() === category.toLowerCase())
    : products;

  return (
    <div className="page page-collections">
      <section className="collections-hero">
        <h1 className="collections-title">{t('collections.title')}</h1>
        <p className="collections-subtitle">
          {category ? tCategory(category) : t('collections.subtitle')}
        </p>
      </section>

      <nav className="collections-nav">
        <Link
          to="/collections"
          className={`collection-link ${!category ? 'active' : ''}`}
        >
          {t('collections.all')}
        </Link>
        {categories.map((cat) => (
          <Link
            key={cat}
            to={`/collections/${cat.toLowerCase()}`}
            className={`collection-link ${category?.toLowerCase() === cat.toLowerCase() ? 'active' : ''}`}
          >
            {tCategory(cat)}
          </Link>
        ))}
      </nav>

      <section className="collections-grid">
        {filtered.length > 0 ? (
          filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p className="no-products">{t('collections.noProducts')}</p>
        )}
      </section>
    </div>
  );
}
