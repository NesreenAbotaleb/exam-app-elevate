"use client";

import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FieldGroup } from "@/shared/components/ui/field";
import { profileSchema } from "./../../schemas/profile.schema";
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
  const { username, ...defaultValues } = user;

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues,
  });

  const onSubmit = (values: ProfileFormValues) => {
    // username & email are not editable, so only send the editable fields
    const { firstName, lastName, countryCode, phone } = values;
    console.log({ firstName, lastName, countryCode, phone });
    // TODO: useUpdateProfile mutation
  };

  return (
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <FieldGroup>
          <ProfileNameFields />
          <UsernameField value={username} />
          <EmailField />
          <PhoneField />
          <ProfileActions isSubmitting={form.formState.isSubmitting} />
        </FieldGroup>
      </form>
    </FormProvider>
  );
}