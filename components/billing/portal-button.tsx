"use client";

import { Loader2 } from "lucide-react";
import { useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { BillingNotEnabledError, billingService } from "@/lib/billing";

interface PortalButtonProps {
  children?: React.ReactNode;
  className?: string;
  variant?:
    | "default"
    | "destructive"
    | "outline"
    | "secondary"
    | "ghost"
    | "link";
}

export function PortalButton({
  children,
  className,
  variant = "outline",
}: PortalButtonProps) {
  const [isPending, startTransition] = useTransition();
  const isEnabled = billingService.isEnabled();

  const handlePortal = () => {
    if (!isEnabled) {
      toast.error("Billing is not configured. Please contact support.");
      return;
    }

    startTransition(async () => {
      try {
        await billingService.portal();
      } catch (error) {
        console.error("Portal error:", error);

        if (error instanceof BillingNotEnabledError) {
          toast.error("Billing is not configured. Please contact support.");
        } else if (error instanceof Error) {
          toast.error(
            error.message ||
              "Failed to access billing portal. Please try again."
          );
        } else {
          toast.error("Something went wrong. Please try again.");
        }
      }
    });
  };

  return (
    <Button
      aria-busy={isPending}
      className={className}
      disabled={isPending || !isEnabled}
      onClick={handlePortal}
      variant={variant}
    >
      {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      {children || "Manage Billing"}
    </Button>
  );
}
