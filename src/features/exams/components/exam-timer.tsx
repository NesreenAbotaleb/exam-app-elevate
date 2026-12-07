"use client";

import { useEffect, useRef } from "react";

type Props = { remaining: number | null; total: number };

const R = 44;
const C = 2 * Math.PI * R;

const format = (s: number) =>
    `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

const ExamTimer = ({ remaining, total }: Props) => {
    const safeRemaining =
        remaining === null ? null : Math.max(0, Math.min(Math.round(remaining), total));
    const progress =
        safeRemaining === null || total <= 0 ? 1 : safeRemaining / total;

    
    const prevProgress = useRef(progress);
    const isReset = progress > prevProgress.current;
    useEffect(() => {
        prevProgress.current = progress;
    }, [progress]);

    return (
        <div
            className="relative size-12.5 shrink-0"
            dir="ltr"
            role="timer"
            aria-label={
                safeRemaining === null ? "Time remaining" : `Time remaining ${format(safeRemaining)}`
            }
        >
            <svg viewBox="0 0 100 100" className="size-full -rotate-90" aria-hidden="true">
                <circle
                    cx="50" cy="50" r={R} fill="none" strokeWidth="10"
                    className="stroke-blue-100"
                />
                <circle
                    cx="50" cy="50" r={R} fill="none" strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={C}
                    strokeDashoffset={C * (1 - progress)}
                    className={
                        isReset
                            ? "stroke-blue-600"
                            : "stroke-blue-600 transition-[stroke-dashoffset] duration-1000 ease-linear"
                    }
                />
            </svg>
            <span className="absolute inset-0 grid place-items-center font-mono text-[10px]">
                {safeRemaining === null ? "--:--" : format(safeRemaining)}
            </span>
        </div>
    );
};

export default ExamTimer;