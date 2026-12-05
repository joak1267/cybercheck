import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "CYBERCHECK | Plataforma Defensiva de Ciberseguridad para PyMEs",
  description: "Conocé el nivel de seguridad de tu negocio y descubrí qué tenés que corregir antes de que sea demasiado tarde.",
  keywords: ["ciberseguridad", "SaaS", "PyMEs", "DMARC", "DNS", "Security Score", "auditoría defensiva"],
  authors: [{ name: "CYBERCHECK Engineering" }],
  openGraph: {
    title: "CYBERCHECK | Postura Defensiva Continua",
    description: "Auditoría perimetral no intrusiva y Security Score accionable en menos de 60 segundos.",
    url: "https://cybercheck.io",
    siteName: "CYBERCHECK",
    locale: "es_AR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CYBERCHECK | Ciberseguridad Defensiva SaaS",
    description: "Conocé tu Security Score perimetral y mitigá riesgos antes de que un atacante los encuentre.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <body className="cyber-grid min-h-screen bg-[#030712] text-slate-100 antialiased selection:bg-cyan-500/20 selection:text-cyan-300">
        {children}
      </body>
    </html>
  );
}
