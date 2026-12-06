import { User } from "lucide-react";
import PageTemplate from "@/shared/components/page-template/page-template";
import AccountLayout from "@/features/account/components/layout/account-layout";


;
import { getProfile } from "@/features/account/apis/get-profile.api";
import { toAccountUser } from "@/features/account/hooks/map-profile";

export default async function AccountPage() {
  const { user } = await getProfile();
  return (
    <PageTemplate Header={{ title: "Account Settings", icon: <User /> }} >
      <AccountLayout user={toAccountUser(user)} />
    </PageTemplate>
  );
}