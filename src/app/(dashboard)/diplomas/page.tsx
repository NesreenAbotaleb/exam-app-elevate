import type { Metadata } from "next";
import DiplomaList from "@/features/diploma/components/diploma-list";
import PageTemplate from "@/shared/components/page-template/page-template";
import { GraduationCap } from "lucide-react";

export const metadata: Metadata = {
    title: "Diplomas",
    description: "Browse all available diplomas.",
};

export default function DiplomasPage() {
    return (
        <main className="mx-auto w-full max-w-7xl px-4 py-6">
            <PageTemplate Header={{ title: "Diplomas", icon: <GraduationCap /> }} >
            <DiplomaList />
            </PageTemplate>
        </main>
    );
}