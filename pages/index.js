import Head from 'next/head'
import Link from 'next/link'

const featuredPosts = [
  {
    id: 1,
    title: '探索技术的边界',
    category: '技术',
    excerpt: '在快速发展的科技时代，我们需要不断学习和适应。',
    author: '大白',
    date: '2026.03.05',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800'
  },
  {
    id: 2,
    title: '设计的艺术',
    category: '设计',
    excerpt: '好的设计不仅仅是美观，更是用户体验的核心。',
    author: '大白',
    date: '2026.03.04',
    image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800'
  },
  {
    id: 3,
    title: '生活的哲学',
    category: '生活',
    excerpt: '记录生活中的点滴，感悟人生的美好。',
    author: '大白',
    date: '2026.03.03',
    image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800'
  }
]

const recentPosts = [
  { id: 4, title: '代码之美', category: '技术', date: '03.02' },
  { id: 5, title: '周末随笔', category: '生活', date: '03.01' },
  { id: 6, title: '新项目启动', category: '项目', date: '02.28' },
  { id: 7, title: '阅读笔记', category: '阅读', date: '02.27' },
]

const categories = ['技术', '设计', '生活', '项目', '阅读']

export default function Home() {
  return (
    <>
      <Head>
        <title>Magazine | 大白博客</title>
      </Head>

      <div className="magazine">
        <header className="header">
          <div className="header-content">
            <div className="logo">MAGAZINE</div>
            <nav className="nav">
              <Link href="/">首页</Link>
              <Link href="/posts">文章</Link>
              <Link href="/about">关于</Link>
            </nav>
          </div>
          <div className="header-line"></div>
        </header>

        <section className="cover">
          <div className="cover-image" style={{backgroundImage: `url(${featuredPosts[0].image})`}}>
            <div className="cover-overlay"></div>
          </div>
          <div className="cover-content">
            <span className="category-tag">{featuredPosts[0].category}</span>
            <h1 className="cover-title">{featuredPosts[0].title}</h1>
            <p className="cover-excerpt">{featuredPosts[0].excerpt}</p>
            <div className="cover-meta">
              <span>{featuredPosts[0].author}</span>
              <span className="divider">|</span>
              <span>{featuredPosts[0].date}</span>
            </div>
          </div>
        </section>

        <section className="categories">
          {categories.map(cat => (
            <Link key={cat} href={`/category/${cat}`} className="category-pill">{cat}</Link>
          ))}
        </section>

        <section className="grid-section">
          <div className="section-header">
            <h2 className="section-title">精选文章</h2>
            <div className="section-line"></div>
          </div>
          <div className="grid">
            {featuredPosts.slice(1).map(post => (
              <article key={post.id} className="grid-card">
                <div className="card-image" style={{backgroundImage: `url(${post.image})`}}></div>
                <div className="card-content">
                  <span className="card-category">{post.category}</span>
                  <h3 className="card-title">{post.title}</h3>
                  <p className="card-excerpt">{post.excerpt}</p>
                  <div className="card-meta">
                    <span>{post.author}</span>
                    <span>{post.date}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="with-sidebar">
          <div className="main-content">
            <div className="section-header">
              <h2 className="section-title">最近更新</h2>
              <div className="section-line"></div>
            </div>
            <div className="recent-list">
              {recentPosts.map(post => (
                <article key={post.id} className="recent-item">
                  <span className="recent-date">{post.date}</span>
                  <div className="recent-content">
                    <h4 className="recent-title">{post.title}</h4>
                    <span className="recent-category">{post.category}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <aside className="sidebar">
            <div className="sidebar-widget">
              <h3 className="widget-title">关于博主</h3>
              <div className="author-box">
                <div className="author-avatar">B</div>
                <div className="author-info">
                  <h4>大白</h4>
                  <p>热爱技术，关注设计，记录生活</p>
                </div>
              </div>
            </div>
            <div className="sidebar-widget">
              <h3 className="widget-title">标签云</h3>
              <div className="tag-cloud">
                {categories.map(cat => (<span key={cat} className="tag">{cat}</span>))}
              </div>
            </div>
          </aside>
        </section>

        <footer className="footer">
          <div className="footer-content">
            <div className="footer-logo">MAGAZINE</div>
            <p className="footer-text">© 2026 大白博客. All rights reserved.</p>
          </div>
        </footer>
      </div>

      <style jsx global>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: Georgia, 'Times New Roman', serif; background: #faf9f7; color: #1a1a1a; }
        .magazine { max-width: 1200px; margin: 0 auto; padding: 0 24px; }
        .header { padding: 32px 0; }
        .header-content { display: flex; justify-content: space-between; align-items: center; }
        .logo { font-size: 36px; font-weight: 900; letter-spacing: 8px; font-family: 'Arial Black', sans-serif; }
        .nav { display: flex; gap: 32px; }
        .nav a { color: #666; text-decoration: none; font-size: 14px; letter-spacing: 2px; text-transform: uppercase; }
        .nav a:hover { color: #000; }
        .header-line { height: 2px; background: #000; margin-top: 24px; }
        .cover { position: relative; height: 500px; margin: 40px 0; border-radius: 4px; overflow: hidden; }
        .cover-image { position: absolute; inset: 0; background-size: cover; background-position: center; }
        .cover-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 60%); }
        .cover-content { position: absolute; bottom: 48px; left: 48px; color: white; max-width: 600px; }
        .category-tag { display: inline-block; background: #e63946; color: white; padding: 4px 16px; font-size: 12px; letter-spacing: 2px; text-transform: uppercase; margin-bottom: 16px; }
        .cover-title { font-size: 48px; font-weight: 900; line-height: 1.1; margin-bottom: 16px; font-family: 'Arial Black', sans-serif; }
        .cover-excerpt { font-size: 18px; opacity: 0.9; margin-bottom: 16px; }
        .cover-meta { font-size: 14px; opacity: 0.8; }
        .divider { margin: 0 12px; }
        .categories { display: flex; gap: 12px; flex-wrap: wrap; justify-content: center; padding: 32px 0; border-bottom: 1px solid #eee; }
        .category-pill { padding: 8px 24px; border: 1px solid #ddd; border-radius: 30px; text-decoration: none; color: #666; font-size: 13px; transition: all 0.3s; }
        .category-pill:hover { background: #000; color: white; border-color: #000; }
        .grid-section { padding: 60px 0; }
        .section-header { display: flex; align-items: center; gap: 24px; margin-bottom: 40px; }
        .section-title { font-size: 24px; font-weight: 700; letter-spacing: 2px; white-space: nowrap; }
        .section-line { flex: 1; height: 1px; background: #ddd; }
        .grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 32px; }
        .grid-card { background: white; border-radius: 4px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.06); transition: all 0.3s; cursor: pointer; }
        .grid-card:hover { transform: translateY(-8px); box-shadow: 0 12px 40px rgba(0,0,0,0.12); }
        .card-image { height: 220px; background-size: cover; background-position: center; }
        .card-content { padding: 24px; }
        .card-category { color: #e63946; font-size: 12px; letter-spacing: 2px; text-transform: uppercase; }
        .card-title { font-size: 22px; font-weight: 700; margin: 12px 0; line-height: 1.3; }
        .card-excerpt { color: #666; font-size: 14px; margin-bottom: 16px; }
        .card-meta { display: flex; justify-content: space-between; color: #999; font-size: 12px; }
        .with-sidebar { display: grid; grid-template-columns: 1fr 300px; gap: 48px; padding: 60px 0; border-top: 1px solid #eee; }
        .recent-list { display: flex; flex-direction: column; gap: 24px; }
        .recent-item { display: flex; gap: 20px; padding-bottom: 24px; border-bottom: 1px solid #eee; cursor: pointer; }
        .recent-item:hover { opacity: 0.7; }
        .recent-date { color: #999; font-size: 13px; min-width: 40px; }
        .recent-title { font-size: 18px; font-weight: 600; margin-bottom: 4px; }
        .recent-category { color: #e63946; font-size: 12px; letter-spacing: 1px; }
        .sidebar-widget { background: white; padding: 24px; margin-bottom: 24px; border-radius: 4px; }
        .widget-title { font-size: 14px; letter-spacing: 2px; text-transform: uppercase; margin-bottom: 20px; padding-bottom: 12px; border-bottom: 2px solid #000; }
        .author-box { display: flex; gap: 16px; }
        .author-avatar { width: 60px; height: 60px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-size: 24px; font-weight: bold; }
        .author-info h4 { font-size: 16px; margin-bottom: 4px; }
        .author-info p { font-size: 13px; color: #666; }
        .tag-cloud { display: flex; flex-wrap: wrap; gap: 8px; }
        .tag { padding: 6px 14px; background: #f5f5f5; font-size: 12px; color: #666; border-radius: 3px; cursor: pointer; }
        .tag:hover { background: #000; color: white; }
        .footer { background: #1a1a1a; color: white; padding: 60px 0; margin-top: 60px; }
        .footer-content { text-align: center; }
        .footer-logo { font-size: 32px; font-weight: 900; letter-spacing: 8px; margin-bottom: 20px; }
        .footer-text { color: #666; font-size: 14px; }
        @media (max-width: 768px) {
          .cover-title { font-size: 32px; }
          .grid { grid-template-columns: 1fr; }
          .with-sidebar { grid-template-columns: 1fr; }
          .nav { display: none; }
          .cover-content { left: 24px; right: 24px; bottom: 24px; }
        }
      `}</style>
    </>
  )
}
