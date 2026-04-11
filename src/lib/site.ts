import type { Metadata } from "next";

export const SITE_NAME = "calculatewell.com";
export const SITE_DOMAIN = "calculatewell.com";
export const SITE_URL = `https://${SITE_DOMAIN}`;
export const SITE_TITLE = "calculatewell.com";
export const SITE_LANGUAGE = "en-US";
export const SITE_LOCALE = "en_US";
export const SITE_DESCRIPTION =
  "Privacy-first everyday calculators and practical math guides for tip splitting, percentages, tax, discounts, fractions, and date calculations.";
export const SITE_KEYWORDS = [
  "tip calculator",
  "bill split calculator",
  "sales tax calculator",
  "discount calculator",
  "percentage calculator",
  "fraction to decimal",
  "date calculator",
  "privacy first calculator",
  "math guides",
];

export const ORGANIZATION = {
  name: SITE_NAME,
  legalName: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
};

export const SOCIAL_IMAGE_PATH = "/images/blog/percentage-meaning.jpg";

interface PageMetadataOptions {
  title?: string;
  description: string;
  path?: string;
  keywords?: string[];
  imagePath?: string;
  type?: "website" | "article";
  robots?: Metadata["robots"];
  publishedTime?: string;
  modifiedTime?: string;
}

interface BreadcrumbItem {
  name: string;
  path: string;
}

export function absoluteUrl(path = "/") {
  return new URL(path, SITE_URL).toString();
}

export function formatPageTitle(title?: string) {
  return title ? `${title} | ${SITE_TITLE}` : `${SITE_TITLE} - Privacy-First Everyday Calculators`;
}

export function createPageMetadata({
  title,
  description,
  path = "/",
  keywords,
  imagePath = SOCIAL_IMAGE_PATH,
  type = "website",
  robots,
  publishedTime,
  modifiedTime,
}: PageMetadataOptions): Metadata {
  const canonical = absoluteUrl(path);
  const image = absoluteUrl(imagePath);
  const socialTitle = formatPageTitle(title);

  return {
    ...(title ? { title } : {}),
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical,
    },
    openGraph: {
      title: socialTitle,
      description,
      url: canonical,
      siteName: SITE_NAME,
      locale: SITE_LOCALE,
      type,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: socialTitle,
        },
      ],
      ...(type === "article"
        ? {
            authors: [SITE_NAME],
            ...(publishedTime ? { publishedTime } : {}),
            ...(modifiedTime ? { modifiedTime } : {}),
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [image],
    },
    ...(robots ? { robots } : {}),
  };
}

export function createBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
