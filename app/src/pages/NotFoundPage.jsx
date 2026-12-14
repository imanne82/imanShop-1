import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'

export default function NotFoundPage() {
  return (
    <div className="section container empty-state">
      <span className="nf-code">۴۰۴</span>
      <h1>صفحه پیدا نشد</h1>
      <p>آدرس واردشده وجود ندارد یا جابه‌جا شده است.</p>
      <div className="empty-actions">
        <Link to="/" className="btn btn-primary">
          <Icon name="home" size={17} /> صفحه اصلی
        </Link>
        <Link to="/shop" className="btn btn-ghost">
          فروشگاه
        </Link>
      </div>
    </div>
  )
}
