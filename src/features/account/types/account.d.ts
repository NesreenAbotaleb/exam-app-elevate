export type AccountTab = "profile" | "password";

export interface ProfileFormValues {
  firstName: string;
  lastName: string;
  email: string;
  countryCode: string;
  phone: string;
}

export interface AccountUser extends ProfileFormValues {
  username: string;
}

export interface ProfileFormProps {
  user: AccountUser;
}

export interface DeleteAccountDialogProps {
  onConfirm: () => void;
  isPending?: boolean;
}

export type UserRole = "ADMIN" | "USER"; 

export interface ApiUser {
  id: string;
  username: string;
  email: string;
  phone: string;
  firstName: string;
  lastName: string;
  profilePhoto: string | null;
  emailVerified: boolean;
  phoneVerified: boolean;
  role: UserRole;
  createdAt: string;
  updatedAt: string;
}

export interface GetProfileResponse {
  user: ApiUser;
}

export type ActionResult<T> =
  | { ok: true; data: T }
  | { ok: false; message: string };

export interface UpdateProfilePayload {
  firstName: string;
  lastName: string;
  phone: string;
  profilePhoto?: string;
}
export type UpdateProfileResponse = GetProfileResponse;

export interface RequestEmailChangePayload {
  newEmail: string;
}
export interface RequestEmailChangeResponse {
  message: string;
  code?: string; // dev-only, never show or use it
}

export interface VerifyEmailChangePayload {
  code: string;
}
export interface VerifyEmailChangeResponse {
  message: string;
}

export type EmailChangeStep = 1 | 2;

export interface ChangeEmailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentEmail: string;
}

export interface ChangeEmailStepProps {
  currentEmail: string;
  defaultEmail: string;
  onSuccess: (email: string) => void;
}

export interface VerifyOtpStepProps {
  email: string;
  onEdit: () => void;
  onSuccess: () => void;
}

export type DeleteAccountResponse = {
  message: string;
};