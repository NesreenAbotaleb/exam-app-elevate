// src/features/account/components/verify-otp-step.tsx
"use client";

import { useState } from "react";
import { Button } from "@/shared/components/ui/button";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/shared/components/ui/input-otp";
import {
  StepDialogBody,
  StepDialogFooter,
} from "@/shared/components/ui/step-dialog/step-dialog";
import { useCountdown } from "./../hooks/use-countdown";
import { useRequestEmailChange } from "./../hooks/use-request-email-change";
import { useVerifyEmailChange } from "./../hooks/use-verify-email-change";
import type { VerifyOtpStepProps } from "./../types/account.d";

const OTP_LENGTH = 6;

export default function VerifyOtpStep({
  email,
  onEdit,
  onSuccess,
}: VerifyOtpStepProps) {
  const [code, setCode] = useState("");
  const { left, reset } = useCountdown(60);
  const verify = useVerifyEmailChange();
  const resend = useRequestEmailChange();

  const handleVerify = (value = code) =>
    verify.mutate({ code: value }, { onSuccess });

  const handleResend = () =>
    resend.mutate({ newEmail: email }, { onSuccess: reset });

  return (
    <>
      <StepDialogBody subtitle="Verify OTP">
        <p className="-mt-3 font-mono text-sm text-gray-500">
          Please enter the 6-digits code we have sent to:{" "}
          <span className="text-gray-800">{email}.</span>{" "}
          <button
            type="button"
            onClick={onEdit}
            className="text-blue-600 underline"
          >
            Edit
          </button>
        </p>

        <div className="flex justify-center">
          <InputOTP
            maxLength={OTP_LENGTH}
            value={code}
            onChange={setCode}
            onComplete={handleVerify}
            disabled={verify.isPending}
          >
            <InputOTPGroup className="gap-3">
              {Array.from({ length: OTP_LENGTH }).map((_, i) => (
                <InputOTPSlot key={i} index={i} className="size-10 border" />
              ))}
            </InputOTPGroup>
          </InputOTP>
        </div>

        <p className="text-center font-mono text-sm text-gray-500">
          {left > 0 ? (
            <>You can request another code in: {left}s</>
          ) : (
            <button
              type="button"
              onClick={handleResend}
              disabled={resend.isPending}
              className="text-blue-600 underline"
            >
              Resend code
            </button>
          )}
        </p>
      </StepDialogBody>

      <StepDialogFooter>
        <Button
          type="button"
          onClick={() => handleVerify()}
          disabled={code.length < OTP_LENGTH || verify.isPending}
          className="h-12 w-full rounded-none bg-blue-600 hover:bg-blue-700"
        >
          Verify Code
        </Button>
      </StepDialogFooter>
    </>
  );
}