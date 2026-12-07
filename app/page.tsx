import Image from "next/image";
import Link from "next/link";

const fields = [
  { number: "01", title: "CREATIONS", href: "/creations", image: "photo-1513364776144-60967b0f800f", alt: "Artist studio and materials" },
  { number: "02", title: "JOURNEYS", href: "/journeys", image: "photo-1470770841072-f978cf4d019e", alt: "Mountain landscape beside a lake" },
  { number: "03", title: "COLLECTIONS", href: "/collections", image: "photo-1577083552431-6e5fd01aa342", alt: "Art museum gallery" },
  { number: "04", title: "PHOTOGRAPH", href: "/photograph", image: "photo-1470252649378-9c29740c9fa8", alt: "Landscape photography" },
];
const entries = [
  { type: "JOURNEYS", title: "A few days along the edge of the mountains", date: "SEPTEMBER 2026", image: "photo-1464822759023-fed622ff2c3b" },
  { type: "COLLECTIONS", title: "Notes from a quiet afternoon at the museum", date: "AUGUST 2026", image: "photo-1577083552431-6e5fd01aa342" },
  { type: "CREATIONS", title: "Fragments, studies and things in progress", date: "JULY 2026", image: "photo-1513364776144-60967b0f800f" },
  { type: "PHOTOGRAPH", title: "Light changing over the open field", date: "JUNE 2026", image: "photo-1470252649378-9c29740c9fa8" },
];
const photo = (id: string, width = 1400) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

export default function Home() {
  return (
    <main className="site-shell">
      <header className="site-header">
        <Link className="wordmark" href="/">Lecieletlamer</Link>
        <div className="header-right">
          <nav className="main-nav" aria-label="Main navigation">
            {fields.map((field) => <Link key={field.number} href={field.href}>{field.title}</Link>)}
          </nav>
          <details className="mobile-menu"><summary>MENU +</summary><div className="mobile-menu-panel">{fields.map((field) => <Link key={field.number} href={field.href}>{field.number} / {field.title}</Link>)}</div></details>
          <a className="search-link" href="#selected">INDEX ↗</a>
        </div>
      </header>

      <section className="hero">
        <Image className="hero-image" src={photo("photo-1470770841072-f978cf4d019e", 2200)} alt="A wide mountain lake beneath a soft sky" width={2200} height={1400} priority unoptimized />
        <div className="hero-caption">
          <h1>A collection of things<br />along the way.</h1>
          <div className="hero-copy">
            <p>一个持续生长的个人出版物。关于创作、旅行、收藏与观看，也关于那些在途中遇见、值得留下的事物。</p>
            <Link className="text-link" href="/about">A LITTLE ABOUT THIS PLACE ↗</Link>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="section-head">
          <span className="eyebrow">FOUR FIELDS / CONTENTS</span>
          <span className="section-note">A personal archive, in progress</span>
        </div>
        <div className="fields-grid">
          {fields.map((field) => (
            <Link className="field-card" href={field.href} key={field.number}>
              <div className="field-image-wrap">
                <Image className="field-image" src={photo(field.image, 1200)} alt={field.alt} width={1200} height={900} unoptimized />
              </div>
              <div className="field-meta"><span className="field-title">{field.title}</span><span className="field-index">{field.number} / 04</span></div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-block" id="selected">
        <div className="section-head">
          <span className="eyebrow">SELECTED ENTRIES</span>
          <span className="section-note">Recently collected</span>
        </div>
        <div className="selected-list">
          {entries.map((entry) => (
            <Link className="entry" href={entry.type === "COLLECTIONS" ? "/collections/example" : `/${entry.type.toLowerCase()}`} key={entry.title}>
              <Image src={photo(entry.image, 420)} alt="" width={420} height={280} unoptimized />
              <div><div className="entry-type">{entry.type}</div><div className="entry-title">{entry.title}</div><div className="entry-date">{entry.date}</div></div>
            </Link>
          ))}
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-left"><Link className="wordmark" href="/">Lecieletlamer</Link><span>AN INDEPENDENT PERSONAL PUBLICATION</span></div>
        <div className="footer-right"><Link href="/about">ABOUT</Link><span>© 2026</span></div>
      </footer>
    </main>
  );
}
