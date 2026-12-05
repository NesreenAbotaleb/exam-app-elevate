import { BookOpenCheck } from "lucide-react";
import { notFound } from "next/navigation";
import PageTemplate from "@/shared/components/page-template/page-template";
import ExamList from "@/features/exams/components/exam-list";

type Props = {
    params: Promise<{ slug: string }>;
    searchParams: Promise<{ id?: string }>;
};

// "frontend-development" -> "Frontend Development"
const prettify = (slug: string) =>
    decodeURIComponent(slug)
        .split("-")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ");

export default async function ExamsPage({ params, searchParams }: Props) {
    const [{ slug }, { id }] = await Promise.all([params, searchParams]);
    if (!id) notFound();

    return (
        <PageTemplate Header={{ title: `${prettify(slug)} Exams`, icon: <BookOpenCheck />, backButton: true }}>
            <ExamList diplomaId={id} />
        </PageTemplate>
    );
}