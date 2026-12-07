"use server";

import { accountFetch } from "./account-fetch";
import type {
  RequestEmailChangePayload,
  RequestEmailChangeResponse,
} from "../types/account";

export async function requestEmailChangeAction(
  payload: RequestEmailChangePayload,
) {
  return accountFetch<RequestEmailChangeResponse>("/users/email/request", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}