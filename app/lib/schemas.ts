const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL || "https://www.vptools.in";

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "VP Tools",
  alternateName: "VP Tools — Quality Speed Confidence",
  url: BASE_URL,
  logo: `${BASE_URL}/vp-tools-logo.svg`,
  foundingDate: "2009",
  founder: {
    "@type": "Person",
    name: "Vitthal Pol",
  },
  description:
    "VP Tools is a cutting-tool manufacturer based in Kolhapur, India, established in 2009, manufacturing solid-carbide round tools, indexable tooling, carbide tools, and offering tool reconditioning.",
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    email: "enquiry@vptools.in",
    areaServed: "IN",
    availableLanguage: ["en"],
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kolhapur",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  sameAs: [
    "https://www.facebook.com/vptoolsindia",
    "https://www.instagram.com/vp_tools_/",
    "https://www.linkedin.com/company/vp-tools/",
  ],
};

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "VP Tools",
  image: `${BASE_URL}/vp-tools-og.png`,
  url: `${BASE_URL}/#contact`,
  email: "enquiry@vptools.in",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kolhapur",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  areaServed: ["Kolhapur", "Belgaum", "Bangalore", "India"],
};

export const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Solid-Carbide & Indexable Cutting Tools Manufacturing & Reconditioning",
  serviceType:
    "Solid-carbide round tools, Indexable tooling, Carbide-tool manufacturing, Tool reconditioning",
  provider: {
    "@type": "Organization",
    name: "VP Tools",
    url: BASE_URL,
  },
  areaServed: {
    "@type": "Country",
    name: "India",
  },
  description:
    "Solid-carbide round tools, indexable tooling (boring bars, U-drills, milling cutters), tool design, rough & five-axis grinding, inspection, and tool reconditioning for aerospace, automotive, power, oil & gas, agricultural equipment, and general engineering.",
};

export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What products and services does VP Tools offer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "VP Tools manufactures solid-carbide round tools and indexable tooling—including boring bars, U-drills, and milling cutters—and provides tool reconditioning services to extend the useful life of suitable cutting tools for drilling, milling, grooving, and slotting applications.",
      },
    },
    {
      "@type": "Question",
      name: "Where is VP Tools located?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "VP Tools is based in Kolhapur, India, and was established in 2009. Public company information also notes facilities in Kolhapur, Belgaum, and Bangalore.",
      },
    },
    {
      "@type": "Question",
      name: "What manufacturing capabilities and equipment does VP Tools use?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "VP Tools' capabilities include tool design, production, rough grinding, five-axis grinding, and inspection, with equipment references including ANCA, Walter, and Zoller machines.",
      },
    },
    {
      "@type": "Question",
      name: "Which industries does VP Tools serve?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "VP Tools supplies cutting tools for aerospace, automotive, power, oil and gas, agricultural equipment, and general engineering applications.",
      },
    },
    {
      "@type": "Question",
      name: "How can I request a quote or contact VP Tools?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can request an enquiry or arrange a visit by emailing enquiry@vptools.in.",
      },
    },
  ],
};

export const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to Request Custom Tooling or Reconditioning from VP Tools",
  description:
    "Step-by-step process to enquire about solid-carbide tools, indexable tooling, or tool reconditioning with VP Tools.",
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Submit Tooling Enquiry",
      text: "Reach out to VP Tools via enquiry@vptools.in with your machining application, industry sector, and cutting-tool requirements.",
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Tool Design & Grinding Specification",
      text: "The team reviews tool design requirements across solid-carbide round tools, indexable tooling, or tool reconditioning.",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Production & Inspection",
      text: "Tools undergo production, rough and five-axis grinding, and inspection prior to delivery.",
    },
  ],
};

export const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: BASE_URL,
    },
  ],
};
