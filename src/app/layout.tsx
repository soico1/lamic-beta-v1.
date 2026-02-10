import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { Providers } from "@/components/providers";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Ortopedia Lamic | Soluciones de Movilidad y Ortopedia",
  description: "Venta y alquiler de sillas de ruedas, camas ortopédicas, plantillas y más. Envíos a todo el país. Asesoramiento profesional.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "MedicalBusiness",
              "name": "Ortopedia Lamic",
              "image": "https://ortopedialamic.com.ar/logo.png",
              "telephone": "+54 11 1234-5678",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Av. Ejemplo 1234",
                "addressLocality": "Ciudad Autónoma de Buenos Aires",
                "addressRegion": "CABA",
                "postalCode": "1414",
                "addressCountry": "AR"
              },
              "priceRange": "$$",
              "openingHoursSpecification": [
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday"
                  ],
                  "opens": "09:00",
                  "closes": "18:00"
                }
              ]
            })
          }}
        />
      </head>
      <body className={inter.className}>
        <Providers>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <WhatsAppButton />
          </div>
        </Providers>
      </body>
    </html>
  );
}
