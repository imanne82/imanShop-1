import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import { finalPrice } from '../data/products.js'
import { useStore } from '../context/StoreContext.jsx'

function fa(n) {
  return n.toLocaleString('fa-IR')
}

/**
 * Product card per the mockup: image, favorite heart, discount tag,
 * name, star rating + review count, price, green circular add button.
 */
export default function ProductCard({ product }) {
  const { addToCart, toggleFavorite, isFavorite } = useStore()
  const fav = isFavorite(product.id)
  const price = finalPrice(product)

  return (
    <article className="product-card">
      <div className="product-media">
        <Link to={`/product/${product.id}`} tabIndex={-1} aria-hidden="true">
          <img src={product.image} alt={product.name} loading="lazy" width="400" height="400" />
        </Link>
        <button
          className={`fav-btn ${fav ? 'active' : ''}`}
          onClick={() => toggleFavorite(product.id)}
          aria-label={fav ? `حذف ${product.name} از علاقه‌مندی‌ها` : `افزودن ${product.name} به علاقه‌مندی‌ها`}
          aria-pressed={fav}
        >
          <Icon name="heart" size={18} filled={fav} />
        </button>
        {product.discount > 0 && (
          <span className="discount-tag">٪{fa(product.discount)} تخفیف</span>
        )}
        {!product.inStock && <span className="stock-overlay">ناموجود</span>}
      </div>

      <div className="product-body">
        <Link to={`/product/${product.id}`} className="product-name">
          {product.name}
        </Link>
        <div className="product-rating" aria-label={`امتیاز ${product.rating} از ۵، ${fa(product.reviewCount)} نظر`}>
          <span className="star" aria-hidden="true">★</span>
          <strong>{product.rating.toLocaleString('fa-IR', { minimumFractionDigits: 1 })}</strong>
          <span className="review-count">({fa(product.reviewCount)} نظر)</span>
        </div>
        <div className="product-footer">
          <div className="product-price">
            {product.discount > 0 && <s>{fa(product.price)}</s>}
            <strong>{fa(price)}</strong> تومان
          </div>
          <button
            className="add-btn"
            onClick={() => addToCart(product.id)}
            disabled={!product.inStock}
            aria-label={product.inStock ? `افزودن ${product.name} به سبد خرید` : `${product.name} ناموجود است`}
          >
            <Icon name="plus" size={20} />
          </button>
        </div>
      </div>
    </article>
  )
}
