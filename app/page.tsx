"use client";

import { useEffect, useState } from "react";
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
const heroVisuals = [
  { image: "photo-1470770841072-f978cf4d019e", alt: "A quiet mountain lake beneath a soft sky", title: "Somewhere along the way", note: "JOURNEYS / LANDSCAPE" },
  { image: "photo-1513364776144-60967b0f800f", alt: "An artist's studio and working materials", title: "Things in progress", note: "CREATIONS / STUDIO" },
  { image: "photo-1577083552431-6e5fd01aa342", alt: "An art museum gallery", title: "A room for looking", note: "COLLECTIONS / ART" },
];
const photo = (id: string, width = 1400) => `https://images.unsplash.com/${id}?auto=format&fit=max&w=${width}&q=85`;

export default function Home() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((items) => {
      items.forEach((item) => {
        if (item.isIntersecting) {
          item.target.classList.add("is-visible");
          observer.unobserve(item.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (lightbox === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightbox(null);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [lightbox]);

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

      <section className="hero-editorial" aria-label="Introduction">
        <div className="hero-topline" data-reveal>
          <span>AN ONGOING PERSONAL ARCHIVE</span>
          <span>VOL. 01 — 2026</span>
        </div>
        <div className="hero-editorial-grid">
          <div className="hero-main-visual" data-reveal>
            <button className="hero-image-button hero-image-primary" onClick={() => setLightbox(0)} aria-label="Enlarge the landscape photograph">
              <Image className="hero-editorial-image" src={photo(heroVisuals[0].image, 1800)} alt={heroVisuals[0].alt} width={1800} height={1200} priority unoptimized />
              <span className="hero-hover-caption"><span>{heroVisuals[0].title}</span><span>{heroVisuals[0].note}</span></span>
              <span className="hero-image-index">01 / 03</span>
            </button>
            <div className="hero-main-foot">
              <span>FIG. 01</span>
              <span>A VIEW FROM THE JOURNEY</span>
            </div>
          </div>

          <div className="hero-editorial-side">
            <div className="hero-heading-block" data-reveal>
              <span className="hero-kicker">NOTES, IMAGES &amp; FRAGMENTS</span>
              <h1>A collection<br />of things<br /><em>along the way.</em></h1>
              <p>一个持续生长的个人出版物。关于创作、旅行、收藏与观看，也关于那些在途中遇见、值得留下的事物。</p>
              <Link className="text-link" href="/about">A LITTLE ABOUT THIS PLACE ↗</Link>
            </div>
            <button className="hero-image-button hero-image-secondary" onClick={() => setLightbox(1)} aria-label="Enlarge the studio photograph" data-reveal>
              <Image className="hero-editorial-image" src={photo(heroVisuals[1].image, 900)} alt={heroVisuals[1].alt} width={900} height={700} unoptimized />
              <span className="hero-hover-caption"><span>{heroVisuals[1].title}</span><span>{heroVisuals[1].note}</span></span>
              <span className="hero-image-index">02 / 03</span>
            </button>
            <div className="hero-side-note" data-reveal>
              <span>COLLECTING THE ORDINARY</span>
              <span>慢慢记录，持续更新。</span>
            </div>
          </div>
        </div>
        <div className="hero-bottom-visual" data-reveal>
          <button className="hero-image-button hero-image-tertiary" onClick={() => setLightbox(2)} aria-label="Enlarge the museum photograph">
            <Image className="hero-editorial-image" src={photo(heroVisuals[2].image, 1000)} alt={heroVisuals[2].alt} width={1000} height={700} unoptimized />
            <span className="hero-hover-caption"><span>{heroVisuals[2].title}</span><span>{heroVisuals[2].note}</span></span>
            <span className="hero-image-index">03 / 03</span>
          </button>
          <p>Places, objects and passing thoughts.<br />A small record of what stays.</p>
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

      {lightbox !== null && (
        <div className="hero-lightbox" role="dialog" aria-modal="true" aria-label="Image preview" onClick={() => setLightbox(null)}>
          <button className="lightbox-close" onClick={() => setLightbox(null)} aria-label="Close image preview">CLOSE ×</button>
          <div className="lightbox-content" onClick={(event) => event.stopPropagation()}>
            <Image src={photo(heroVisuals[lightbox].image, 2200)} alt={heroVisuals[lightbox].alt} width={2200} height={1500} unoptimized />
            <div className="lightbox-caption"><span>{heroVisuals[lightbox].title}</span><span>{heroVisuals[lightbox].note}</span></div>
          </div>
        </div>
      )}
    </main>
  );
}
