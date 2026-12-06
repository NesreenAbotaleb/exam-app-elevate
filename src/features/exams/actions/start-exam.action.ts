"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function startExam(diplomaSlug: string, examId: string) {
    const store = await cookies();

    store.set("exam-id", examId, {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 3, // 3h, longer than your longest exam
    });

    redirect(`/diplomas/${diplomaSlug}/exam`);
}