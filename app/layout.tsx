import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import VendorLoader from "@/components/VendorLoader";

export const metadata: Metadata = {
  title: "Triply | Explore Sri Lanka - Your Trusted Travel Partner",
  description: "Discover the Pearl of the Indian Ocean with Triply - Your trusted partner for authentic Sri Lankan travel experiences. Book cultural tours, wildlife safaris, beach holidays & more.",
  keywords: "Sri Lanka travel, Sri Lanka tours, Sigiriya, Kandy, Galle, Ella, Yala Safari, Sri Lanka holiday packages, Triply",
  icons: {
    icon: "/images/Triply Logo.png",
    shortcut: "/images/Triply Logo.png",
  },
  openGraph: {
    title: "Triply | Explore Sri Lanka",
    description: "Discover the Pearl of the Indian Ocean with Triply",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Custom project CSS that has no npm equivalent */}
        <link rel="stylesheet" href="/css/feather.css" />
        <link rel="stylesheet" href="/css/lc_lightbox.css" />
        <link rel="stylesheet" href="/css/bootstrap-slider.min.css" />
        <link rel="stylesheet" href="/css/bootstrap-datetimepicker.css" />
        <link rel="stylesheet" href="/css/bootstrap-select.min.css" />
        <link rel="stylesheet" href="/css/style.css" />
      </head>
      <body>
        <VendorLoader />
        <Header />
        {children}
      </body>
    </html>
  );
}
