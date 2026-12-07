import SideBarSection from "@/features/auth/components/side-bar-section/side-bar-section";

export default function AuthLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      {/* Side Bar Section: hidden on phones and small screens */}
      <div className="hidden lg:block h-full">
        <SideBarSection />
      </div>

      {/* Auth Routes: centered both vertically and horizontally in its 50% */}
      <main className="flex items-center justify-center w-full min-h-screen px-6">
        <div className="w-full max-w-md">{children}</div>
      </main>
    </div>
  );
}