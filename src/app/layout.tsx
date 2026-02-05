// Global Application Layout
import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ConvexClientProvider } from "@/providers/convex-clerk-provider";
import { ThemeProvider } from "next-themes";
import { I18nProvider } from "@/providers/i18n-provider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext", "vietnamese"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin", "latin-ext", "vietnamese"],
});

// Viewport configuration
export const viewport: Viewport = {
  themeColor: '#020205',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://sproutsly.com'),
  title: {
    default: "Sproutsly - Master CS & IT Skills",
    template: "%s | Sproutsly"
  },
  description:
    "Web-based learning platform for Computer Science and IT skills with AI-powered exercises, interactive Python coding, and progressive learning paths. Perfect for ages 10-18.",
  keywords: [
    "coding for kids",
    "learn Python",
    "computer science education",
    "IT skills training",
    "interactive coding",
    "programming for teenagers",
    "typing practice",
    "code playground",
    "learn to code"
  ],
  authors: [{ name: "Sproutsly Team", url: "https://sproutsly.com" }],
  creator: "Sproutsly",
  publisher: "Sproutsly",
  
  // OpenGraph for social sharing
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://sproutsly.com',
    siteName: 'Sproutsly',
    title: 'Sproutsly - Master CS & IT Skills',
    description: 'Learn Computer Science with AI-powered exercises, interactive Python coding, and gamified learning paths.',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Sproutsly - Learn CS & IT Skills',
      },
    ],
  },
  
  // Twitter Card
  twitter: {
    card: 'summary_large_image',
    title: 'Sproutsly - Master CS & IT Skills',
    description: 'Learn Computer Science with AI-powered exercises and gamified learning paths.',
    images: ['/images/og-image.png'],
    creator: '@sproutsly',
  },
  
  // Favicons & App Icons
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/icon.png', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png' },
    ],
  },
  
  // App manifest for PWA
  manifest: '/manifest.json',
  
  // Robots
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  
  // Verification
  verification: {
    google: 'your-google-verification-code',
  },
  
  // Category
  category: 'education',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Flaticon uicons */}
        {/*
          Inline pre-hydration scrubber:
          Some browser extensions or injected scripts add attributes like
          `bis_skin_checked`, `bis_register` or `__processed_*` which differ
          between SSR and the hydrated client and cause React hydration
          warnings. We remove those attributes as early as possible before
          React hydrates to avoid noisy console errors during development.
        */}
        <script dangerouslySetInnerHTML={{ __html: `
          (function(){
            try {
              // Run synchronously to clean DOM before hydration
              var els = document.getElementsByTagName('*');
              for (var i = 0; i < els.length; i++) {
                var attrs = els[i].attributes;
                // copy attribute names to avoid live collection issues
                var names = [];
                for (var j = 0; j < attrs.length; j++) names.push(attrs[j].name);
                for (var k = 0; k < names.length; k++) {
                  var n = names[k];
                  if (n && (n.indexOf('bis_') === 0 || n.indexOf('__processed_') === 0 || n === 'bis_register')) {
                    try { els[i].removeAttribute(n); } catch(e){}
                  }
                }
              }
            } catch(e) { /* noop */ }
          })();
        ` }} />
        <link rel="stylesheet" href="https://cdn-uicons.flaticon.com/2.6.0/uicons-regular-rounded/css/uicons-regular-rounded.css" />
        <link rel="stylesheet" href="https://cdn-uicons.flaticon.com/2.6.0/uicons-solid-rounded/css/uicons-solid-rounded.css" />
        <link rel="stylesheet" href="https://cdn-uicons.flaticon.com/2.6.0/uicons-bold-rounded/css/uicons-bold-rounded.css" />
      </head>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          forcedTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <ConvexClientProvider>
            <I18nProvider>
              {children}
            </I18nProvider>
          </ConvexClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

