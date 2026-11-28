import { PageHeader } from "@/shared/components/ui/layout/page-header";
import { GraduationCap } from "lucide-react";
export default function Home() {
  return (
    
      <main className="flex flex-1 w-full flex-col items-center justify-between bg-white dark:bg-black">
        <PageHeader title="Diplomas" icon={GraduationCap} />
          
      </main>

  );
}
