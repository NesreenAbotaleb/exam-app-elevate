"use client";
import { useEffect, useRef } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { ChevronDown } from "lucide-react";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { getDiplomas } from "../api/get-diplomas";
import { DiplomaCard } from "./diploma-card";

export default function DiplomaList() {
    const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isPending, isError } =
        useInfiniteQuery({
            queryKey: ["diplomas"],
            queryFn: ({ pageParam }) => getDiplomas(pageParam),
            initialPageParam: 1,
            getNextPageParam: ({ metadata: m }) =>
                m.page < m.totalPages ? m.page + 1 : undefined,
        });

    const sentinel = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = sentinel.current;
        if (!el) return;

        const io = new IntersectionObserver(([e]) => {
            if (e.isIntersecting && hasNextPage && !isFetchingNextPage) {
                fetchNextPage();
            }
        });

        io.observe(el);
        return () => io.disconnect();
    }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

    if (isError) return <p className="text-center text-destructive">Something went wrong.</p>;

    const diplomas = data?.pages.flatMap((p) => p.data) ?? [];

    return (
        <>
            <div className="w-full grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3 p-6">
                {isPending
                    ? Array.from({ length: 6 }, (_, i) => (
                          <Skeleton key={i} className="aspect-3/4 rounded-none" />
                      ))
                    : diplomas.map((d, i) => (
                          <DiplomaCard key={d.id} {...d} priority={i < 3} />
                      ))}
            </div>

            <div
                ref={sentinel}
                className="flex flex-col items-center py-6 font-mono text-sm text-muted-foreground"
            >
                {hasNextPage ? (
                    <>
                        Scroll to view more <ChevronDown className="size-4" />
                    </>
                ) : (
                    !isPending && "End of list"
                )}
            </div>
        </>
    );
}