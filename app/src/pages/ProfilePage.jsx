import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import { useStore } from '../context/StoreContext.jsx'

function fa(n) {
  return n.toLocaleString('fa-IR')
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Mock auth (no backend): register/login validate input, session and orders
 * persist to localStorage via the store. The legacy registerUser.html was
 * a dead placeholder — this replaces it with a working flow.
 */
export default function ProfilePage() {
  const { user, login, logout, orders, favorites, cartCount, toast } = useStore()
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [errors, setErrors] = useState({})

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
    setErrors((e) => ({ ...e, [field]: undefined }))
  }

  function submit(e) {
    e.preventDefault()
    const next = {}
    if (mode === 'register' && form.name.trim().length < 2) next.name = 'نام را وارد کنید'
    if (!EMAIL_RE.test(form.email)) next.email = 'ایمیل معتبر نیست'
    if (form.password.length < 6) next.password = 'رمز عبور حداقل ۶ کاراکتر باشد'
    setErrors(next)
    if (Object.keys(next).length > 0) return

    login({ name: mode === 'register' ? form.name.trim() : form.email.split('@')[0], email: form.email })
    setForm({ name: '', email: '', password: '' })
  }

  if (user) {
    return (
      <div className="section container">
        <h1 className="page-title">حساب کاربری</h1>

        <div className="profile-card">
          <span className="comment-avatar big" aria-hidden="true">
            {user.name.trim().charAt(0)}
          </span>
          <div>
            <h2>{user.name}</h2>
            <p className="muted">{user.email}</p>
          </div>
          <button className="btn btn-ghost" onClick={logout}>
            <Icon name="logout" size={17} /> خروج
          </button>
        </div>

        <div className="stat-row">
          <div className="stat">
            <strong>{fa(orders.length)}</strong>
            <span>سفارش</span>
          </div>
          <div className="stat">
            <strong>{fa(favorites.length)}</strong>
            <span>علاقه‌مندی</span>
          </div>
          <div className="stat">
            <strong>{fa(cartCount)}</strong>
            <span>در سبد خرید</span>
          </div>
        </div>

        <section className="section" aria-labelledby="orders-title">
          <div className="section-head">
            <h2 id="orders-title">سفارش‌های من</h2>
          </div>
          {orders.length === 0 ? (
            <div className="empty-state compact">
              <Icon name="package" size={40} />
              <p>هنوز سفارشی ثبت نکرده‌اید.</p>
              <Link to="/shop" className="btn btn-primary">
                شروع خرید
              </Link>
            </div>
          ) : (
            <ul className="order-list">
              {orders.map((o) => (
                <li key={o.id} className="order-item">
                  <header>
                    <strong>{o.id}</strong>
                    <time>{o.date}</time>
                    <span className="order-status">ثبت شد</span>
                  </header>
                  <ul>
                    {o.items.map((it) => (
                      <li key={it.productId}>
                        {it.name} × {fa(it.qty)} — {fa(it.unit * it.qty)} تومان
                      </li>
                    ))}
                  </ul>
                  <footer>مبلغ نهایی: {fa(o.total)} تومان</footer>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    )
  }

  return (
    <div className="section container auth-wrap">
      <div className="auth-card">
        <h1>{mode === 'login' ? 'ورود به حساب' : 'ثبت نام'}</h1>
        <div className="auth-tabs" role="tablist">
          <button
            role="tab"
            aria-selected={mode === 'login'}
            className={mode === 'login' ? 'active' : ''}
            onClick={() => setMode('login')}
          >
            ورود
          </button>
          <button
            role="tab"
            aria-selected={mode === 'register'}
            className={mode === 'register' ? 'active' : ''}
            onClick={() => setMode('register')}
          >
            ثبت نام
          </button>
        </div>

        <form onSubmit={submit} noValidate>
          {mode === 'register' && (
            <label className="field">
              نام و نام خانوادگی
              <input
                type="text"
                value={form.name}
                onChange={(e) => update('name', e.target.value)}
                autoComplete="name"
                aria-invalid={!!errors.name}
              />
              {errors.name && <span className="field-error">{errors.name}</span>}
            </label>
          )}
          <label className="field">
            ایمیل
            <input
              type="email"
              dir="ltr"
              value={form.email}
              onChange={(e) => update('email', e.target.value)}
              autoComplete="email"
              aria-invalid={!!errors.email}
            />
            {errors.email && <span className="field-error">{errors.email}</span>}
          </label>
          <label className="field">
            رمز عبور
            <input
              type="password"
              dir="ltr"
              value={form.password}
              onChange={(e) => update('password', e.target.value)}
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              aria-invalid={!!errors.password}
            />
            {errors.password && <span className="field-error">{errors.password}</span>}
          </label>

          <button type="submit" className="btn btn-primary btn-block">
            {mode === 'login' ? 'ورود' : 'ساخت حساب'}
          </button>
          <p className="muted small">
            این نسخه نمایشی است؛ اطلاعات شما فقط در همین مرورگر ذخیره می‌شود.
          </p>
        </form>
        <button className="link-btn" onClick={() => toast('بازیابی رمز عبور به‌زودی فعال می‌شود')}>
          فراموشی رمز عبور؟
        </button>
      </div>
    </div>
  )
}
