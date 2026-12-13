import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/lib/app-context";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";

const vazir = Vazirmatn({
  variable: "--font-vazir",
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "نیوا | فروشگاه اینترنتی پت، خانه، اداری، گیمینگ و نورپردازی",
  description:
    "خرید آنلاین محصولات حیوانات خانگی، خانه و آشپزخانه، اداری، گیمینگ و نورپردازی با ضمانت اصالت، ارسال سریع و ۷ روز مهلت بازگشت.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning className={`${vazir.variable} h-full`}>
      <body className="flex min-h-full flex-col font-sans">
        <AppProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
        </AppProvider>
      </body>
    </html>
  );
}
