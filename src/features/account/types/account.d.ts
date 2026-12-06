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