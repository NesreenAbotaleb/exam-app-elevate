"use server";

import { cookies } from "next/headers";
import { getToken } from "next-auth/jwt";
import type { Response } from "@/shared/types/api";
import type {
  SubmitExamInput,
  SubmitExamPayload,
} from "@/shared/types/diplomas/submission";

export async function submitExam(
  input: SubmitExamInput
): Promise<Response<SubmitExamPayload>> {
  const jwt = await getToken({
    req: { cookies: await cookies(), headers: {} } as never,
  });

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/submissions`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${jwt?.token}`,
      },
      body: JSON.stringify(input),
      cache: "no-store",
    });

    return await res.json();
  } catch {
    return { status: false, code: 500, message: "Could not reach the server" };
  }
}