import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import { useStore } from '../context/StoreContext.jsx'

function fa(n) {
  return n.toLocaleString('fa-IR')
}

export default function CartPage() {
  const { cartLines, cartTotal, setQty, removeFromCart, clearCart, user, placeOrder } = useStore()
  const [order, setOrder] = useState(null)
  const navigate = useNavigate()

  if (order) {
    return (
      <div className="section container empty-state">
        <span className="success-ring">
          <Icon name="check" size={36} />
        </span>
        <h1>سفارش شما ثبت شد</h1>
        <p>
          شماره پیگیری: <strong>{order.id}</strong>
          <br />
          مبلغ قابل پرداخت: {fa(order.total)} تومان (پرداخت در محل)
        </p>
        <div className="empty-actions">
          <button className="btn btn-primary" onClick={() => navigate('/profile')}>
            پیگیری سفارش در پروفایل
          </button>
          <Link to="/shop" className="btn btn-ghost">
            ادامه خرید
          </Link>
        </div>
      </div>
    )
  }

  if (cartLines.length === 0) {
    return (
      <div className="section container empty-state">
        <Icon name="cart" size={48} />
        <h1>سبد خرید شما خالی است</h1>
        <p>هنوز محصولی به سبد خرید اضافه نکرده‌اید.</p>
        <Link to="/shop" className="btn btn-primary">
          شروع خرید
        </Link>
      </div>
    )
  }

  function checkout() {
    if (!user) {
      navigate('/profile')
      return
    }
    const placed = placeOrder()
    if (placed) setOrder(placed)
  }

  return (
    <div className="section container">
      <h1 className="page-title">سبد خرید</h1>

      <div className="cart-layout">
        <ul className="cart-list">
          {cartLines.map((line) => (
            <li key={line.product.id} className="cart-item">
              <Link to={`/product/${line.product.id}`} className="cart-thumb">
                <img src={line.product.image} alt={line.product.name} width="90" height="90" />
              </Link>
              <div className="cart-info">
                <Link to={`/product/${line.product.id}`} className="cart-name">
                  {line.product.name}
                </Link>
                <span className="muted">{line.product.brand}</span>
                <div className="cart-price">
                  {fa(line.unit)} تومان
                  {line.product.discount > 0 && (
                    <span className="discount-note">٪{fa(line.product.discount)} تخفیف</span>
                  )}
                </div>
              </div>
              <div className="cart-controls">
                <div className="qty-stepper" aria-label={`تعداد ${line.product.name}`}>
                  <button
                    onClick={() => setQty(line.product.id, line.qty - 1)}
                    aria-label="کاهش تعداد"
                  >
                    <Icon name="minus" size={16} />
                  </button>
                  <span>{fa(line.qty)}</span>
                  <button
                    onClick={() => setQty(line.product.id, line.qty + 1)}
                    aria-label="افزایش تعداد"
                  >
                    <Icon name="plus" size={16} />
                  </button>
                </div>
                <strong className="line-total">{fa(line.lineTotal)} تومان</strong>
                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(line.product.id)}
                  aria-label={`حذف ${line.product.name} از سبد`}
                >
                  <Icon name="trash" size={18} />
                </button>
              </div>
            </li>
          ))}
        </ul>

        <aside className="cart-summary">
          <h2>خلاصه سفارش</h2>
          <dl>
            <div>
              <dt>تعداد کالاها</dt>
              <dd>{fa(cartLines.reduce((n, l) => n + l.qty, 0))} عدد</dd>
            </div>
            <div>
              <dt>قیمت کالاها</dt>
              <dd>{fa(cartTotal)} تومان</dd>
            </div>
            <div>
              <dt>هزینه ارسال</dt>
              <dd>رایگان</dd>
            </div>
            <div className="summary-total">
              <dt>مبلغ نهایی</dt>
              <dd>{fa(cartTotal)} تومان</dd>
            </div>
          </dl>
          <button className="btn btn-primary btn-block" onClick={checkout}>
            {user ? 'تسویه حساب' : 'ورود و تسویه حساب'}
            <Icon name="arrowLeft" size={17} />
          </button>
          {!user && <p className="muted small">برای ثبت سفارش ابتدا وارد حساب خود شوید.</p>}
          <button className="btn btn-ghost btn-block" onClick={clearCart}>
            خالی کردن سبد خرید
          </button>
        </aside>
      </div>
    </div>
  )
}
