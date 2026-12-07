// src/shared/types/step-dialog.d.ts
import type { ReactNode } from "react";

export interface StepDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  currentStep: number;
  totalSteps: number;
  children: ReactNode;
}

export interface StepDialogBodyProps {
  subtitle: string;
  children?: ReactNode;
}

export interface StepDialogFooterProps {
  children: ReactNode;
}