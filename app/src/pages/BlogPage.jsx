import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import { POSTS } from '../data/posts.js'

function fa(n) {
  return n.toLocaleString('fa-IR')
}

export default function BlogPage() {
  return (
    <div className="section container">
      <h1 className="page-title">بلاگ imoon</h1>
      <p className="lead">راهنمای خرید، رسالت‌های ترکی و نکته‌های نگهداری محصولات.</p>
      <div className="post-grid">
        {POSTS.map((post) => (
          <Link key={post.slug} to={`/blog/${post.slug}`} className="post-card">
            <span className="post-meta">
              {post.date} · {fa(post.readMinutes)} دقیقه مطالعه
            </span>
            <h2>{post.title}</h2>
            <p>{post.excerpt}</p>
            <span className="post-cta">
              ادامه مطلب <Icon name="arrowLeft" size={15} />
            </span>
          </Link>
        ))}
      </div>
    </div>
  )
}
