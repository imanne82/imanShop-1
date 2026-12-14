import { Link, useParams } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import { getPost } from '../data/posts.js'

export default function BlogPostPage() {
  const { slug } = useParams()
  const post = getPost(slug)

  if (!post) {
    return (
      <div className="section container empty-state">
        <Icon name="package" size={44} />
        <h1>مقاله پیدا نشد</h1>
        <Link to="/blog" className="btn btn-primary">
          بازگشت به بلاگ
        </Link>
      </div>
    )
  }

  return (
    <article className="section container prose-page">
      <nav className="breadcrumb" aria-label="مسیر صفحه">
        <Link to="/">صفحه اصلی</Link>
        <Icon name="chevronLeft" size={14} />
        <Link to="/blog">بلاگ</Link>
        <Icon name="chevronLeft" size={14} />
        <span aria-current="page">{post.title}</span>
      </nav>
      <h1 className="page-title">{post.title}</h1>
      <p className="post-meta">{post.date}</p>
      {post.body.map((para, i) => (
        <p key={i}>{para}</p>
      ))}
      <div className="empty-actions">
        <Link to="/blog" className="btn btn-ghost">
          <Icon name="chevronRight" size={16} /> همه مقالات
        </Link>
        <Link to="/shop" className="btn btn-primary">
          مشاهده محصولات
        </Link>
      </div>
    </article>
  )
}
