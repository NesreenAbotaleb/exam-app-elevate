import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import { AppSidebar } from "@/shared/components/ui/layout/app-sidebare";
import { SidebarInset, SidebarTrigger } from "@/shared/components/ui/sidebar";
import { AppBreadcrumb } from "@/shared/components/ui/layout/app-breadcrumb";

export default async function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await getServerSession(authOptions);

  return (
    <div className="flex w-full flex-1 overflow-hidden">
      <AppSidebar user={session?.user} />

      <SidebarInset className="min-w-0 flex-1 bg-slate-50">
        <header className="flex h-12 shrink-0 items-center gap-2 border-b bg-white px-4">
          <SidebarTrigger className="md:hidden" />
          <AppBreadcrumb />
        </header>

        <main className="min-w-0 flex-1">{children}</main>
      </SidebarInset>
    </div>
  );
}