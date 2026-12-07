"use client";

import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { requestEmailChangeAction } from "../apis/request-email-change.action";
import type { RequestEmailChangePayload } from "../types/account";

export function useRequestEmailChange() {
  return useMutation({
    mutationFn: async (payload: RequestEmailChangePayload) => {
      const res = await requestEmailChangeAction(payload);
      if (!res.ok) throw new Error(res.message);
      return res.data;
    },
    onError: (err: Error) => toast.error(err.message),
  });
}