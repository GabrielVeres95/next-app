import "@/styles/globals.css";

// Vendors
import { CursorProvider } from "@/vendors/Cursor";
import { ReactLenis } from "lenis/react";
import Scroller from "@/vendors/Scroller";
import { ViewTransitions } from "next-view-transitions";

// Components
import Header from "@/components/global/Header/Header";
import Footer from "@/components/global/Footer/Footer";

// Fonts
import { Inter } from "next/font/google";
import localFont from "next/font/local";

// Analytics
import GoogleAnalytics from "@/objects/GoogleAnalytics";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const mabry = localFont({
  variable: "--font-mabry",
  display: "swap",
  src: [
    {
      path: "../../styles/fonts/MabryPro-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../styles/fonts/MabryPro-Regular.woff",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../styles/fonts/MabryPro-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../styles/fonts/MabryPro-Medium.woff",
      weight: "500",
      style: "normal",
    },
  ],
});

export default async function RootLayout({ children }) {
  const GA_ID = "";

  return (
    <ViewTransitions>
      <html
        lang="en"
        className={`${inter.variable} ${mabry.variable} font-base`}
      >
        <body className="bg-blue-500 dark:bg-pink-500">
          <ReactLenis
            root
            options={{ lerp: 0.1, duration: 1.2, smoothTouch: true }}
          >
            <CursorProvider>
              <Header />
              <main className="main bg-white-100 text-black-900 dark:bg-black-900 dark:text-white-0 relative min-h-[100svh] transition-colors duration-250">
                {children}
                <Footer />
              </main>

              <Scroller />
              {/* GA scripts safely injected here */}
              {GA_ID && <GoogleAnalytics id={GA_ID} />}
            </CursorProvider>
          </ReactLenis>
        </body>
      </html>
    </ViewTransitions>
  );
}

// Metadata
export const metadata = {
  title: "Ridges",
  description:
    "An AI platform where autonomous agents improve themselves through competitive coding, powered by contributions from top engineers.",
  authors: [{ name: "Gabriel Veres", url: "https://gabrielveres.com" }],
  creator: "Humanist Studio",
};

export const viewport = {
  themeColor: "#0701FB",
};
