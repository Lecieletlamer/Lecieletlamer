import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

const sections: Record<string, { number: string; title: string; description: string; intro: string; items: { title: string; detail: string; image: string }[] }> = {
  creations: {
    number: "01", title: "CREATIONS",
    description: "原创作品、视觉实验与持续进行中的创作。收集灵感，也记录作品逐渐成形的过程。",
    intro: "Works, experiments and ongoing projects.",
    items: [
      { title: "Fragments of a visual diary", detail: "Illustration / 2026", image: "photo-1513364776144-60967b0f800f" },
      { title: "Studies in form and colour", detail: "Process & Studies / 2026", image: "photo-1513475382585-d06e58bcb0e0" },
      { title: "Objects from an imagined place", detail: "Creative Project / 2025", image: "photo-1541961017774-22349e4a1262" },
      { title: "A small collection of drawings", detail: "Illustration / 2025", image: "photo-1513364776144-60967b0f800f" },
    ],
  },
  journeys: {
    number: "02", title: "JOURNEYS",
    description: "关于去过的地方。目的地、路线、照片与旅行笔记，也包括在城市中行走时留下的观察。",
    intro: "Places, routes and notes from elsewhere.",
    items: [
      { title: "Across the Pamir Plateau", detail: "Xinjiang, China / September 2026", image: "photo-1464822759023-fed622ff2c3b" },
      { title: "The quiet blue of Sayram Lake", detail: "Xinjiang, China / September 2026", image: "photo-1470770841072-f978cf4d019e" },
      { title: "Walking through the old city", detail: "Kashgar, China / September 2026", image: "photo-1519608487953-e999c86e7455" },
      { title: "A landscape in changing light", detail: "Travel Notes / 2025", image: "photo-1470252649378-9c29740c9fa8" },
    ],
  },
  collections: {
    number: "03", title: "COLLECTIONS",
    description: "博物馆、展览、艺术作品与历史物件。记录观看经验，也整理那些值得再次回望的收藏。",
    intro: "Museums, exhibitions, artworks and objects.",
    items: [
      { title: "Notes from the museum", detail: "Museum Journal / 2026", image: "photo-1577083552431-6e5fd01aa342" },
      { title: "Looking at art, slowly", detail: "Exhibition / 2026", image: "photo-1579783902614-a3fb3927b6a5" },
      { title: "The shape of remembered things", detail: "Objects & History / 2025", image: "photo-1578301978693-85fa9c0320b9" },
      { title: "A room full of quiet colours", detail: "Museum Journal / 2025", image: "photo-1577083552431-6e5fd01aa342" },
    ],
  },
  photograph: {
    number: "04", title: "PHOTOGRAPH",
    description: "以摄影为线索的视觉档案。关于光线、空间、时间，以及那些希望独立保存的画面。",
    intro: "Photographic notes and visual narratives.",
    items: [
      { title: "Where the mountains meet the sky", detail: "Landscape / 2026", image: "photo-1464822759023-fed622ff2c3b" },
      { title: "The colour of a passing season", detail: "Nature / 2026", image: "photo-1470252649378-9c29740c9fa8" },
      { title: "A study of distance", detail: "Travel / 2025", image: "photo-1470770841072-f978cf4d019e" },
      { title: "An afternoon, held still", detail: "Everyday / 2025", image: "photo-1441974231531-c6227db76b6e" },
    ],
  },
};
const photo = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=85`;

export function generateStaticParams() {
  return Object.keys(sections).map((section) => ({ section }));
}

export default async function SectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  const data = sections[section];
  if (!data) notFound();

  return (
    <main className="site-shell">
      <header className="site-header">
        <Link className="wordmark" href="/">Lecieletlamer</Link>
        <div className="header-right"><nav className="main-nav" aria-label="Main navigation">
          {Object.entries(sections).map(([slug, item]) => <Link key={slug} href={`/${slug}`}>{item.title}</Link>)}
        </nav><details className="mobile-menu"><summary>MENU +</summary><div className="mobile-menu-panel">{Object.entries(sections).map(([slug, item]) => <Link key={slug} href={`/${slug}`}>{item.number} / {item.title}</Link>)}</div></details><Link className="search-link" href="/">HOME ↗</Link></div>
      </header>
      <section className="page-intro">
        <div><div className="page-kicker">{data.number} / THE ARCHIVE</div><h1 className="page-title">{data.title}</h1></div>
        <div><p className="page-description">{data.description}</p><p className="eyebrow" style={{ marginTop: 22 }}>{data.intro}</p></div>
      </section>
      <section className="archive-grid">
        {data.items.map((item) => (
          <Link className="archive-card" href={section === "collections" ? "/collections/example" : "#"} key={item.title}>
            <Image src={photo(item.image)} alt={item.title} width={1400} height={1000} unoptimized />
            <h2>{item.title}</h2><p>{item.detail}</p>
          </Link>
        ))}
      </section>
      <footer className="site-footer">
        <div className="footer-left"><Link className="wordmark" href="/">Lecieletlamer</Link><span>AN INDEPENDENT PERSONAL PUBLICATION</span></div>
        <div className="footer-right"><Link href="/about">ABOUT</Link><span>© 2026</span></div>
      </footer>
    </main>
  );
}
