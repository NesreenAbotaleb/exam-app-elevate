import Link from "next/link";
import { ArrowLeft, FileQuestion } from "lucide-react";

export default function NotFound() {
    return (
        <main className="flex min-h-svh items-center justify-center bg-blue-50 p-4">
            <section className="flex w-full max-w-2xl flex-col items-center gap-6 border border-dashed border-blue-300 bg-white px-6 py-12 text-center">
                <div className="flex size-16 items-center justify-center border border-blue-600 bg-blue-50 text-blue-600">
                    <FileQuestion className="size-8" />
                </div>

                <h1 className="font-mono text-8xl font-bold leading-none tracking-tight text-blue-600/75 sm:text-9xl">
                    404
                </h1>

                <div className="space-y-2">
                    <h2 className="font-mono text-2xl font-medium text-blue-600">Page not found</h2>
                    <p className="mx-auto max-w-md font-mono text-sm text-muted-foreground">
                        The page you are looking for doesn&apos;t exist, was moved, or the link is
                        incomplete.
                    </p>
                </div>

                <Link
                    href="/diplomas"
                    className="inline-flex items-center gap-2 bg-blue-600 px-5 py-2.5 font-mono text-sm text-white transition-colors hover:bg-blue-700"
                >
                    <ArrowLeft className="size-4" />
                    BACK TO DIPLOMAS
                </Link>
            </section>
        </main>
    );
}