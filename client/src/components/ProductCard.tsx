import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import type { Product } from '../types';
import './ProductCard.css';

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const { addToCart } = useCart();
  const { t, tProduct, tCategory, tColor } = useLanguage();
  const colors = product.colors || [{ color: 'Default', image: product.image }];
  const [selectedColor, setSelectedColor] = useState(colors[0]);
  const displayImage = selectedColor.image;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: selectedColor.image,
      color: selectedColor.color,
    });
  };

  return (
    <Link to={`/product/${product.id}`} className="product-card-link">
      <article className="product-card">
        <div className="product-image-wrap">
          <img src={displayImage} alt={product.name} className="product-image" />
          <button className="add-to-cart-btn" onClick={handleAddToCart}>
            {t('btn.addToCart')}
          </button>
        </div>
        <div className="product-info">
          <span className="product-category">{tCategory(product.category)}</span>
          <h3 className="product-name">{tProduct(product.id, 'name', product.name)}</h3>
          <p className="product-price">${product.price.toFixed(2)}</p>
          <div className="color-swatches" onClick={(e) => e.preventDefault()}>
            {colors.map((c) => (
              <button
                key={c.color}
                type="button"
                className={`color-swatch ${selectedColor.color === c.color ? 'active' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedColor(c);
                }}
                title={tColor(c.color)}
                aria-label={tColor(c.color)}
              >
                <img src={c.image} alt={tColor(c.color)} />
              </button>
            ))}
          </div>
        </div>
      </article>
    </Link>
  );
}
