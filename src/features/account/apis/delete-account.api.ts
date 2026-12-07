import "server-only";
import { cookies } from "next/headers";
import { getToken } from "next-auth/jwt";
import type { DeleteAccountResponse } from "./../types/account.d";

export async function deleteAccount(): Promise<DeleteAccountResponse> {
  const jwt = await getToken({
    req: { cookies: await cookies(), headers: {} } as never,
  });

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/account`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${jwt?.token}`,
    },
    cache: "no-store",
  });

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    // 403 = super admin accounts can't be deleted
    throw new Error(data?.message ?? `Failed to delete account (${res.status})`);
  }

  return data as DeleteAccountResponse;
}