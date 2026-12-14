import "./globals.css";
import Nav from "../components/Nav";

export const metadata = {
  metadataBase: new URL("https://nikeshgiri.vercel.app"),
  title: {
    default: "Nikesh Giri | Civil Engineering Graduate",
    template: "Nikesh Giri | %s",
  },
  description:
    "Civil Engineering graduate with a focus on structural analysis and design, GIS, and digital civil engineering.",
  openGraph: {
    title: "Nikesh Giri | Civil Engineering Graduate",
    description:
      "Civil Engineering • Structural Analysis & Design • GIS • Digital Engineering",
    url: "https://nikeshgiri.vercel.app",
    siteName: "Nikesh Giri",
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Nikesh Giri",
              description:
                "Civil Engineering Graduate — Aspiring Structural Engineer",
              url: "https://nikeshgiri.vercel.app",
            }),
          }}
        />
        <Nav />
        {children}
      </body>
    </html>
  );
}
