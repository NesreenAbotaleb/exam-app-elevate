// api/get-profile.api.ts
import "server-only";
import { cookies } from "next/headers";
import { getToken } from "next-auth/jwt";
import type { GetProfileResponse } from "./../types/account.d";

export async function getProfile(): Promise<GetProfileResponse> {
  const jwt = await getToken({
    req: { cookies: await cookies(), headers: {} } as never,
  });

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/profile`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${jwt?.token}`,
    },
    cache: "no-store",
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(`Failed to fetch profile (${res.status})`);
  }

  return data.payload as GetProfileResponse;
}
