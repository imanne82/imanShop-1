import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import Icon from './Icon.jsx'
import Logo from './Logo.jsx'
import { useStore } from '../context/StoreContext.jsx'
import { CATEGORIES } from '../data/products.js'

export default function Header() {
  const { cartCount, favorites, user } = useStore()
  const [query, setQuery] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()

  function submitSearch(e) {
    e.preventDefault()
    const q = query.trim()
    navigate(q ? `/shop?q=${encodeURIComponent(q)}` : '/shop')
    setMenuOpen(false)
  }

  const navLinks = [
    { to: '/', label: 'صفحه اصلی', end: true },
    { to: '/shop', label: 'فروشگاه' },
    { to: '/blog', label: 'بلاگ' },
    { to: '/about', label: 'درباره ما' },
    { to: '/contact', label: 'تماس با ما' },
  ]

  return (
    <header className="site-header">
      <div className="container header-top">
        <Link to="/" className="header-logo" aria-label="صفحه اصلی imoon">
          <Logo />
        </Link>

        <form className="header-search" role="search" onSubmit={submitSearch}>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="جستجوی محصول، برند، دسته‌بندی…"
            aria-label="جستجوی محصول"
          />
          <button type="submit" aria-label="جستجو">
            <Icon name="search" size={20} />
          </button>
        </form>

        <div className="header-actions">
          <Link to="/favorites" className="icon-btn" aria-label={`علاقه‌مندی‌ها (${favorites.length})`}>
            <Icon name="heart" size={22} />
            {favorites.length > 0 && <span className="badge">{favorites.length}</span>}
          </Link>
          <Link to="/cart" className="icon-btn" aria-label={`سبد خرید (${cartCount})`}>
            <Icon name="cart" size={22} />
            {cartCount > 0 && <span className="badge">{cartCount}</span>}
          </Link>
          <Link to="/profile" className="icon-btn" aria-label={user ? `حساب کاربری ${user.name}` : 'ورود / ثبت نام'}>
            <Icon name="user" size={22} />
          </Link>
          <button
            className="icon-btn menu-toggle"
            aria-label={menuOpen ? 'بستن منو' : 'باز کردن منو'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} size={24} />
          </button>
        </div>
      </div>

      <nav className={`header-nav ${menuOpen ? 'open' : ''}`} aria-label="منوی اصلی">
        <div className="container nav-inner">
          <ul>
            {navLinks.map((l) => (
              <li key={l.to}>
                <NavLink to={l.to} end={l.end} onClick={() => setMenuOpen(false)}>
                  {l.label}
                </NavLink>
              </li>
            ))}
            <li className="nav-divider" aria-hidden="true" />
            {CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
              <li key={c.id}>
                <NavLink to={`/shop?category=${c.id}`} onClick={() => setMenuOpen(false)}>
                  {c.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  )
}
