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
      className="flex flex-col gap-4 md:flex-row"
    >
      <AccountTabsList />

      <div className="flex-1 bg-white p-4">
        <TabsContent value="profile" className="mt-0">
          <ProfileForm user={user} />
        </TabsContent>
        <TabsContent value="password" className="mt-0">
          <ChangePasswordForm />
        </TabsContent>
      </div>
    </Tabs>
  );
}