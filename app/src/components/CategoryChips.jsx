import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import { CATEGORIES } from '../data/products.js'

/** Scrollable category chips (همه / شکلات / چای / مراقبتی) as in the mockup. */
export default function CategoryChips({ active = 'all' }) {
  return (
    <div className="category-chips" role="list" aria-label="دسته‌بندی محصولات">
      {CATEGORIES.map((c) => (
        <Link
          key={c.id}
          to={c.id === 'all' ? '/shop' : `/shop?category=${c.id}`}
          role="listitem"
          className={`chip ${active === c.id ? 'active' : ''}`}
          aria-current={active === c.id ? 'true' : undefined}
        >
          <Icon name={c.icon} size={18} />
          {c.label}
        </Link>
      ))}
    </div>
  )
}
