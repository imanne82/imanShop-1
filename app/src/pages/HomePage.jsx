import { Link } from 'react-router-dom'
import HeroSlider from '../components/HeroSlider.jsx'
import CategoryChips from '../components/CategoryChips.jsx'
import ProductCard from '../components/ProductCard.jsx'
import Icon from '../components/Icon.jsx'
import { PRODUCTS } from '../data/products.js'
import { POSTS } from '../data/posts.js'

function fa(n) {
  return n.toLocaleString('fa-IR')
}

const PERKS = [
  { icon: 'truck', title: 'ارسال سریع', text: 'پست پیشتاز به سراسر ایران' },
  { icon: 'shield', title: 'ضمانت اصالت', text: 'کالای اصل با فاکتور معتبر' },
  { icon: 'package', title: 'بسته‌بندی ایمن', text: 'محافظت کامل تا تحویل' },
  { icon: 'headset', title: 'پشتیبانی', text: 'پاسخ‌گویی در ساعات اداری' },
]

export default function HomePage() {
  const featured = PRODUCTS.filter((p) => p.featured)
  const discounted = PRODUCTS.filter((p) => p.discount > 0)

  return (
    <>
      <HeroSlider />

      <section className="section container">
        <CategoryChips />
      </section>

      <section className="section container">
        <div className="section-head">
          <h2>محصولات ویژه</h2>
          <Link to="/shop" className="section-more">
            مشاهده همه <Icon name="chevronLeft" size={16} />
          </Link>
        </div>
        <div className="product-grid">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="section container">
        <div className="section-head">
          <h2>تخفیف و از دست نده :)</h2>
          <Link to="/shop?discount=1" className="section-more">
            مشاهده همه <Icon name="chevronLeft" size={16} />
          </Link>
        </div>
        <div className="product-grid">
          {discounted.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="perks">
        <div className="container perks-grid">
          {PERKS.map((perk) => (
            <div key={perk.title} className="perk">
              <span className="perk-icon">
                <Icon name={perk.icon} size={26} />
              </span>
              <div>
                <strong>{perk.title}</strong>
                <p>{perk.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section container">
        <div className="section-head">
          <h2>از وبلاگ imoon</h2>
          <Link to="/blog" className="section-more">
            مشاهده همه <Icon name="chevronLeft" size={16} />
          </Link>
        </div>
        <div className="post-grid">
          {POSTS.map((post) => (
            <Link key={post.slug} to={`/blog/${post.slug}`} className="post-card">
              <span className="post-meta">
                {post.date} · {fa(post.readMinutes)} دقیقه مطالعه
              </span>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
              <span className="post-cta">
                ادامه مطلب <Icon name="arrowLeft" size={15} />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
