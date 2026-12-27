import CartProvider from "@/components/Cart";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Tracker from "@/components/Tracker";
import "./globals.css";

export const metadata = { title: "Jutawala", description: "Shoe store in Bangladesh" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Tracker />
          <Header />
          <main className="mx-auto min-h-screen max-w-6xl px-4 py-6">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
