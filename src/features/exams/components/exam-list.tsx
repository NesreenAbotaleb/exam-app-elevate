"use client";
import { useEffect, useRef } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { getExams } from "./../api/get-exams";
import { ExamCard } from "./exam-card";

export default function ExamList({ diplomaId }: { diplomaId: string }) {
    const { data, fetchNextPage, hasNextPage, isPending, isError } = useInfiniteQuery({
        queryKey: ["exams", diplomaId],
        queryFn: ({ pageParam }) => getExams(diplomaId, pageParam),
        initialPageParam: 1,
        getNextPageParam: ({ metadata: m }) => (m.page < m.totalPages ? m.page + 1 : undefined),
    });

    const sentinel = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const el = sentinel.current;
        if (!el) return;
        const io = new IntersectionObserver(([e]) => e.isIntersecting && hasNextPage && fetchNextPage());
        io.observe(el);
        return () => io.disconnect();
    }, [hasNextPage, fetchNextPage]);

    if (isError) return <p className="text-center text-destructive">Something went wrong.</p>;

    return (
        <>
            <div className="flex flex-col gap-3 p-6">
                {isPending
                    ? Array.from({ length: 4 }, (_, i) => <Skeleton key={i} className="h-24 rounded-none" />)
                    : data.pages.flatMap((p) => p.data).map((e) => <ExamCard key={e.id} {...e} />)}
            </div>
            <div ref={sentinel} className="py-6 text-center font-mono text-sm text-muted-foreground">
                {!isPending && !hasNextPage && "End of list"}
            </div>
        </>
    );
}