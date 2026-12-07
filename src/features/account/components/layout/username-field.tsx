import { Field, FieldLabel } from "@/shared/components/ui/field";
import { Input } from "@/shared/components/ui/input";

export default function UsernameField({ value }: { value: string }) {
  return (
    <Field>
      <FieldLabel htmlFor="username">Username</FieldLabel>
      <Input
        id="username"
        value={value}
        disabled
        className="h-11 bg-gray-100 text-base md:text-base"
      />
    </Field>
  );
}