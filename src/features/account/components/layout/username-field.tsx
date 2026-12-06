// components/username-field.tsx
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";

// Not part of the form state: it's display-only, so `disabled` is safe here
export default function UsernameField({ value }: { value: string }) {
  return (
    <div className="space-y-2">
      <Label htmlFor="username">Username</Label>
      <Input id="username" value={value} disabled className="bg-gray-100" />
    </div>
  );
}