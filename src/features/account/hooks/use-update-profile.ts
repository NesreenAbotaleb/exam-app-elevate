// hooks/use-update-profile.ts
"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { updateProfileAction } from "../apis/update-profile.action";
import type { UpdateProfilePayload } from "../types/account";

export function useUpdateProfile() {
  const router = useRouter();

  return useMutation({
    mutationFn: async (payload: UpdateProfilePayload) => {
      const res = await updateProfileAction(payload);
      if (!res.ok) throw new Error(res.message);
      return res.data;
    },
    onSuccess: () => {
      toast.success("Profile updated successfully");
      router.refresh();
    },
    onError: (err: Error) => toast.error(err.message),
  });
}