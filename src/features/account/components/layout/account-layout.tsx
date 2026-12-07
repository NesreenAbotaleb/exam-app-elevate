"use client";

import { Tabs, TabsContent } from "@/shared/components/ui/tabs";
import AccountTabsList from "./account-tabs-list";
import ProfileForm from "./profile-form";
import ChangePasswordForm from "./../change-password-form";
import type { AccountUser } from "./../../types/account.d";

export default function AccountLayout({ user }: { user: AccountUser }) {
  return (
    <Tabs
      defaultValue="profile"
      orientation="vertical"
      className="h-full gap-4 max-md:flex-col"
    >
      <AccountTabsList />

      <TabsContent value="profile" className="bg-white p-4">
        <ProfileForm user={user} />
      </TabsContent>

      <TabsContent value="password" className="bg-white p-4">
        {/* change password form */}
      </TabsContent>
    </Tabs>
  );
}
