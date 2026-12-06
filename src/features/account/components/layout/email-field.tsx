"use client";

import Link from "next/link";
import { Pencil } from "lucide-react";
import { Controller, useFormContext } from "react-hook-form";
import { Field, FieldLabel } from "@/shared/components/ui/field";
import { Input } from "@/shared/components/ui/input";
import type { ProfileFormValues } from "./../../types/account";

export default function EmailField() {
  const { control } = useFormContext<ProfileFormValues>();

  return (
    <Controller
      control={control}
      name="email"
      render={({ field }) => (
        <Field>
          <div className="flex items-center justify-between">
            <FieldLabel htmlFor="email">Email</FieldLabel>
            <Link
              href="/account/change-email"
              className="flex items-center gap-1 text-xs text-blue-600"
            >
              <Pencil className="size-3" /> Change
            </Link>
          </div>
          <Input {...field} id="email" type="email" readOnly />
        </Field>
      )}
    />
  );
}