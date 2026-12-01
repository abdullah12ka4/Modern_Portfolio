import type { Metadata } from "next";
import './globals.css';
import { Toaster } from "react-hot-toast";



export const metadata: Metadata = {
  title: "Abdullah | Portfolio",
  description: "Abdullah | My Portfolio showcase my shill, experiences, project and more",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body cz-shortcut-listen="true" className="min-h-screen bg-[#080B12] text-white antialiased">
        <div className="portfolio-background"
          aria-hidden="true">
          <div className="background-grid" />

          <div className="ambient-glow glow-one" />
          <div className="ambient-glow glow-two" />
          <div className="ambient-glow glow-three" />

          <div className="background-noise" />
        </div>

        {/* Main Content */}
        <main className="relative z-10 min-h-screen">
          {children}
        </main>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: "#111827",
              color: "#ffffff",
              border: "1px solid rgba(255,255,255,0.1)",
            },
          }}
        />
      </body>
    </html>
  );
}
