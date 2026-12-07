import "server-only";
import { cookies } from "next/headers";
import { getToken } from "next-auth/jwt";
import type { ActionResult } from "./../types/account.d";

export async function accountFetch<T>(
  path: string,
  init: RequestInit = {},
): Promise<ActionResult<T>> {
  const jwt = await getToken({
     req: { cookies: await cookies(), headers: {} } as never,
   });

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${path}`, {
      ...init,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${jwt?.token}`,
      },
      cache: "no-store",
    });

    const body = await res.json().catch(() => null);

    console.log("accountFetch", path, res.status, body);

    if (!res.ok) {
      return { ok: false, message: body?.message ?? "Something went wrong" };
    }
    return { ok: true, data: body as T };
  } catch {
    return { ok: false, message: "Network error, please try again" };
  }
}