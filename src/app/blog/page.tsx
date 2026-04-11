import BlogIndexPage from "@/components/BlogIndexPage";
import JsonLd from "@/components/JsonLd";
import { blogPosts } from "@/lib/blogPosts";
import {
  ORGANIZATION,
  SITE_LANGUAGE,
  SITE_TITLE,
  absoluteUrl,
  createBreadcrumbSchema,
  createPageMetadata,
} from "@/lib/site";

export const metadata = createPageMetadata({
  title: "Blog",
  description:
    "Read practical math guides for percentages, discounts, dates, averages, BMI, and loans, all written to support the calculators on calculatewell.com.",
  keywords: [
    "calculator blog",
    "math guides",
    "percentage guide",
    "discount guide",
    "loan guide",
    "date calculator guide",
  ],
  path: "/blog",
});

export default function BlogPage() {
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${SITE_TITLE} Blog`,
    description:
      "A collection of practical math and calculator guides covering percentages, discounts, averages, loans, health calculations, and date differences.",
    url: absoluteUrl("/blog"),
    inLanguage: SITE_LANGUAGE,
    isPartOf: {
      "@type": "WebSite",
      name: SITE_TITLE,
      url: absoluteUrl("/"),
    },
    about: ["Everyday math", "Calculator guides", "Personal finance math"],
  };

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `${SITE_TITLE} Blog`,
    url: absoluteUrl("/blog"),
    description:
      "Practical calculator guides and explanatory math articles for everyday users.",
    inLanguage: SITE_LANGUAGE,
    publisher: {
      "@type": "Organization",
      name: ORGANIZATION.name,
      url: ORGANIZATION.url,
    },
    blogPost: blogPosts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: absoluteUrl(`/blog/${post.slug}`),
      image: absoluteUrl(post.image),
      datePublished: post.publishedAt,
      dateModified: post.updatedAt,
      description: post.description,
      keywords: post.keywords.join(", "),
    })),
  };

  const breadcrumbSchema = createBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
  ]);

  return (
    <>
      <JsonLd data={collectionSchema} />
      <JsonLd data={blogSchema} />
      <JsonLd data={breadcrumbSchema} />
      <BlogIndexPage />
    </>
  );
}
