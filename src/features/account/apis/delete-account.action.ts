"use server";

import { deleteAccount } from "./delete-account.api";

export async function deleteAccountAction() {
  try {
    const data = await deleteAccount();
    return { ok: true as const, data };
  } catch (e) {
    return {
      ok: false as const,
      message: e instanceof Error ? e.message : "Something went wrong",
    };
  }
}