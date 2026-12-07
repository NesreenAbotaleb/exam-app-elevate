"use server";

import { accountFetch } from "./account-fetch";
import type {
  VerifyEmailChangePayload,
  VerifyEmailChangeResponse,
} from "../types/account";

export async function verifyEmailChangeAction(
  payload: VerifyEmailChangePayload,
) {
  return accountFetch<VerifyEmailChangeResponse>("/users/email/confirm", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}