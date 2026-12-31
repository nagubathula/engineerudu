import type { Metadata } from "next";
import { Google_Sans_Flex, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Dock from "@/components/Dock";

const sans = Google_Sans_Flex({
  variable: "--font-body",
  weight: "variable",
  subsets: ["latin"],
  // Next.js has no metrics for Google Sans Flex, so it can't generate a size-matched fallback
  // (it warns on every compile). Use a plain system stack instead.
  adjustFontFallback: false,
  fallback: ["system-ui", "Segoe UI", "Roboto", "Helvetica Neue", "Arial", "sans-serif"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-code",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Engineerudu — Telugu open source & engineering community",
  description: "Bridging the gap between academia and industry for engineering students.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${sans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body suppressHydrationWarning className="min-h-full flex flex-col bg-background overflow-x-hidden">
        {/* Prevent hydration mismatches caused by browser extensions (like Bitdefender/Buster) injecting bis_skin_checked */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                const remove = (el) => el.removeAttribute && el.removeAttribute('bis_skin_checked');
                const observer = new MutationObserver((mutations) => {
                  for (const m of mutations) {
                    if (m.type === 'attributes') {
                      remove(m.target);
                    } else if (m.type === 'childList') {
                      m.addedNodes.forEach(node => {
                        if (node.nodeType === 1) {
                          remove(node);
                          node.querySelectorAll('[bis_skin_checked]').forEach(remove);
                        }
                      });
                    }
                  }
                });
                observer.observe(document.documentElement, {
                  attributes: true,
                  childList: true,
                  subtree: true,
                  attributeFilter: ['bis_skin_checked']
                });
              })();
            `,
          }}
        />

        <Navigation />
        <div className="flex-grow pt-16">{children}</div>
        <Footer />
        <Dock />
      </body>
    </html>
  );
}
