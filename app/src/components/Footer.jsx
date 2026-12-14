import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import Logo from './Logo.jsx'
import { CATEGORIES } from '../data/products.js'

/**
 * Footer mirrors the design mockup: about blurb + trust badges,
 * quick links, categories, contact block, socials, copyright bar.
 * Every link resolves to a real route — no dead `href=""`.
 */
export default function Footer() {
  const quickLinks = [
    { to: '/', label: 'صفحه اصلی' },
    { to: '/about', label: 'درباره ما' },
    { to: '/contact', label: 'تماس با ما' },
    { to: '/blog', label: 'بلاگ' },
    { to: '/terms', label: 'قوانین و مقررات' },
  ]

  const categories = CATEGORIES.filter((c) => c.id !== 'all')

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo />
          <p>
            گروه فروشگاه imoon، با دنیای اصلی محصولات ترکیه همراه شماست؛ از شکلات و باقلوا تا چای و
            قهوه، همه با تضمین اصالت کالا و ارسال سریع به سراسر ایران.
          </p>
          <div className="trust-badges">
            <span className="trust-badge" title="دارای نماد اعتماد الکترونیکی">
              <Icon name="shield" size={20} /> نماد اعتماد
            </span>
            <span className="trust-badge" title="عضو اتحادیه کسب‌وکارهای مجازی">
              <Icon name="check" size={20} /> کسب‌وکار مجازی
            </span>
          </div>
        </div>

        <nav className="footer-col" aria-label="دسترسی سریع">
          <h3>دسترسی سریع</h3>
          <ul>
            {quickLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="footer-col" aria-label="دسته‌بندی‌ها">
          <h3>دسته‌بندی‌ها</h3>
          <ul>
            {categories.map((c) => (
              <li key={c.id}>
                <Link to={`/shop?category=${c.id}`}>{c.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-col footer-contact">
          <h3>ارتباط با ما</h3>
          <ul>
            <li>
              <a href="tel:+989120000000">
                <Icon name="phone" size={18} /> ۰۹۱۲-۰۰۰-۰۰۰۰
              </a>
            </li>
            <li>
              <a href="mailto:info@imoon.shop">
                <Icon name="mail" size={18} /> info@imoon.shop
              </a>
            </li>
            <li>
              <span>
                <Icon name="location" size={18} /> تهران، ایران
              </span>
            </li>
          </ul>
          <div className="socials">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="اینستاگرام">
              <Icon name="instagram" size={20} />
            </a>
            <a href="https://t.me" target="_blank" rel="noreferrer" aria-label="تلگرام">
              <Icon name="telegram" size={20} />
            </a>
            <a href="https://wa.me/989120000000" target="_blank" rel="noreferrer" aria-label="واتس‌اپ">
              <Icon name="whatsapp" size={20} />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          تمامی حقوق این سایت متعلق به imoon می‌باشد. توسعه‌یافته با React.
        </div>
      </div>
    </footer>
  )
}
