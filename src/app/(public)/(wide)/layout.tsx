export default function WideLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-12 px-6 max-sm:wrap-anywhere">
      {children}
    </div>
  );
}