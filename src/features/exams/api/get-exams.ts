"use server";
import { cookies } from "next/headers";
import { getToken } from "next-auth/jwt";

export type Exam = {
    id: string;
    title: string;
    description: string;
    image: string;
    duration: number;
    questionsCount: number;
    diplomaId: string;
    diploma: { id: string; title: string };
    immutable: boolean;
    createdAt: string;
    updatedAt: string;
};

type ExamsPayload = {
    data: Exam[];
    metadata: { page: number; limit: number; total: number; totalPages: number };
};

type ApiResponse<T> =
    | { status: true; code: number; payload: T }
    | { status: false; code: number; message: string; errors: { path: string; message: string; messages: string[] }[] };

export async function getExams(diplomaId: string, page = 1): Promise<ExamsPayload> {
    const url = new URL(`${process.env.NEXT_PUBLIC_API_URL}/exams`);
    url.searchParams.set("diplomaId", diplomaId);
    url.searchParams.set("page", String(page));
    url.searchParams.set("limit", "12");

    const jwt = await getToken({ req: { cookies: await cookies(), headers: {} } as never });

    const res = await fetch(url, {
        headers: {  Authorization: `Bearer ${jwt?.token}` },
    });

    const json: ApiResponse<ExamsPayload> = await res.json();
    if (!json.status) throw new Error(json.message);

    return json.payload; // unwrapped, so `metadata` and `data` sit at the top level
}