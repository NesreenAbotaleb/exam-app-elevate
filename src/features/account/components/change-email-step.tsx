// src/features/account/components/change-email-step.tsx
"use client";

import { useMemo } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronRight } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/shared/components/ui/field";
import { Input } from "@/shared/components/ui/input";
import {
  StepDialogBody,
  StepDialogFooter,
} from "@/shared/components/ui/step-dialog/step-dialog";
import {
  createChangeEmailSchema,
  type ChangeEmailValues,
} from "./../schemas/email-change.schema";
import { useRequestEmailChange } from "./../hooks/use-request-email-change";
import type { ChangeEmailStepProps } from "./../types/account.d";

export default function ChangeEmailStep({
  currentEmail,
  defaultEmail,
  onSuccess,
}: ChangeEmailStepProps) {
  const { mutate, isPending } = useRequestEmailChange();
  const schema = useMemo(
    () => createChangeEmailSchema(currentEmail),
    [currentEmail],
  );

  const { control, handleSubmit } = useForm<ChangeEmailValues>({
    resolver: zodResolver(schema),
    defaultValues: { newEmail: defaultEmail },
  });

  const onSubmit = ({ newEmail }: ChangeEmailValues) =>
    mutate({ newEmail }, { onSuccess: () => onSuccess(newEmail) });

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <StepDialogBody subtitle="Enter your new email">
        <Controller
          control={control}
          name="newEmail"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="newEmail">Email</FieldLabel>
              <Input
                {...field}
                id="newEmail"
                type="email"
                placeholder="user@example.com"
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </StepDialogBody>

      <StepDialogFooter>
        <Button
          type="submit"
          disabled={isPending}
          className="h-12 w-full rounded-none bg-blue-600 hover:bg-blue-700"
        >
          Next <ChevronRight className="size-4" />
        </Button>
      </StepDialogFooter>
    </form>
  );
}