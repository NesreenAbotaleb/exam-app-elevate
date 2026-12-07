// src/features/account/components/change-email-dialog.tsx
"use client";

import { useState } from "react";
import { StepDialog } from "@/shared/components/ui/step-dialog/step-dialog";
import ChangeEmailStep from "./change-email-step";
import VerifyOtpStep from "./verify-otp-step";
import type {
  ChangeEmailDialogProps,
  EmailChangeStep,
} from "./../types/account.d";

export default function ChangeEmailDialog({
  open,
  onOpenChange,
  currentEmail,
}: ChangeEmailDialogProps) {
  const [step, setStep] = useState<EmailChangeStep>(1);
  const [newEmail, setNewEmail] = useState("");

  const handleOpenChange = (next: boolean) => {
    onOpenChange(next);
    if (!next) {
      setStep(1);
      setNewEmail("");
    }
  };

  return (
    <StepDialog
      open={open}
      onOpenChange={handleOpenChange}
      title="Change Email"
      currentStep={step}
      totalSteps={2}
    >
      {step === 1 ? (
        <ChangeEmailStep
          currentEmail={currentEmail}
          defaultEmail={newEmail}
          onSuccess={(email) => {
            setNewEmail(email);
            setStep(2);
          }}
        />
      ) : (
        <VerifyOtpStep
          email={newEmail}
          onEdit={() => setStep(1)}
          onSuccess={() => handleOpenChange(false)}
        />
      )}
    </StepDialog>
  );
}