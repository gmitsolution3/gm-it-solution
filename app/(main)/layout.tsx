import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { ScrollToTop } from "@/components/ScrollToTop";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 overflow-x-clip">{children}</main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
