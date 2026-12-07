// utils/map-profile.ts
import { COUNTRY_CODES, DEFAULT_COUNTRY_CODE } from "../constants/account.const";
import type { AccountUser, ApiUser } from "../types/account";

function splitPhone(phone: string) {
  // longest code first so "+966" isn't matched by a shorter prefix
  const code = COUNTRY_CODES.map((c) => c.value)
    .sort((a, b) => b.length - a.length)
    .find((c) => phone.startsWith(c));

  if (code) return { countryCode: code, phone: phone.slice(code.length) };

  return { countryCode: DEFAULT_COUNTRY_CODE, phone: phone.replace(/^0/, "") };
}

export function toAccountUser(user: ApiUser): AccountUser {
  return {
    firstName: user?.firstName,
    lastName: user?.lastName,
    username: user?.username,
    email: user?.email,
    ...splitPhone(user?.phone ?? ""),
  };
}