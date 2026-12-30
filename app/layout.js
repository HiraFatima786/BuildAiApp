import { Nunito } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-nunito",
  display: "swap",
});

const SITE_URL = "https://aipoweredapps.live";
const TITLE = "Build Your Own AI Apps Without Coding | AI Powered Apps";
const DESCRIPTION =
  "Learn to build free professional AI apps — video tutorials, PDF guides and ready-made prompts for all professional AI apps. No coding, beginner friendly. $29 launch price.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "build AI apps",
    "create AI apps without coding",
    "no code AI app builder",
    "AI app tutorials",
    "AI planner app",
    "AI habit tracker",
    "AI finance tracker",
    "AI study planner",
    "AI content planner",
    "learn to build apps with AI",
    "AI powered apps",
  ],
  authors: [{ name: "AI Powered Apps", url: SITE_URL }],
  creator: "AI Powered Apps",
  publisher: "AI Powered Apps",
  category: "education",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [{ url: "/favicon.png", type: "image/png", sizes: "512x512" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: "AI Powered Apps",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Build Your Own Free AI Apps in 3 Simple Steps — AI Powered Apps",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image.png"],
  },
};

export const viewport = {
  themeColor: "#070809",
};

const FAQS = [
  [
    "Will future apps be included in my plan?",
    "Yes. Early buyers get guides for all future AI apps included. Later, each new guide will be sold separately.",
  ],
  [
    "Do I need an account? Which countries does it work in?",
    "Yes, you need a free AI account, and the full setup is explained step by step inside the guide and video tutorials. Please check your country is on the allowed list before buying.",
  ],
  [
    "What will I get?",
    "Complete PDF guides and video tutorials for every app, with ready-made prompts, so you learn the skill to create your own AI apps.",
  ],
  [
    "Do I need coding experience?",
    "No. It is beginner friendly, with simple steps described in the video tutorials and PDF guides. No coding, no design skills.",
  ],
  [
    "Can I build AI apps for free?",
    "Yes. The apps you create are free to build and use, with AI integrated in every app. You only pay once to learn the skill.",
  ],
  [
    "How long does it take to build an app?",
    "Your professional AI app is ready in a few minutes by following the guide.",
  ],
  [
    "Will all my apps be in one place?",
    "Yes, all your apps live in one library, no separate downloads. Build once and use them forever, with no monthly fees.",
  ],
  [
    "Can I build my own ideas?",
    "Yes. Learn the skill once and create your own AI apps for any idea, not only the apps in this bundle.",
  ],
  [
    "What is your refund policy?",
    "This is a digital product with instant access. Once purchased and downloaded, all sales are final and no refunds are given. Please check the FAQ and the list of allowed countries carefully before buying.",
  ],
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "AI Powered Apps",
      description: DESCRIPTION,
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "AI Powered Apps",
      url: SITE_URL,
      logo: `${SITE_URL}/favicon.png`,
    },
    {
      "@type": "Product",
      "@id": `${SITE_URL}/#product`,
      name: "AI Powered Apps — Learn to Build AI Apps Without Coding",
      description:
        "Video tutorials, PDF guides and ready-made prompts that teach you to create 6 professional AI apps — AI Habit Tracker, AI Daily Planner, AI Content Planner, Social Media Post Manager, AI Finance Tracker and AI Study Planner — and learn the skill to create your own. Beginner friendly, no coding, no design skills. Early buyers get guides for all future AI apps included.",
      image: `${SITE_URL}/og-image.png`,
      brand: { "@type": "Brand", name: "AI Powered Apps" },
      category: "Online course",
      offers: {
        "@type": "Offer",
        url: SITE_URL,
        priceCurrency: "USD",
        price: "29",
        availability: "https://schema.org/InStock",
        itemCondition: "https://schema.org/NewCondition",
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: FAQS.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "AI Powered Apps",
          item: SITE_URL,
        },
      ],
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={nunito.variable}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
