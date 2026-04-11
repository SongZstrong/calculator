import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { blogPosts, getBlogPostBySlug } from "@/lib/blogPosts";
import {
  ORGANIZATION,
  SITE_LANGUAGE,
  absoluteUrl,
  createBreadcrumbSchema,
  createPageMetadata,
} from "@/lib/site";

interface BlogArticlePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogArticlePageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: "Article Not Found",
    };
  }

  return createPageMetadata({
    title: post.title,
    description: post.description,
    keywords: post.keywords,
    path: `/blog/${post.slug}`,
    imagePath: post.image,
    type: "article",
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
  });
}

export default async function BlogArticlePage({ params }: BlogArticlePageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const canonical = absoluteUrl(`/blog/${post.slug}`);
  const image = absoluteUrl(post.image);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    url: canonical,
    headline: post.title,
    description: post.description,
    image,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    keywords: post.keywords.join(", "),
    articleSection: "Math Guides",
    inLanguage: SITE_LANGUAGE,
    isAccessibleForFree: true,
    timeRequired: `PT${post.readingMinutes}M`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonical,
    },
    author: {
      "@type": "Organization",
      name: ORGANIZATION.name,
      url: ORGANIZATION.url,
    },
    publisher: {
      "@type": "Organization",
      name: ORGANIZATION.name,
      url: ORGANIZATION.url,
    },
  };

  const breadcrumbSchema = createBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: post.title, path: `/blog/${post.slug}` },
  ]);

  return (
    <>
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbSchema} />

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
              <Link href="/" className="nav-link">
                Home
              </Link>
              <Link href="/#calculators" className="nav-link">
                Calculators
              </Link>
              <Link href="/blog" className="nav-link blog-nav-active">
                Blog
              </Link>
              <Link href="/faq" className="nav-link">
                FAQ
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <section className="hero blog-hero blog-article-hero">
        <div className="container">
          <div className="hero-content blog-hero-content">
            <div className="hero-badge">
              <svg className="sparkles-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z"></path>
                <path d="M19 12l1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3z"></path>
              </svg>
              <span>Blog Article</span>
            </div>
            <p className="blog-article-eyebrow">Math Guide / {post.readingMinutes} min read</p>
            <h1 className="hero-title">{post.title}</h1>
            <p className="hero-description">{post.description}</p>
            <div className="blog-hero-actions">
              <Link href="/blog" className="blog-action primary">
                Back to Blog
              </Link>
              <Link href="/#calculators" className="blog-action secondary">
                Open Calculators
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="articles-section blog-article-section">
        <div className="container">
          <div className="blog-article-shell">
            <article className="blog-article-main">
              <div className="blog-article-image-frame">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="blog-post-image"
                  sizes="(max-width: 1023px) 100vw, 70vw"
                  priority
                />
              </div>

              <div className="blog-article-card">
                <div className="blog-article-meta">
                  <span>Published {post.publishedAt}</span>
                  <span>Updated {post.updatedAt}</span>
                </div>
                <div className="blog-post-body blog-richtext blog-article-body">{post.content}</div>
              </div>
            </article>

            <aside className="blog-article-sidebar">
              <div className="scenario-card">
                <h3 className="scenario-title">Article Snapshot</h3>
                <p className="blog-post-summary">{post.summary}</p>
                <div className="blog-sidebar-stack">
                  <div className="blog-sidebar-chip">Slug: /blog/{post.slug}</div>
                  <div className="blog-sidebar-chip">Keywords: {post.keywords.slice(0, 2).join(", ")}</div>
                  <div className="blog-sidebar-chip">Reading time: {post.readingMinutes} minutes</div>
                </div>
              </div>

              <div className="scenario-card">
                <h3 className="scenario-title">Next Steps</h3>
                <div className="widget-links">
                  <Link href="/blog" className="widget-link">
                    <span>Browse more guides in the blog library</span>
                    <svg className="arrow-small" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </Link>
                  <Link href="/faq" className="widget-link">
                    <span>Read tool and calculation FAQs</span>
                    <svg className="arrow-small" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </Link>
                </div>
              </div>
            </aside>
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
                Practical calculator guides and clear, privacy-first math explanations.
              </p>
            </div>

            <div className="footer-section">
              <h3 className="footer-heading">Explore</h3>
              <ul className="footer-links">
                <li>
                  <Link href="/blog">Blog</Link>
                </li>
                <li>
                  <Link href="/#calculators">Calculators</Link>
                </li>
                <li>
                  <Link href="/faq">FAQ</Link>
                </li>
              </ul>
            </div>

            <div className="footer-section">
              <h3 className="footer-heading">Company</h3>
              <ul className="footer-links">
                <li>
                  <Link href="/about">About Us</Link>
                </li>
                <li>
                  <Link href="/contact">Contact</Link>
                </li>
                <li>
                  <Link href="/services">Services</Link>
                </li>
              </ul>
            </div>

            <div className="footer-section">
              <h3 className="footer-heading">Legal</h3>
              <ul className="footer-links">
                <li>
                  <Link href="/privacy">Privacy Policy</Link>
                </li>
                <li>
                  <Link href="/terms">Terms of Service</Link>
                </li>
              </ul>
            </div>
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
