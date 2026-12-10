import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen w-full flex-col gap-12 py-10">
      <div className="mx-auto w-full max-w-3xl px-6">
        <Navbar />
      </div>

      <main className="flex min-w-0 flex-1 flex-col">
        {children}
      </main>

      <div className="mx-auto w-full max-w-3xl px-6">
        <Footer />
      </div>
    </div>
  );
}