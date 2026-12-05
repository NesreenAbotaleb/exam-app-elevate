"use client";

import { Fragment } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/shared/components/ui/breadcrumb";

// Optional: override labels for specific segments
const LABELS: Record<string, string> = {
  "account": "Account Settings",
};

const toLabel = (segment: string) =>
  LABELS[segment] ??
  decodeURIComponent(segment)
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());

export function AppBreadcrumb() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  // "/" is the Diplomas page
  const crumbs = segments.length === 0 ? ["diplomas"] : segments;

  return (
    <Breadcrumb>
      <BreadcrumbList className="font-mono text-sm h-12.5">
        {crumbs.map((segment, i) => {
          const isLast = i === crumbs.length - 1;
          const href =
            segments.length === 0 || segments.slice(0, i + 1).join("/") === "diplomas"
              ? "/"
              : "/" + segments.slice(0, i + 1).join("/");

          return (
            <Fragment key={href}>
              <BreadcrumbItem>
                {isLast ? (
                  <BreadcrumbPage>{toLabel(segment)}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink render={<Link href={href} />}>
                    {toLabel(segment)}
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
              {!isLast && <BreadcrumbSeparator />}
            </Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
