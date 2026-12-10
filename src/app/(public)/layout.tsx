import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen w-full flex-col gap-12 py-10  px-3">
      <div className="sticky top-0 z-50 w-full bg-background">
        <div className="mx-auto w-full max-w-3xl">
          <Navbar />
        </div>
      </div>

      <main className="flex min-w-0 flex-1 flex-col">
        {children}
      </main>

      <div className="mx-auto w-full max-w-3xl">
        <Footer />
      </div>
    </div>
  );
}