import type { Metadata } from "next";
import { SanityLive } from "@/sanity/lib/live";
// import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SplashScreen from "./ui/components/SplashScreen";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

export const metadata: Metadata = {
  title: "Rafatul Alam | Software Engineer",
  description: "Hi! Welcome to my portfolio website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning: the script below sets data-theme before React hydrates
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Apply the saved theme before first paint so the page never flashes the wrong one */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`,
          }}
        />
        {/* Every load of the homepage starts on the hero: stop the browser restoring the
            old scroll position, and drop a #section left in the URL by a nav click */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(location.pathname==="/"){if("scrollRestoration" in history)history.scrollRestoration="manual";if(location.hash)history.replaceState(history.state,"",location.pathname+location.search)}}catch(e){}`,
          }}
        />
      </head>
      <body className="bg-background text-foreground">
        {/* Intro loader: here rather than in the page so it plays once without restarting
            when the page's content streams in */}
        <SplashScreen />
        {children}
        <SanityLive />
      </body>
    </html>
  );
}
