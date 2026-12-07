"use client";
import { useCallback, useEffect, useRef, useState } from "react";

type Options = {
    examId: string;
    durationMinutes: number; // `duration` from GET /api/exams/{id}
    onExpire?: () => void;
};

export function useExamTimer({ examId, durationMinutes, onExpire }: Options) {
    const key = `exam-end-at:${examId}`;
    const [remaining, setRemaining] = useState<number | null>(null); // seconds
    const expiredRef = useRef(false);
    const onExpireRef = useRef(onExpire);
    onExpireRef.current = onExpire;

    useEffect(() => {
        // read storage in an effect to avoid SSR hydration mismatch
        let endAt = Number(localStorage.getItem(key));
        if (!endAt || Number.isNaN(endAt)) {
            endAt = Date.now() + durationMinutes * 60_000;
            localStorage.setItem(key, String(endAt));
        }

        const tick = () => {
            const left = Math.max(0, Math.round((endAt - Date.now()) / 1000));
            setRemaining(left);
            if (left === 0 && !expiredRef.current) {
                expiredRef.current = true;
                onExpireRef.current?.();
            }
        };

        tick();
        const id = setInterval(tick, 1000);
        return () => clearInterval(id);
    }, [key, durationMinutes]);

    // call this after submit so the next attempt starts fresh
    const clear = useCallback(() => localStorage.removeItem(key), [key]);

    return { remaining, total: durationMinutes * 60, clear };
}