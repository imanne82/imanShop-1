import { useState } from 'react'
import Icon from '../components/Icon.jsx'
import { useStore } from '../context/StoreContext.jsx'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function ContactPage() {
  const { toast } = useStore()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
    setErrors((e) => ({ ...e, [field]: undefined }))
  }

  function submit(e) {
    e.preventDefault()
    const next = {}
    if (form.name.trim().length < 2) next.name = 'نام را وارد کنید'
    if (!EMAIL_RE.test(form.email)) next.email = 'ایمیل معتبر نیست'
    if (form.message.trim().length < 10) next.message = 'پیام باید حداقل ۱۰ کاراکتر باشد'
    setErrors(next)
    if (Object.keys(next).length > 0) return

    toast('پیام شما ثبت شد؛ به‌زودی پاسخ می‌دهیم')
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <div className="section container contact-layout">
      <div>
        <h1 className="page-title">تماس با ما</h1>
        <p className="lead">سوال، پیشنهاد یا انتقادی دارید؟ بنویسید؛ در ساعات اداری پاسخ می‌دهیم.</p>
        <ul className="contact-info">
          <li>
            <Icon name="phone" size={20} />
            <div>
              <strong>تلفن</strong>
              <a href="tel:+989120000000" dir="ltr">
                0912-000-0000
              </a>
            </div>
          </li>
          <li>
            <Icon name="mail" size={20} />
            <div>
              <strong>ایمیل</strong>
              <a href="mailto:info@imoon.shop" dir="ltr">
                info@imoon.shop
              </a>
            </div>
          </li>
          <li>
            <Icon name="location" size={20} />
            <div>
              <strong>آدرس</strong>
              <span>تهران، ایران</span>
            </div>
          </li>
        </ul>
      </div>

      <form className="contact-form card" onSubmit={submit} noValidate>
        <label className="field">
          نام
          <input
            type="text"
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
            aria-invalid={!!errors.name}
          />
          {errors.name && <span className="field-error">{errors.name}</span>}
        </label>
        <label className="field">
          ایمیل
          <input
            type="email"
            dir="ltr"
            value={form.email}
            onChange={(e) => update('email', e.target.value)}
            aria-invalid={!!errors.email}
          />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </label>
        <label className="field">
          پیام
          <textarea
            rows={5}
            value={form.message}
            onChange={(e) => update('message', e.target.value)}
            aria-invalid={!!errors.message}
          />
          {errors.message && <span className="field-error">{errors.message}</span>}
        </label>
        <button type="submit" className="btn btn-primary btn-block">
          ارسال پیام
        </button>
      </form>
    </div>
  )
}
