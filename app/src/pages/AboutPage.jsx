import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'

export default function AboutPage() {
  return (
    <div className="section container prose-page">
      <h1 className="page-title">درباره imoon</h1>
      <p className="lead">
        imoon از یک سوال ساده شروع شد: چطور می‌توان طعم واقعی ترکیه را، بدون سفر و بدون نگرانی از
        اصالت کالا، به خانه‌های ایرانی رساند؟
      </p>
      <h2>مسیر ما</h2>
      <p>
        ما مستقیماً با تولیدکنندگان و برندهای معتبر ترکیه — از قنادی‌های اصیل استانبول تا باغات
        چای کارادنیز — کار می‌کنیم. هر محصول پیش از ارسال از نظر تاریخ تولید، بسته‌بندی و کیفیت
        بررسی می‌شود و با فاکتور رسمی به دست شما می‌رسد.
      </p>
      <h2>چرا imoon؟</h2>
      <ul className="check-list">
        <li>
          <Icon name="check" size={18} /> ضمانت اصالت کالا و بازگشت ۷ روزه
        </li>
        <li>
          <Icon name="check" size={18} /> ارسال سریع با بسته‌بندی محافظت‌شده
        </li>
        <li>
          <Icon name="check" size={18} /> پشتیبانی واقعی؛ نه ربات، انسان
        </li>
        <li>
          <Icon name="check" size={18} /> قیمت منصفانه بدون واسطه اضافه
        </li>
      </ul>
      <div className="empty-actions">
        <Link to="/shop" className="btn btn-primary">
          مشاهده محصولات
        </Link>
        <Link to="/contact" className="btn btn-ghost">
          تماس با ما
        </Link>
      </div>
    </div>
  )
}
