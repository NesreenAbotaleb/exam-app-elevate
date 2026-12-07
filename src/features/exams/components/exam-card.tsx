"use client";
import { useState } from "react";
import Image from "next/image";
import { ArrowRight, CircleHelp, Timer } from "lucide-react";
import { cn } from "@/shared/lib/utils/tailwind-cn";
import type { Exam } from "./../api/get-exams";
import { startExam } from "../actions/start-exam.action";
import { useParams } from "next/navigation";

export const ExamCard = ({ id, title, description, image, questionsCount, duration }: Exam) => {
    const [expanded, setExpanded] = useState(false);
    const isLong = description.length > 220;
      const { slug } = useParams<{ slug: string }>();

    return (
        <article className="group relative flex gap-4 border border-transparent bg-blue-50 p-3 hover:border-dashed hover:border-blue-300">
            <div className="relative size-18 shrink-0 bg-blue-100">
                <Image src={image} alt={title} fill unoptimized className="object-contain p-2" />
            </div>

            <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-4">
                    <h2 className="font-mono text-lg font-semibold text-blue-600">{title}</h2>
                    <div className="flex shrink-0 items-center gap-3 font-mono text-xs">
                        <span className="flex items-center gap-1"><CircleHelp className="size-3.5" />{questionsCount} Questions</span>
                        <span className="flex items-center gap-1"><Timer className="size-3.5" />{duration} minutes</span>
                    </div>
                </div>

                <p className={cn("mt-1 font-mono text-xs text-muted-foreground", !expanded && "line-clamp-4")}>
                    {description}
                    {isLong && (
                        <button
                            type="button"
                            onClick={() => setExpanded((v) => !v)}
                            className="ms-1 font-semibold text-foreground"
                        >
                            {expanded ? "See Less" : "See More"}
                        </button>
                    )}
                </p>

               <form action={startExam.bind(null, slug, id)}>
                <button
                    type="submit"
                    className="absolute bottom-2 inset-e-3 hidden items-center gap-2 bg-blue-600 px-4 py-1.5 font-mono text-xs text-white group-hover:flex group-focus-within:flex"
                >
                    START <ArrowRight className="size-3.5" />
                </button>
            </form>
            </div>
        </article>
    );
};