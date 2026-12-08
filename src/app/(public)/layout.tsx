import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-3xl w-full px-6 py-10 flex flex-col gap-12 min-h-screen">
      <Navbar />

      <main className="flex flex-col gap-12 flex-1 max-sm:wrap-anywhere">
        {children}
      </main>

      <Footer />
    </div>
  );
}
