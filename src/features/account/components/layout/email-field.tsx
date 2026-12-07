// src/features/account/components/layout/email-field.tsx
"use client";

import { useState } from "react";
import { Pencil } from "lucide-react";
import { Controller, useFormContext } from "react-hook-form";
import { Field, FieldLabel } from "@/shared/components/ui/field";
import { Input } from "@/shared/components/ui/input";
import ChangeEmailDialog from "./../change-email-dialog";
import type { ProfileFormValues } from "./../../types/account.d";

export default function EmailField() {
  const { control } = useFormContext<ProfileFormValues>();
  const [open, setOpen] = useState(false);

  return (
    <Controller
      control={control}
      name="email"
      render={({ field }) => (
        <Field>
          <div className="flex items-center justify-between">
            <FieldLabel htmlFor="email">Email</FieldLabel>

            <button
              type="button"
              onClick={() => setOpen(true)}
              className="flex items-center gap-1 text-xs text-blue-600"
            >
              <Pencil className="size-3" /> Change
            </button>
          </div>

          <Input {...field} id="email" type="email" readOnly />

          <ChangeEmailDialog
            open={open}
            onOpenChange={setOpen}
            currentEmail={field.value}
          />
        </Field>
      )}
    />
  );
}