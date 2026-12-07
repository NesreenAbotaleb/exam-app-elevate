import { Lock, UserCircle } from "lucide-react";
import { TabsList, TabsTrigger } from "@/shared/components/ui/tabs";
import LogoutButton from "./logout-button";


const triggerClass =
  "h-11 flex-none gap-2 px-3 text-base " +
  "data-active:bg-blue-50 data-active:text-blue-600";

export default function AccountTabsList() {
  return (
    <div className="flex w-full shrink-0 flex-col justify-between gap-8 bg-white p-4 md:w-64">
      <TabsList className="w-full gap-1 bg-transparent p-0">
        <TabsTrigger value="profile" className={triggerClass}>
          <UserCircle className="size-5" /> Profile
        </TabsTrigger>
        <TabsTrigger value="password" className={triggerClass}>
          <Lock className="size-5" /> Change Password
        </TabsTrigger>
      </TabsList>

      <LogoutButton />
    </div>
  );
}