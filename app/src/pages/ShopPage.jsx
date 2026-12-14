import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard.jsx'
import CategoryChips from '../components/CategoryChips.jsx'
import Icon from '../components/Icon.jsx'
import { PRODUCTS, CATEGORIES } from '../data/products.js'

const SORTS = [
  { id: 'default', label: 'پیش‌فرض' },
  { id: 'cheap', label: 'ارزان‌ترین' },
  { id: 'expensive', label: 'گران‌ترین' },
  { id: 'rating', label: 'بیشترین امتیاز' },
  { id: 'discount', label: 'بیشترین تخفیف' },
]

/**
 * Shop page: search (?q=), category (?category=), discount (?discount=1)
 * and sorting — all driven from the URL so results are shareable.
 */
export default function ShopPage() {
  const [params, setParams] = useSearchParams()
  const [sort, setSort] = useState('default')

  const q = params.get('q') || ''
  const category = params.get('category') || 'all'
  const onlyDiscount = params.get('discount') === '1'

  const results = useMemo(() => {
    let list = [...PRODUCTS]
    if (category !== 'all') list = list.filter((p) => p.category === category)
    if (onlyDiscount) list = list.filter((p) => p.discount > 0)
    if (q.trim()) {
      const needle = q.trim().toLowerCase()
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(needle) ||
          p.brand.toLowerCase().includes(needle) ||
          p.short.toLowerCase().includes(needle),
      )
    }
    switch (sort) {
      case 'cheap':
        list.sort((a, b) => a.price - b.price)
        break
      case 'expensive':
        list.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        list.sort((a, b) => b.rating - a.rating)
        break
      case 'discount':
        list.sort((a, b) => b.discount - a.discount)
        break
      default:
        break
    }
    return list
  }, [q, category, onlyDiscount, sort])

  function setCategory(id) {
    const next = new URLSearchParams(params)
    if (id === 'all') next.delete('category')
    else next.set('category', id)
    setParams(next, { replace: true })
  }

  function toggleDiscount() {
    const next = new URLSearchParams(params)
    if (onlyDiscount) next.delete('discount')
    else next.set('discount', '1')
    setParams(next, { replace: true })
  }

  function clearAll() {
    setParams(new URLSearchParams(), { replace: true })
    setSort('default')
  }

  const hasFilters = q || category !== 'all' || onlyDiscount

  return (
    <div className="section container">
      <div className="shop-head">
        <div>
          <h1 className="page-title">
            {CATEGORIES.find((c) => c.id === category)?.label || 'فروشگاه'}
            {q && <span className="title-sub">نتایج جستجو برای «{q}»</span>}
          </h1>
          <p className="result-count">{results.toLocaleString('fa-IR')} محصول</p>
        </div>
        <div className="shop-tools">
          <label className="toggle">
            <input type="checkbox" checked={onlyDiscount} onChange={toggleDiscount} />
            فقط تخفیف‌دار
          </label>
          <label className="sort-select">
            <span className="sr-only">مرتب‌سازی</span>
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              {SORTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
            <Icon name="chevronDown" size={16} />
          </label>
        </div>
      </div>

      <CategoryChips active={category} />

      {hasFilters && (
        <button className="clear-filters" onClick={clearAll}>
          <Icon name="close" size={15} /> پاک کردن فیلترها
        </button>
      )}

      {results.length > 0 ? (
        <div className="product-grid">
          {results.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <Icon name="search" size={44} />
          <h2>محصولی پیدا نشد</h2>
          <p>فیلترها را تغییر دهید یا عبارت دیگری جستجو کنید.</p>
          <button className="btn btn-primary" onClick={clearAll}>
            مشاهده همه محصولات
          </button>
        </div>
      )}
    </div>
  )
}
