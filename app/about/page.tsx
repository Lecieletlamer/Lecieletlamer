import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="site-shell">
      <header className="site-header"><Link className="wordmark" href="/">Lecieletlamer</Link><Link className="search-link" href="/">← BACK HOME</Link></header>
      <section className="page-intro">
        <div><div className="page-kicker">A NOTE ABOUT THIS PLACE</div><h1 className="page-title">ABOUT</h1></div>
        <p className="page-description">Lecieletlamer 是一个独立的个人出版物，也是一个持续整理与更新的私人档案。这里收录创作、旅行、收藏观展与摄影，记录那些在日常和远行途中遇见的事物。</p>
      </section>
      <footer className="site-footer"><div className="footer-left"><Link className="wordmark" href="/">Lecieletlamer</Link><span>AN INDEPENDENT PERSONAL PUBLICATION</span></div><span className="footer-right">© 2026</span></footer>
    </main>
  );
}
