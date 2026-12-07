// components/profile-actions.tsx
import { Button } from "@/shared/components/ui/button";
import DeleteAccountDialog from "./delete-account-dialog";
import {deleteAccountAction} from "@/features/account/apis/delete-account.action";
import { signOut } from "next-auth/react";

export default function ProfileActions({
  isSubmitting,
}: {
  isSubmitting: boolean;
}) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <DeleteAccountDialog
        onConfirm={() => {
          deleteAccountAction().then(async (res) => {
            if (res.ok) {
              await signOut({ callbackUrl: "/login" });
            } else {
              alert(res.message);
            }
          });
        }}
      />
      <Button
        type="submit"
        disabled={isSubmitting}
        className="h-11 bg-blue-600 text-base hover:bg-blue-700"
      >
        Save Changes
      </Button>
    </div>
  );
}
