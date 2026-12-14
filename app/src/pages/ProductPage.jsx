import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { getProduct, finalPrice, PRODUCTS, CATEGORIES } from '../data/products.js'
import { useStore } from '../context/StoreContext.jsx'

function fa(n) {
  return n.toLocaleString('fa-IR')
}

export default function ProductPage() {
  const { id } = useParams()
  const product = getProduct(id)
  const { addToCart, toggleFavorite, isFavorite, addComment, user, comments } = useStore()
  const [qty, setQty] = useState(1)
  const [commentText, setCommentText] = useState('')

  // Legacy bug fixed: unknown id renders a proper not-found view with an
  // in-site link (the old code linked to '../index.html' → 404).
  if (!product) {
    return (
      <div className="section container empty-state">
        <Icon name="package" size={48} />
        <h1>محصول مورد نظر یافت نشد</h1>
        <p>ممکن است محصول حذف شده یا آدرس نادرست باشد.</p>
        <Link to="/shop" className="btn btn-primary">
          بازگشت به فروشگاه
        </Link>
      </div>
    )
  }

  const price = finalPrice(product)
  const fav = isFavorite(product.id)
  const categoryLabel = CATEGORIES.find((c) => c.id === product.category)?.label
  const productComments = comments[product.id] || []
  const related = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4)

  function submitComment(e) {
    e.preventDefault()
    const text = commentText.trim()
    if (!text) return
    addComment(product.id, { name: user?.name || 'کاربر مهمان', text })
    setCommentText('')
  }

  return (
    <div className="section container">
      <nav className="breadcrumb" aria-label="مسیر صفحه">
        <Link to="/">صفحه اصلی</Link>
        <Icon name="chevronLeft" size={14} />
        <Link to={`/shop?category=${product.category}`}>{categoryLabel}</Link>
        <Icon name="chevronLeft" size={14} />
        <span aria-current="page">{product.name}</span>
      </nav>

      <div className="product-detail">
        <div className="detail-media">
          <img src={product.image} alt={product.name} width="600" height="600" />
          {product.discount > 0 && (
            <span className="discount-tag">٪{fa(product.discount)} تخفیف</span>
          )}
        </div>

        <div className="detail-info">
          <span className="detail-brand">{product.brand}</span>
          <h1>{product.name}</h1>
          <div className="product-rating">
            <span className="star" aria-hidden="true">★</span>
            <strong>{product.rating.toLocaleString('fa-IR', { minimumFractionDigits: 1 })}</strong>
            <span className="review-count">({fa(product.reviewCount)} نظر)</span>
          </div>

          <p className="detail-short">{product.short}</p>

          <div className="detail-price">
            {product.discount > 0 && <s>{fa(product.price)} تومان</s>}
            <strong>{fa(price)}</strong> تومان
          </div>

          <span className={`stock-badge ${product.inStock ? 'in' : 'out'}`}>
            <Icon name={product.inStock ? 'check' : 'close'} size={15} />
            {product.inStock ? 'موجود در انبار' : 'ناموجود'}
          </span>

          <div className="detail-actions">
            <div className="qty-stepper" aria-label="تعداد">
              <button
                onClick={() => setQty((n) => Math.max(1, n - 1))}
                aria-label="کاهش تعداد"
                disabled={qty <= 1}
              >
                <Icon name="minus" size={16} />
              </button>
              <span aria-live="polite">{fa(qty)}</span>
              <button onClick={() => setQty((n) => Math.min(99, n + 1))} aria-label="افزایش تعداد">
                <Icon name="plus" size={16} />
              </button>
            </div>
            <button
              className="btn btn-primary btn-grow"
              disabled={!product.inStock}
              onClick={() => addToCart(product.id, qty)}
            >
              <Icon name="cart" size={18} />
              {product.inStock ? 'افزودن به سبد خرید' : 'ناموجود'}
            </button>
            <button
              className={`btn btn-ghost fav-toggle ${fav ? 'active' : ''}`}
              onClick={() => toggleFavorite(product.id)}
              aria-pressed={fav}
              aria-label="علاقه‌مندی"
            >
              <Icon name="heart" size={18} filled={fav} />
            </button>
          </div>

          <dl className="spec-list">
            <div>
              <dt>برند</dt>
              <dd>{product.brand}</dd>
            </div>
            <div>
              <dt>وزن / حجم</dt>
              <dd>{product.weight}</dd>
            </div>
            <div>
              <dt>دسته‌بندی</dt>
              <dd>{categoryLabel}</dd>
            </div>
          </dl>

          <div className="detail-description">
            <h2>توضیحات محصول</h2>
            <p>{product.description}</p>
          </div>
        </div>
      </div>

      <section className="section" aria-labelledby="comments-title">
        <div className="section-head">
          <h2 id="comments-title">نظرات کاربران ({fa(productComments.length)})</h2>
        </div>

        <form className="comment-form" onSubmit={submitComment}>
          <label htmlFor="comment" className="sr-only">
            متن نظر
          </label>
          <textarea
            id="comment"
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder={user ? `نظرتان را بنویسید، ${user.name} عزیز…` : 'نظرتان را بنویسید…'}
            rows={3}
            required
          />
          <button type="submit" className="btn btn-primary" disabled={!commentText.trim()}>
            ثبت نظر
          </button>
        </form>

        {productComments.length > 0 ? (
          <ul className="comment-list">
            {productComments.map((c) => (
              <li key={c.id} className="comment-item">
                <span className="comment-avatar" aria-hidden="true">
                  {c.name.trim().charAt(0)}
                </span>
                <div>
                  <header>
                    <strong>{c.name}</strong>
                    <time>{c.date}</time>
                  </header>
                  <p>{c.text}</p>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="muted">هنوز نظری ثبت نشده است؛ اولین نفر باشید.</p>
        )}
      </section>

      {related.length > 0 && (
        <section className="section" aria-labelledby="related-title">
          <div className="section-head">
            <h2 id="related-title">محصولات مرتبط</h2>
          </div>
          <div className="product-grid">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
