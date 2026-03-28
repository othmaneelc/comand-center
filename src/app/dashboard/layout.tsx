import { TopBar } from "@/components/layout/TopBar";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen flex flex-col w-full bg-background transition-colors duration-300">
      <TopBar />
      <main className="flex-1 w-full max-w-[1600px] mx-auto p-6 lg:p-8">
        {children}
      </main>
    </div>
  );
}
