"use server";

import { accountFetch } from "./account-fetch";
import type {
  UpdateProfilePayload,
  UpdateProfileResponse,
} from "../types/account";

export async function updateProfileAction(payload: UpdateProfilePayload) {
  return accountFetch<UpdateProfileResponse>("/users/profile", {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
}