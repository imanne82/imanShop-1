import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { PRODUCTS } from '../data/products.js'
import { useStore } from '../context/StoreContext.jsx'

export default function FavoritesPage() {
  const { favorites } = useStore()
  const items = PRODUCTS.filter((p) => favorites.includes(p.id))

  if (items.length === 0) {
    return (
      <div className="section container empty-state">
        <Icon name="heart" size={48} />
        <h1>لیست علاقه‌مندی‌ها خالی است</h1>
        <p>روی قلب محصولات کلیک کنید تا اینجا ذخیره شوند.</p>
        <Link to="/shop" className="btn btn-primary">
          مشاهده محصولات
        </Link>
      </div>
    )
  }

  return (
    <div className="section container">
      <h1 className="page-title">علاقه‌مندی‌ها</h1>
      <div className="product-grid">
        {items.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  )
}
