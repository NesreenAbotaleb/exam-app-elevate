import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { getToken } from "next-auth/jwt";
import { notFound } from "next/navigation";
import { Question } from "@/shared/types/diplomas/exam";
import type { Response } from "@/shared/types/api";

type GetQuestionsParams = {
  sortBy?: "title" | "createdAt";
  sortOrder?: "asc" | "desc";
  immutable?: boolean;
  search?: string;
};

type QuestionsPayload = { questions: Question[] };

export const getQuestions = cache(
  async (examId: string, params: GetQuestionsParams = {}): Promise<Question[]> => {
    const jwt = await getToken({
      req: { cookies: await cookies(), headers: {} } as never,
    });

    const query = new URLSearchParams();
    if (params.sortBy) query.set("sortBy", params.sortBy);
    if (params.sortOrder) query.set("sortOrder", params.sortOrder);
    if (params.immutable !== undefined) query.set("immutable", String(params.immutable));
    if (params.search?.trim()) query.set("search", params.search.trim().slice(0, 200));

    const qs = query.toString();
    const url = `${process.env.NEXT_PUBLIC_API_URL}/questions/exam/${examId}${qs ? `?${qs}` : ""}`;

    const res = await fetch(url, {
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${jwt?.token}`,
      },
      cache: "no-store",
    });

    if (res.status === 404) {
      console.error("getQuestions 404 →", res.url);
      notFound();
    }

    const result: Response<QuestionsPayload> = await res.json();

    if (!result.status) {
      throw new Error(result.message || `Failed to load questions (${result.code})`);
    }

    return result.payload?.questions ?? [];
  }
);