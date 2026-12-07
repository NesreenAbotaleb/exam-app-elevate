// hooks/use-verify-email-change.ts
"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { verifyEmailChangeAction } from "../apis/verify-email-change.action";
import type { VerifyEmailChangePayload } from "../types/account";

export function useVerifyEmailChange() {
  const router = useRouter();

  return useMutation({
    mutationFn: async (payload: VerifyEmailChangePayload) => {
      const res = await verifyEmailChangeAction(payload);
      if (!res.ok) throw new Error(res.message);
      return res.data;
    },
    onSuccess: () => {
      toast.success("Email changed successfully");
      router.refresh();
    },
    onError: (err: Error) => toast.error(err.message),
  });
}