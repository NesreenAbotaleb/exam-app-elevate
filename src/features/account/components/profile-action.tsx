// components/profile-actions.tsx
import { Button } from "@/shared/components/ui/button";
import DeleteAccountDialog from "./delete-account-dialog";

export default function ProfileActions({
  isSubmitting,
}: {
  isSubmitting: boolean;
}) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <DeleteAccountDialog onConfirm={() => { /* TODO: useDeleteAccount */ }} />
      <Button type="submit" disabled={isSubmitting} className="bg-blue-600 hover:bg-blue-700">
        Save Changes
      </Button>
    </div>
  );
}