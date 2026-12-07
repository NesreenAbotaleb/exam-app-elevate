"use client";

import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FieldGroup } from "@/shared/components/ui/field";
import { profileSchema } from "./../../schemas/profile.schema";
import { useUpdateProfile } from "./../../hooks/use-update-profile";
import { toApiPhone } from "./../../utils/phone";
import type {
  ProfileFormProps,
  ProfileFormValues,
} from "./../../types/account.d";
import ProfileNameFields from "./profile-name-fields";
import UsernameField from "./username-field";
import EmailField from "./email-field";
import PhoneField from "./phone-field";
import ProfileActions from "./../profile-action";

export default function ProfileForm({ user }: ProfileFormProps) {
  const { username, ...formValues } = user;
  const { mutate, isPending } = useUpdateProfile();

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    values: formValues, // re-syncs the form when the server sends a fresh user
  });

  const onSubmit = ({
    firstName,
    lastName,
    countryCode,
    phone,
  }: ProfileFormValues) => {
    mutate({
      firstName,
      lastName,
      phone: toApiPhone(countryCode, phone),
    });
  };

  return (
  <FormProvider {...form}>
    <form onSubmit={form.handleSubmit(onSubmit)} className="w-full">
      <FieldGroup
        className={[
          "gap-6",
          // labels: same size/color everywhere (fixes the small Username label)
          "[&_label]:text-base [&_label]:font-medium [&_label]:text-foreground",
          // inputs: taller, larger text
          "[&_input]:h-11 [&_input]:text-base",
        ].join(" ")}
      >
        <ProfileNameFields />
        <UsernameField value={username} />
        <EmailField />
        <PhoneField />
        <ProfileActions isSubmitting={isPending} />
      </FieldGroup>
    </form>
  </FormProvider>
);
}