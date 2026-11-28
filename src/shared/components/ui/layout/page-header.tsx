import type { LucideIcon } from "lucide-react";

export function PageHeader({ icon: Icon, title }: { icon: LucideIcon; title: string }) {
  return (
    <div className="flex items-center gap-4 bg-blue-600 px-4 py-4 text-white w-full">
      <Icon className="size-8" />
      <h1 className="font-mono text-3xl font-medium">{title}</h1>
    </div>
  );
}