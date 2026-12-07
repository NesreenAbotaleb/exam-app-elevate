// utils/phone.ts
export function toApiPhone(countryCode: string, phone: string) {
  // keep digits only and drop any leading zeros the user typed
  const digits = phone.replace(/\D/g, "").replace(/^0+/, "");

  // the backend expects the local Egyptian format: 01XXXXXXXXX
  if (countryCode === "+20") return `0${digits}`;

  return `${countryCode}${digits}`;
}