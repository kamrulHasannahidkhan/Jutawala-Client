import WhatsApp from "@/components/WhatsApp";
import CartProvider from "@/components/Cart";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Tracker from "@/components/Tracker";
import "./globals.css";

export const metadata = { title: "Jutawala", description: "Shoe store in Bangladesh" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="flex min-h-screen flex-col bg-gray-50/60 text-gray-900 antialiased selection:bg-navy selection:text-white">
        <CartProvider>
          <Tracker />
          <Header />
          <main className="w-full flex-1">{children}</main>
          <Footer />
        </CartProvider>
        <WhatsApp />
      </body>
    </html>
  );
}
