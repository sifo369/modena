import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { products } from '../data/products';
import './ProductDetail.css';

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { t, tProduct, tCategory, tColor } = useLanguage();
  const product = products.find((p) => p.id === Number(id));

  const colors = product?.colors ?? [{ color: 'Default', image: product?.image || '' }];
  const [selectedColor, setSelectedColor] = useState(colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(
      {
        id: product!.id,
        name: product!.name,
        price: product!.price,
        image: selectedColor.image,
        color: selectedColor.color,
      },
      quantity
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (!product) {
    return (
      <div className="page page-product">
        <p className="product-not-found">{t('product.notFound')}</p>
        <Link to="/" className="btn-primary">{t('btn.backToShop')}</Link>
      </div>
    );
  }

  return (
    <div className="page page-product">
      <Link to="/" className="back-link">{t('btn.backToShop')}</Link>
      <div className="product-detail">
        <div className="product-detail-image">
          <img src={selectedColor.image} alt={product.name} />
        </div>
        <div className="product-detail-info">
          <span className="product-detail-category">{tCategory(product.category)}</span>
          <h1 className="product-detail-name">{tProduct(product.id, 'name', product.name)}</h1>
          <p className="product-detail-price">${product.price.toFixed(2)}</p>
          <p className="product-detail-desc">{tProduct(product.id, 'description', product.description)}</p>

          <div className="product-detail-colors">
            <label className="color-label">{t('product.color')}: {tColor(selectedColor.color)}</label>
            <div className="color-options">
              {colors.map((c) => (
                <button
                  key={c.color}
                  type="button"
                  className={`color-option ${selectedColor.color === c.color ? 'active' : ''}`}
                  onClick={() => setSelectedColor(c)}
                  title={tColor(c.color)}
                  aria-label={tColor(c.color)}
                >
                  <img src={c.image} alt={tColor(c.color)} />
                </button>
              ))}
            </div>
          </div>

          <div className="product-detail-quantity">
            <label htmlFor="qty">{t('product.quantity')}</label>
            <div className="quantity-select">
              <button type="button" onClick={() => setQuantity((q) => Math.max(1, q - 1))}>
                −
              </button>
              <input
                id="qty"
                type="number"
                min={1}
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
              />
              <button type="button" onClick={() => setQuantity((q) => q + 1)}>
                +
              </button>
            </div>
          </div>

          <button
            className="btn-primary btn-add-cart"
            onClick={handleAddToCart}
          >
            {added ? t('btn.addedToCart') : t('btn.addToCart')}
          </button>
        </div>
      </div>
    </div>
  );
}
