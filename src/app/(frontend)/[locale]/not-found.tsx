import Link from 'next/link'

// Rendered inside the locale layout; language detected from the URL on the client is not
// available here, so the message is shown in both languages.
export default function NotFound() {
  return (
    <section className="hero hero--text">
      <div className="hero__content container">
        <p className="eyebrow">404</p>
        <h1 className="hero__title">Page not found · 页面未找到</h1>
        <p className="hero__sub">
          The page you are looking for may have moved or no longer exists.
          <br />
          您访问的页面可能已移动或不存在。
        </p>
        <div className="link-row">
          <Link href="/en" className="btn btn-button">
            Home
          </Link>
          <Link href="/zh" className="btn btn-outline">
            首页
          </Link>
        </div>
      </div>
    </section>
  )
}
