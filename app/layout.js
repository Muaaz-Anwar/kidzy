import localFont from "next/font/local";
import "./globals.css";

const rocher = localFont({
  src: "../public/fonts/Rocher.woff2", // adjust path if needed
  variable: "--font-rocher",
});

export const metadata = {
  title: "KIDZY - Kids Toys & Games Online Store",
  description:
    "Shop the best collection of kids toys, games, and educational products at KIDZY. Find action figures, LEGO sets, Hot Wheels, Barbie dolls, and more!",
  keywords:
    "kids toys, children games, LEGO, Hot Wheels, Barbie, educational toys, action figures",
  authors: [{ name: "KIDZY Team" }],
  viewport: "width=device-width, initial-scale=1",
  robots: "index, follow",
  openGraph: {
    title: "KIDZY - Kids Toys & Games Online Store",
    description:
      "Shop the best collection of kids toys, games, and educational products at KIDZY.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={rocher.variable}>{children}</body>
    </html>
  );
}
