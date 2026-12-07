import "./globals.css";

// Every page shows the admin's latest catalogue, so pages are rendered per request instead of once at build time.
export const dynamic = "force-dynamic";

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0c0c0c",
};

// Covers the page until the loader mounts (first visit only), exactly like the static site.
const preScript = `try{if(!sessionStorage.getItem("ariuss-intro")&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("pre")}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: preScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Jost:wght@300;400;500&display=swap" rel="stylesheet" />
        <link rel="preconnect" href="https://images.unsplash.com" />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
