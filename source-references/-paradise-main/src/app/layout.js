import { Anton, Cormorant_Garamond, Inter, Permanent_Marker } from "next/font/google";
import "./globals.css";

// DISPLAY — a high-contrast editorial serif for anything that is "the film".
const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

// TITLE — the key-art logotype: heavy, tall, condensed caps. The poster's
// lettering is custom; Anton + a distress mask is the closest open match.
const title = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-title",
  display: "swap",
});

// SCRIPT — the red brush handwriting ("Not a place, a feeling").
const script = Permanent_Marker({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script",
  display: "swap",
});

// UI — a quiet grotesk for anything that is "the interface".
const ui = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-ui",
  display: "swap",
});

export const metadata = {
  title: "THE PARADISE — Every paradise has a price",
  description: "A story of desire, power and the price of becoming untouchable. Coming soon.",
};

export const viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${title.variable} ${script.variable} ${ui.variable}`} suppressHydrationWarning>
      <head>
        {/* Scroll reveals only hide content once JS is known to be running. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
