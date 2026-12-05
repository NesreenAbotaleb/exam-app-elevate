"use client";

import type { PageHeaderProps } from "@/shared/types/diplomas/page-template.d";
import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";

function PageHeader({ icon, title, backButton }: PageHeaderProps) {
  const router = useRouter();

  return (
    <div className="flex h-fit items-center gap-2">
      {backButton && (
        <button
          type="button"
          onClick={() => router.back()}
          aria-label="Go back"
          className="h-full w-9.5 cursor-pointer border border-blue-600 py-5 text-blue-600 transition-colors hover:bg-blue-50"
        >
          <ChevronLeft className="size-6 m-auto" />
        </button>
      )}

      <div className="flex w-full items-center gap-4 bg-blue-600 px-4 py-4 text-white [&>svg]:size-8">
        {icon}
        <h1 className="font-mono text-3xl font-medium">{title}</h1>
      </div>
    </div>
  );
}

export default PageHeader;