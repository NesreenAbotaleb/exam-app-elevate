"use client";

import { Controller, useFormContext } from "react-hook-form";
import { Field, FieldError, FieldLabel } from "@/shared/components/ui/field";
import { Input } from "@/shared/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { COUNTRY_CODES } from "./../../constants/account.const";
import type { ProfileFormValues } from "./../../types/account";

export default function PhoneField() {
  const {
    control,
    formState: { errors },
  } = useFormContext<ProfileFormValues>();

  const error = errors.phone ?? errors.countryCode;

  return (
    <Field data-invalid={!!error}>
      <FieldLabel htmlFor="phone">Phone</FieldLabel>
      <div className="flex gap-2">
        <Controller
          control={control}
          name="countryCode"
          render={({ field }) => (
            <Select value={field.value} onValueChange={field.onChange}>
              <SelectTrigger
                className="w-36 text-base data-[size=default]:h-11"
                aria-label="Country code"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {COUNTRY_CODES.map((c) => (
                  <SelectItem key={c.value} value={c.value}>
                    {c.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
        <Controller
          control={control}
          name="phone"
          render={({ field }) => (
            <Input
              {...field}
              id="phone"
              inputMode="tel"
              className="h-11 text-base md:text-base"
              aria-invalid={!!errors.phone}
            />
          )}
        />
      </div>
      {error && <FieldError errors={[error]} />}
    </Field>
  );
}
