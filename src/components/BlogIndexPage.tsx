"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { blogPosts } from "@/lib/blogPosts";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/#calculators", label: "Calculators" },
  { href: "/blog", label: "Blog" },
  { href: "/faq", label: "FAQ" },
];

const FOOTER_LINK_GROUPS = [
  {
    title: "Calculators",
    links: [
      { href: "/#calculators", label: "Tip Calculator" },
      { href: "/#calculators", label: "Tax Calculator" },
      { href: "/#calculators", label: "Percentage Calculator" },
      { href: "/date-calculate", label: "Date Calculator" },
    ],
  },
  {
    title: "Resources",
    links: [
      { href: "/blog", label: "Articles & Guides" },
      { href: "/faq", label: "FAQ" },
      { href: "/about", label: "About Us" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms of Service" },
      { href: "/services", label: "Services" },
    ],
  },
];

export default function BlogIndexPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <>
      <header className="header">
        <div className="container">
          <div className="header-content">
            <div className="header-left">
              <div className="logo">
                <svg className="logo-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="4" y="2" width="16" height="20" rx="2"></rect>
                  <line x1="8" y1="6" x2="16" y2="6"></line>
                  <line x1="8" y1="10" x2="16" y2="10"></line>
                  <line x1="8" y1="14" x2="16" y2="14"></line>
                  <line x1="8" y1="18" x2="12" y2="18"></line>
                </svg>
                <span className="logo-text">calculatewell.com</span>
              </div>
              <div className="privacy-badge">
                <svg className="shield-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                </svg>
                <span className="privacy-text">Privacy-First</span>
              </div>
            </div>

            <nav className="nav-desktop">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`nav-link ${item.href === "/blog" ? "blog-nav-active" : ""}`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <button
              type="button"
              className="mobile-menu-btn"
              aria-expanded={mobileNavOpen}
              onClick={() => setMobileNavOpen((prev) => !prev)}
            >
              <svg className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            </button>
          </div>

          <div className={`nav-mobile ${mobileNavOpen ? "active" : ""}`}>
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="nav-link-mobile"
                onClick={() => setMobileNavOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </header>

      <section className="hero blog-hero">
        <div className="container">
          <div className="hero-content blog-hero-content">
            <div className="hero-badge">
              <svg className="sparkles-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z"></path>
                <path d="M19 12l1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3z"></path>
              </svg>
              <span>Calculation Guides & Editorial Library</span>
            </div>

            <h1 className="hero-title">
              Better Math Habits,
              <span className="highlight"> Practical Explanations</span>
            </h1>

            <p className="hero-description">
              Explore article-style walkthroughs for percentages, discounts, dates, averages, loans, and other
              everyday calculations. Each guide is written to match the clear, privacy-first tone of the main site.
            </p>

            <div className="blog-hero-actions">
              <Link href="/#calculators" className="blog-action primary">
                Open Calculators
              </Link>
              <a href="#blog-library" className="blog-action secondary">
                Browse Articles
              </a>
            </div>

            <div className="blog-metrics">
              <div className="blog-metric">
                <strong>{blogPosts.length}</strong>
                <span>Guides live</span>
              </div>
              <div className="blog-metric">
                <strong>0</strong>
                <span>Paywalls</span>
              </div>
              <div className="blog-metric">
                <strong>100%</strong>
                <span>Readable on mobile</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="blog-library" className="articles-section blog-library-section">
        <div className="container">
          <div className="section-header blog-section-header">
            <h2 className="section-title">Blog Library</h2>
            <p className="section-description">
              Tap into longer-form explainers without leaving the site design language you already see on the
              calculator home page.
            </p>
          </div>

          <div className="blog-grid">
            {blogPosts.map((post, index) => {
              const isOpen = openIndex === index;

              return (
                <article className={`blog-post-card ${isOpen ? "active" : ""}`} key={post.slug}>
                  <div className="blog-post-media">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="blog-post-image"
                      sizes="(max-width: 767px) 100vw, (max-width: 1199px) 80vw, 50vw"
                      priority={index < 2}
                    />
                  </div>

                  <div className="blog-post-content">
                    <div className="blog-post-meta">
                      <span className="blog-post-tag">Guide {String(index + 1).padStart(2, "0")}</span>
                      <span className="blog-post-state">{isOpen ? "Open" : `${post.readingMinutes} min read`}</span>
                    </div>

                    <h2 className="blog-post-title">
                      <Link href={`/blog/${post.slug}`} className="blog-post-title-link">
                        {post.title}
                      </Link>
                    </h2>
                    <p className="blog-post-summary">{post.summary}</p>

                    <div className="blog-post-actions">
                      <button
                        type="button"
                        className={`blog-post-toggle ${isOpen ? "active" : ""}`}
                        onClick={() => setOpenIndex(isOpen ? null : index)}
                      >
                        {isOpen ? "Hide Preview" : "Preview Here"}
                      </button>
                      <Link href={`/blog/${post.slug}`} className="blog-post-link">
                        Open Article Page
                      </Link>
                    </div>

                    {isOpen ? <div className="blog-post-body blog-richtext">{post.content}</div> : null}
                  </div>
                </article>
              );
            })}
          </div>

          <div className="recommended-widget blog-widget">
            <div className="widget-content">
              <h3 className="widget-title">📚 Continue Exploring</h3>
              <div className="widget-links">
                <Link href="/#calculators" className="widget-link">
                  <span>Return to the everyday calculator workspace</span>
                  <svg className="arrow-small" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </Link>
                <Link href="/faq" className="widget-link">
                  <span>Read common questions about the tools and content</span>
                  <svg className="arrow-small" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="logo">
                <svg className="logo-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="4" y="2" width="16" height="20" rx="2"></rect>
                  <line x1="8" y1="6" x2="16" y2="6"></line>
                  <line x1="8" y1="10" x2="16" y2="10"></line>
                  <line x1="8" y1="14" x2="16" y2="14"></line>
                  <line x1="8" y1="18" x2="12" y2="18"></line>
                </svg>
                <span className="logo-text">calculatewell.com</span>
              </div>
              <p className="footer-description">
                Long-form explanations for everyday math, styled to match the calculator experience.
              </p>
            </div>

            {FOOTER_LINK_GROUPS.map((group) => (
              <div className="footer-section" key={group.title}>
                <h3 className="footer-heading">{group.title}</h3>
                <ul className="footer-links">
                  {group.links.map((link) => (
                    <li key={link.href + link.label}>
                      <Link href={link.href}>{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="footer-bottom">
            <p className="copyright">© 2026 calculatewell.com. All rights reserved.</p>
            <p className="tagline">Made with ❤️ for everyday calculations</p>
          </div>
        </div>
      </footer>
    </>
  );
}
