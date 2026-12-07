"use client";

import { TriangleAlert, X } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/shared/components/ui/alert-dialog";
import { Button } from "@/shared/components/ui/button";
import type { DeleteAccountDialogProps } from "./../types/account";

export default function DeleteAccountDialog({
  onConfirm,
  isPending,
}: DeleteAccountDialogProps) {
  return (
    <AlertDialog>
      <AlertDialogTrigger
        render={
          <Button
            type="button"
            variant="ghost"
            className="h-11 bg-red-50 text-base text-red-600 hover:bg-red-100 hover:text-red-600 items-center"
          />
        }
      >
        Delete My Account
      </AlertDialogTrigger>

      <AlertDialogContent className="gap-0 overflow-hidden p-0 sm:max-w-md">
        {/* Close (X) button */}
        <AlertDialogCancel
          aria-label="Close"
          className="absolute top-4 right-4 size-8 border-0 bg-transparent p-0 text-muted-foreground hover:bg-transparent hover:text-foreground"
        >
          <X className="size-4" />
        </AlertDialogCancel>

        <AlertDialogHeader className="flex flex-col items-center gap-0 px-6 pt-12 pb-8 text-center justify-center-safe">
          {/* Concentric warning icon */}
          <div className="mb-6 flex size-20 items-center justify-center rounded-full bg-red-50 self-center">
            <div className="flex size-14 items-center justify-center rounded-full bg-red-100">
              <TriangleAlert className="size-7 text-red-600" />
            </div>
          </div>

          <AlertDialogTitle className="text-lg font-medium text-red-600">
            Are you sure you want to delete your account?
          </AlertDialogTitle>
          <AlertDialogDescription className="mt-2 text-sm">
            This action is permanent and cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter className="mx-0 mb-0 grid grid-cols-2 gap-4 border-t bg-gray-50 p-6">
          <AlertDialogCancel className="h-11 bg-gray-200 text-base text-foreground hover:bg-gray-300">
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            disabled={isPending}
            onClick={onConfirm}
            className="h-11 bg-red-600 text-base text-white hover:bg-red-700"
          >
            {isPending ? "Deleting..." : "Yes, delete"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}