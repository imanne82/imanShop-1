import { NavLink } from 'react-router-dom'
import Icon from './Icon.jsx'
import { useStore } from '../context/StoreContext.jsx'

/** Mobile-only fixed bottom navigation (خانه / دسته‌بندی‌ها / علاقه‌مندی / پروفایل). */
export default function BottomNav() {
  const { cartCount, favorites, user } = useStore()

  const items = [
    { to: '/', label: 'خانه', icon: 'home', end: true },
    { to: '/shop', label: 'دسته‌بندی‌ها', icon: 'grid' },
    { to: '/cart', label: 'سبد خرید', icon: 'cart', badge: cartCount },
    { to: '/favorites', label: 'علاقه‌مندی', icon: 'heart', badge: favorites.length },
    { to: '/profile', label: user ? user.name.split(' ')[0] : 'پروفایل', icon: 'user' },
  ]

  return (
    <nav className="bottom-nav" aria-label="ناوبری موبایل">
      {items.map((item) => (
        <NavLink key={item.to} to={item.to} end={item.end} className="bottom-nav-item">
          <span className="bottom-nav-icon">
            <Icon name={item.icon} size={22} />
            {item.badge > 0 && <span className="badge">{item.badge}</span>}
          </span>
          <span className="bottom-nav-label">{item.label}</span>
        </NavLink>
      ))}
    </nav>
  )
}
