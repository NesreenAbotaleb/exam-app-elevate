"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { StoredExamResult } from "@/shared/types/diplomas/submission";

export const EXAM_RESULT_KEY = "exam-result";

export function useExamResult() {
    const router = useRouter();
    const [result, setResult] = useState<StoredExamResult | null>(null);

    useEffect(() => {
        const saved = sessionStorage.getItem(EXAM_RESULT_KEY);
        if (!saved) {
            router.replace("/diplomas");
            return;
        }
        try {
            setResult(JSON.parse(saved));
        } catch {
            router.replace("/diplomas");
        }
    }, [router]);

    return result;
}