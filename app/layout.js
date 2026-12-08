import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const serif = Playfair_Display({ subsets: ["latin"], variable: "--font-serif", weight: ["500", "700", "900"], style: ["normal", "italic"] });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata = {
  title: "Das letzte Türchen – Ein Weihnachtskrimi",
  description: "Krimi-Dinner in der Villa Engelhardt",
};
export const viewport = { themeColor: "#0c1511", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="de" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <div className="snow" aria-hidden="true" />
        <main className="wrap">{children}</main>
      </body>
    </html>
  );
}
