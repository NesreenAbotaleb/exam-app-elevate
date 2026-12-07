import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { getToken } from "next-auth/jwt";
import { notFound } from "next/navigation";
import { Exam } from "@/shared/types/diplomas/exam";

type GetExamResponse = {
  status: boolean;
  code: number;
  payload: { exam: Exam };
};

export const getExam = cache(async (id: string): Promise<Exam> => {
  const jwt = await getToken({
    req: { cookies: await cookies(), headers: {} } as never,
  });

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/exams/${id}`, {
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${jwt?.token}`,
    },
    cache: "no-store",
  });

  const result = await res.json();
  // console.log("getExam res", result);

  if (res.status === 404) {
    console.error("getExam 404 →", res.url);
    notFound();
  }
  if (!res.ok) throw new Error(`Failed to load exam (${res.status})`);

  const data: GetExamResponse = result;
  return data.payload.exam;
});
