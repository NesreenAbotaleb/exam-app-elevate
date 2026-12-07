// src/shared/components/step-dialog.tsx
"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog";
import { Stepper } from "@/features/auth/components/register/stepper";
import type {
  StepDialogBodyProps,
  StepDialogFooterProps,
  StepDialogProps,
} from "@/shared/types/step-dialog.d";

export function StepDialog({
  open,
  onOpenChange,
  title,
  currentStep,
  totalSteps,
  children,
}: StepDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="gap-0 overflow-hidden rounded-none p-0 sm:max-w-lg">
        <div className="space-y-6 px-6 pt-6">
          <Stepper total={totalSteps} current={currentStep} />

          <DialogHeader>
            <DialogTitle className="text-3xl font-bold text-gray-800">
              {title}
            </DialogTitle>
          </DialogHeader>
        </div>

        {children}
      </DialogContent>
    </Dialog>
  );
}

export function StepDialogBody({ subtitle, children }: StepDialogBodyProps) {
  return (
    <div className="space-y-6 p-6">
      <h3 className="text-2xl font-semibold text-blue-600">{subtitle}</h3>
      {children}
    </div>
  );
}

export function StepDialogFooter({ children }: StepDialogFooterProps) {
  return <div className="border-t bg-gray-50 p-6">{children}</div>;
}