import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, XCircle, RotateCcw, Loader2 } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useSubmitDecision } from "@/features/registrations/registrations-queries";
import {
  decisionReasonSchema,
  type DecisionReasonValues,
} from "@/features/registrations/registrations-schema";
import type { Registration, RegistrationStatus } from "@/features/registrations/types";
import { REGISTRATION_STATUS_LABELS } from "@/features/registrations/types";
import { REGISTRATION_STATUS_TONE } from "@/features/registrations/status-tone";
import { StatusBadge } from "@/components/common/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

type NegativeDecision = Extract<RegistrationStatus, "rejected" | "returned">;

const DIALOG_COPY: Record<NegativeDecision, { title: string; description: string; cta: string }> = {
  rejected: {
    title: "Reject this registration",
    description: "The applicant will be notified. This action requires a documented reason (SRS rule BR-7).",
    cta: "Reject Registration",
  },
  returned: {
    title: "Return for correction",
    description: "The applicant can resubmit after addressing the issue you describe below.",
    cta: "Return for Correction",
  },
};

export function DecisionPanel({ registration }: { registration: Registration }) {
  const { user } = useAuth();
  const { mutate, isPending } = useSubmitDecision();
  const [openDialog, setOpenDialog] = useState<NegativeDecision | null>(null);

  const form = useForm<DecisionReasonValues>({
    resolver: zodResolver(decisionReasonSchema),
    defaultValues: { reason: "" },
  });

  function handleApprove() {
    if (!user) return;
    mutate({ id: registration.id, decision: "approved", reviewerName: user.fullName });
  }

  function handleNegativeSubmit(values: DecisionReasonValues) {
    if (!user || !openDialog) return;
    mutate(
      { id: registration.id, decision: openDialog, reason: values.reason, reviewerName: user.fullName },
      {
        onSuccess: () => {
          setOpenDialog(null);
          form.reset();
        },
      },
    );
  }

  if (registration.status !== "pending_review") {
    return (
      <Card>
        <CardContent className="p-5">
          <div className="mb-3 text-xs font-bold tracking-wide text-primary uppercase">Decision</div>
          <StatusBadge
            label={REGISTRATION_STATUS_LABELS[registration.status]}
            tone={REGISTRATION_STATUS_TONE[registration.status]}
          />
          {registration.reviewedBy && (
            <p className="mt-3 text-sm text-muted-foreground">
              Reviewed by <span className="font-medium text-foreground">{registration.reviewedBy}</span> on{" "}
              {registration.reviewedDate &&
                new Date(registration.reviewedDate).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
            </p>
          )}
          {registration.decisionReason && (
            <div className="mt-3 rounded-lg bg-muted/50 p-3 text-sm text-foreground">
              {registration.decisionReason}
            </div>
          )}
          {registration.registrationNumber && (
            <div className="mt-4">
              <div className="text-xs font-medium text-muted-foreground">Registration Number</div>
              <div className="font-identifier mt-1 inline-block rounded-md border border-dashed border-primary/40 bg-accent px-3 py-1.5 text-sm font-semibold text-primary">
                {registration.registrationNumber}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <Card>
        <CardContent className="p-5">
          <div className="mb-3 text-xs font-bold tracking-wide text-primary uppercase">Decision</div>
          <p className="mb-4 text-sm text-muted-foreground">
            Review the applicant's details and documents before deciding. A Bureau Officer cannot approve their
            own submission (SRS rule BR-2).
          </p>
          <div className="flex flex-col gap-2">
            <Button onClick={handleApprove} disabled={isPending} className="bg-success text-success-foreground hover:bg-success/90">
              {isPending ? <Loader2 className="animate-spin" /> : <CheckCircle2 />}
              Approve
            </Button>
            <Button variant="outline" disabled={isPending} onClick={() => setOpenDialog("returned")}>
              <RotateCcw />
              Request Correction
            </Button>
            <Button
              variant="outline"
              disabled={isPending}
              onClick={() => setOpenDialog("rejected")}
              className="border-destructive/30 text-destructive hover:bg-destructive/10 hover:text-destructive"
            >
              <XCircle />
              Reject
            </Button>
          </div>
        </CardContent>
      </Card>

      <Dialog open={openDialog !== null} onOpenChange={(open) => !open && setOpenDialog(null)}>
        <DialogContent>
          {openDialog && (
            <>
              <DialogHeader>
                <DialogTitle>{DIALOG_COPY[openDialog].title}</DialogTitle>
                <DialogDescription>{DIALOG_COPY[openDialog].description}</DialogDescription>
              </DialogHeader>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(handleNegativeSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="reason"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Reason</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Explain what needs to change or why this application doesn't qualify..."
                            className="min-h-28 resize-none"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <DialogFooter>
                    <Button type="button" variant="outline" onClick={() => setOpenDialog(null)}>
                      Cancel
                    </Button>
                    <Button type="submit" disabled={isPending}>
                      {isPending && <Loader2 className="animate-spin" />}
                      {DIALOG_COPY[openDialog].cta}
                    </Button>
                  </DialogFooter>
                </form>
              </Form>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
