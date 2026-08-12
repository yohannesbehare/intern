import { AlertTriangle, CheckCircle2 } from "lucide-react";
import type { RegistrationFormControl } from "@/features/citizen-portal/registration-wizard/schema";
import { DUPLICATE_TEST_NATIONAL_ID } from "@/features/citizen-portal/registration-wizard/schema";
import { VerifyIllustration } from "@/components/common/illustrations";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

interface PersonalStepProps {
  control: RegistrationFormControl;
  nationalIdValue: string;
  duplicateChecked: boolean;
  isDuplicate: boolean;
  onVerify: () => void;
}

export function PersonalStep({ control, nationalIdValue, duplicateChecked, isDuplicate, onVerify }: PersonalStepProps) {
  return (
    <div className="grid gap-8 md:grid-cols-3">
      <div className="md:col-span-2">
        <h2 className="text-lg font-bold text-foreground">Step 1 — Personal Information</h2>
        <p className="mt-1 mb-6 text-sm text-muted-foreground">
          We'll check your National ID for existing registrations before you continue.
        </p>

        <FormField
          control={control}
          name="nationalId"
          render={({ field }) => (
            <FormItem className="mb-5">
              <FormLabel>National ID</FormLabel>
              <div className="flex gap-2">
                <FormControl>
                  <Input placeholder="e.g. 0192837465012" className="font-identifier" {...field} />
                </FormControl>
                <Button type="button" variant="secondary" onClick={onVerify} className="shrink-0">
                  Verify
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Try <span className="font-identifier">{DUPLICATE_TEST_NATIONAL_ID}</span> to see the
                duplicate-detection flow.
              </p>
              <FormMessage />
              {duplicateChecked && nationalIdValue && (
                <DuplicateResult isDuplicate={isDuplicate} />
              )}
            </FormItem>
          )}
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <FormField
            control={control}
            name="fullName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Full Name</FormLabel>
                <FormControl>
                  <Input placeholder="Enter full legal name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={control}
            name="age"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Age</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="Enter age" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={control}
            name="location"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Location (Sub-city / Kebele)</FormLabel>
                <FormControl>
                  <Input placeholder="e.g. Bole Sub-city, Kebele 04" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Phone Number</FormLabel>
                <FormControl>
                  <Input type="tel" placeholder="09xx xxx xxx" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
      </div>

      <div className="hidden flex-col items-center justify-center rounded-xl bg-muted/50 p-6 md:flex">
        <VerifyIllustration className="w-full" />
        <p className="mt-2 text-center text-xs leading-relaxed text-muted-foreground">
          Your National ID is checked against existing records to prevent duplicate registrations.
        </p>
      </div>
    </div>
  );
}

function DuplicateResult({ isDuplicate }: { isDuplicate: boolean }) {
  if (isDuplicate) {
    return (
      <div className="mt-1 flex gap-3 rounded-lg border border-destructive/30 bg-destructive/10 p-4">
        <AlertTriangle className="size-5 shrink-0 text-destructive" />
        <div>
          <div className="text-sm font-semibold text-destructive">This citizen is already registered</div>
          <div className="mt-1 text-xs leading-relaxed text-destructive/90">
            A registration already exists for this National ID. Please contact your local WCHUO office
            to review the existing record before proceeding.
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="mt-1 flex items-center gap-3 rounded-lg border border-success/30 bg-success/10 p-4">
      <CheckCircle2 className="size-5 shrink-0 text-success" />
      <div className="text-sm font-semibold text-success">
        No existing registration found — you may continue.
      </div>
    </div>
  );
}
