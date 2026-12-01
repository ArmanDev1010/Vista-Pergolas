import { Jost, Instrument_Serif } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StableViewport from "@/components/UI/StableViewport";
import MobileBar from "@/components/MobileBar";
import ConsultDialog from "@/components/Consult/ConsultDialog";
import { ConsultProvider } from "@/context/ConsultContext";
import { BUSINESS } from "@/data/business";
import { BASE_URL, LAUNCHED, JsonLd, buildBusinessSchema } from "@/lib/seo";

// Jost is the face of Vista's own lettering (its logo); Instrument Serif
// sets the odd word apart in italic.
const jost = Jost({ subsets: ["latin"], variable: "--font-jost", display: "swap" });
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(BASE_URL),
  title: { default: BUSINESS.name, template: `%s | ${BUSINESS.name}` },
  description: BUSINESS.description,
  robots: LAUNCHED ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport = {
  themeColor: "#1b1c19",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`no-js ${jost.variable} ${instrument.variable}`} suppressHydrationWarning>
      <head>
        {/* Safari on iPhone links numbers that look like phone numbers before
            React loads, which breaks hydration (LeTara's lesson). */}
        <meta name="format-detection" content="telephone=no, email=no, address=no" />
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.remove('no-js')" }} />
      </head>
      <body>
        <StableViewport />
        <ConsultProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <MobileBar />
          <ConsultDialog />
        </ConsultProvider>
        <JsonLd data={buildBusinessSchema()} />
      </body>
    </html>
  );
}
