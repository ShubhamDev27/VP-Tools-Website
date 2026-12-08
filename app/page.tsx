import type { Metadata } from "next";
import VpToolsSite from "@/app/components/VpToolsSite";
import {
  breadcrumbSchema,
  faqSchema,
  howToSchema,
  localBusinessSchema,
  organizationSchema,
  serviceSchema,
} from "@/app/lib/schemas";

const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL || "https://www.vptools.in";

export const metadata: Metadata = {
  title: {
    absolute: "VP Tools — Precision in Every Cut",
  },
  description:
    "VP Tools manufactures solid-carbide and indexable cutting tools and offers tool reconditioning from Kolhapur, India.",
  alternates: {
    canonical: BASE_URL,
  },
  openGraph: {
    title: "VP Tools — Precision in Every Cut",
    description:
      "VP Tools manufactures solid-carbide and indexable cutting tools and offers tool reconditioning from Kolhapur, India.",
    url: BASE_URL,
    siteName: "VP Tools",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/vp-tools-og.png",
        width: 1200,
        height: 630,
        alt: "VP Tools — Precision in Every Cut",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "VP Tools — Precision in Every Cut",
    description:
      "VP Tools manufactures solid-carbide and indexable cutting tools and offers tool reconditioning from Kolhapur, India.",
    images: ["/vp-tools-og.png"],
  },
};

export default function HomePage() {
  const schemas = [
    organizationSchema,
    localBusinessSchema,
    serviceSchema,
    faqSchema,
    howToSchema,
    breadcrumbSchema,
  ];

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <VpToolsSite />
    </>
  );
}
