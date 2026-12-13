import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";

export const metadata = {
  title: "Shri Shubh Events & Catering · Kusum Devi Marriage Garden",
  description:
    "Shri Shubh Events & Catering — premium vegetarian catering and complete event planning for weddings, receptions, birthdays and anniversaries, served at any marriage garden or venue. We also host at our own Kusum Devi Marriage Garden.",
  keywords: [
    "catering services",
    "event catering",
    "wedding catering",
    "event planner",
    "Shri Shubh Events & Catering",
    "Kusum Devi Marriage Garden",
  ],
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#45101d",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Jost:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
