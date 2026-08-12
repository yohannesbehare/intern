import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import {
  registrationSchema,
  STEP_FIELDS,
  DUPLICATE_TEST_NATIONAL_ID,
  type RegistrationFormValues,
} from "@/features/citizen-portal/registration-wizard/schema";
import { WizardProgress } from "@/features/citizen-portal/registration-wizard/wizard-progress";
import { PersonalStep } from "@/features/citizen-portal/registration-wizard/steps/personal-step";
import { BusinessStep } from "@/features/citizen-portal/registration-wizard/steps/business-step";
import { DocumentsStep } from "@/features/citizen-portal/registration-wizard/steps/documents-step";
import { ReviewStep } from "@/features/citizen-portal/registration-wizard/steps/review-step";
import { SuccessScreen } from "@/features/citizen-portal/registration-wizard/steps/success-screen";
import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const TOTAL_STEPS = 4;

function generateApplicationId(): string {
  const year = new Date().getFullYear();
  const suffix = String(Math.floor(100000 + Math.random() * 900000)).slice(0, 6);
  return `ADM-MSE-${year}-${suffix}`;
}

export function RegistrationWizard() {
  const [step, setStep] = useState(1);
  const [duplicateChecked, setDuplicateChecked] = useState(false);
  const [isDuplicate, setIsDuplicate] = useState(false);
  const [applicationId, setApplicationId] = useState<string | null>(null);

  const form = useForm<RegistrationFormValues>({
    resolver: zodResolver(registrationSchema),
    mode: "onSubmit",
    // Numeric fields (age/capital/employees) are validated as strings
    // (see schema.ts's numberField helper) so they start genuinely
    // empty here, matching what a blank <input> shows.
    defaultValues: {
      nationalId: "",
      fullName: "",
      age: "",
      location: "",
      phone: "",
      businessName: "",
      bizLocation: "",
      capital: "",
      employees: "",
      idDocUploaded: false,
      bizDocUploaded: false,
    },
  });

  const nationalIdValue = form.watch("nationalId");

  function handleVerify() {
    const value = form.getValues("nationalId");
    if (!value || value.trim().length < 8) {
      form.trigger("nationalId");
      return;
    }
    setDuplicateChecked(true);
    setIsDuplicate(value.trim() === DUPLICATE_TEST_NATIONAL_ID);
  }

  async function handleNext() {
    const fields = STEP_FIELDS[step];
    const valid = await form.trigger(fields);
    if (!valid) return;

    if (step === 1) {
      if (!duplicateChecked) {
        toast.error("Please verify your National ID before continuing.");
        return;
      }
      if (isDuplicate) {
        toast.error("This National ID is already registered. Contact your local office to proceed.");
        return;
      }
    }

    setStep((s) => Math.min(TOTAL_STEPS, s + 1));
  }

  function handleBack() {
    setStep((s) => Math.max(1, s - 1));
  }

  function handleSubmitFinal() {
    const id = generateApplicationId();
    setApplicationId(id);
    toast.success("Application submitted successfully.");
  }

  if (applicationId) {
    return (
      <Card>
        <CardContent className="p-6 md:p-10">
          <SuccessScreen applicationId={applicationId} />
        </CardContent>
      </Card>
    );
  }

  return (
    <div>
      <WizardProgress currentStep={step} />

      <Card className="mt-8">
        <CardContent className="p-6 md:p-8">
          <Form {...form}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (step === TOTAL_STEPS) {
                  form.handleSubmit(handleSubmitFinal)();
                } else {
                  handleNext();
                }
              }}
            >
              {step === 1 && (
                <PersonalStep
                  control={form.control}
                  nationalIdValue={nationalIdValue}
                  duplicateChecked={duplicateChecked}
                  isDuplicate={isDuplicate}
                  onVerify={handleVerify}
                />
              )}
              {step === 2 && <BusinessStep control={form.control} />}
              {step === 3 && <DocumentsStep form={form} />}
              {step === 4 && <ReviewStep values={form.getValues()} />}

              <div className="mt-8 flex items-center justify-between border-t pt-6">
                {step > 1 ? (
                  <Button type="button" variant="outline" onClick={handleBack}>
                    <ArrowLeft />
                    Back
                  </Button>
                ) : (
                  <span />
                )}

                {step < TOTAL_STEPS ? (
                  <Button type="submit">
                    Continue
                    <ArrowRight />
                  </Button>
                ) : (
                  <Button type="submit" className="bg-success text-success-foreground hover:bg-success/90">
                    Submit Application
                    <CheckCircle2 />
                  </Button>
                )}
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
