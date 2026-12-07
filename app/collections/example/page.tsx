import Image from "next/image";
import Link from "next/link";

const images = [
  "photo-1577083552431-6e5fd01aa342",
  "photo-1579783902614-a3fb3927b6a5",
  "photo-1578301978693-85fa9c0320b9",
  "photo-1577083552431-6e5fd01aa342",
];
const photo = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=85`;

export default function CollectionExample() {
  return (
    <main className="site-shell">
      <header className="site-header">
        <Link className="wordmark" href="/">Lecieletlamer</Link>
        <div className="header-right"><nav className="main-nav" aria-label="Main navigation">
          <Link href="/creations">CREATIONS</Link><Link href="/journeys">JOURNEYS</Link><Link href="/collections">COLLECTIONS</Link><Link href="/photograph">PHOTOGRAPH</Link>
        </nav><details className="mobile-menu"><summary>MENU +</summary><div className="mobile-menu-panel"><Link href="/creations">01 / CREATIONS</Link><Link href="/journeys">02 / JOURNEYS</Link><Link href="/collections">03 / COLLECTIONS</Link><Link href="/photograph">04 / PHOTOGRAPH</Link></div></details></div>
      </header>
      <article className="article-wrap">
        <div className="article-heading">
          <div className="page-kicker">COLLECTIONS / MUSEUM JOURNAL / 2026</div>
          <h1>Notes from a quiet afternoon at the museum</h1>
          <p>一次关于观看的记录。展厅、作品与观众之间，存在着一些不容易被带走，却值得被记下来的瞬间。</p>
        </div>
        <Image className="article-hero" src={photo(images[0])} alt="Artworks displayed in a museum gallery" width={1400} height={900} priority unoptimized />
        <div className="article-body">
          <p>走进展厅时，最先注意到的并不是某一件具体的作品，而是空间本身。墙面、光线与作品之间保持着恰好的距离，观看因此变成一件需要慢下来的事情。</p>
          <p>我试着不急于寻找作品背后的解释，而是先停留在它呈现出来的形状、颜色和质地上。某些细节只有在站得足够久之后才会出现。</p>
          <h2>On looking, and looking again</h2>
          <p>博物馆里的时间似乎有另一种尺度。人们从一件作品走向另一件作品，也在不同的观看方式之间切换。记录并不意味着要把所有东西都带走，有时只需要留下几个准确的片段。</p>
          <p>以下是这次参观中拍下的部分展品与空间。作品资料将在后续整理中逐步补充。</p>
        </div>
        <div className="section-head"><span className="eyebrow">PHOTOGRAPHIC NOTES</span><span className="section-note">Selected views from the visit</span></div>
        <div className="article-gallery">
          {images.map((id, index) => <Image src={photo(id)} alt={`Museum photograph ${index + 1}`} key={id + index} width={1400} height={1000} unoptimized />)}
        </div>
      </article>
      <footer className="site-footer">
        <div className="footer-left"><Link className="wordmark" href="/">Lecieletlamer</Link><span>AN INDEPENDENT PERSONAL PUBLICATION</span></div>
        <div className="footer-right"><Link href="/collections">BACK TO COLLECTIONS</Link><span>© 2026</span></div>
      </footer>
    </main>
  );
}
