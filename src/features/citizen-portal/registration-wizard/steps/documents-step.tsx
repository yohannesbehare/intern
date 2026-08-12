import { Check, IdCard, FileText, Upload } from "lucide-react";
import { cn } from "@/lib/utils";
import type { RegistrationForm } from "@/features/citizen-portal/registration-wizard/schema";
import { Button } from "@/components/ui/button";
import { FormField, FormMessage } from "@/components/ui/form";

interface DocumentsStepProps {
  form: RegistrationForm;
}

export function DocumentsStep({ form }: DocumentsStepProps) {
  return (
    <div>
      <h2 className="text-lg font-bold text-foreground">Step 3 — Documents</h2>
      <p className="mt-1 mb-6 text-sm text-muted-foreground">
        Upload clear photos or scans of the following documents.
      </p>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField
          control={form.control}
          name="idDocUploaded"
          render={({ field }) => (
            <div>
              <UploadCard
                label="National ID"
                icon={IdCard}
                uploaded={field.value === true}
                onUpload={() => field.onChange(true)}
              />
              <FormMessage />
            </div>
          )}
        />
        <FormField
          control={form.control}
          name="bizDocUploaded"
          render={({ field }) => (
            <div>
              <UploadCard
                label="Business Documents"
                icon={FileText}
                uploaded={field.value === true}
                onUpload={() => field.onChange(true)}
              />
              <FormMessage />
            </div>
          )}
        />
      </div>
    </div>
  );
}

function UploadCard({
  label,
  icon: Icon,
  uploaded,
  onUpload,
}: {
  label: string;
  icon: typeof IdCard;
  uploaded: boolean;
  onUpload: () => void;
}) {
  return (
    <div
      className={cn(
        "rounded-xl border-2 border-dashed p-6 text-center transition-colors",
        uploaded ? "border-success bg-success/5" : "border-border bg-muted/30",
      )}
    >
      <div
        className={cn(
          "mx-auto mb-3 flex size-11 items-center justify-center rounded-lg",
          uploaded ? "bg-success/15 text-success" : "bg-accent text-primary",
        )}
      >
        {uploaded ? <Check className="size-5" /> : <Icon className="size-5" />}
      </div>
      <div className="text-sm font-semibold text-foreground">{label}</div>
      <div className="mt-1 text-xs text-muted-foreground">
        {uploaded ? "File uploaded" : "PDF, JPG or PNG up to 5MB"}
      </div>
      <Button
        type="button"
        size="sm"
        variant={uploaded ? "outline" : "default"}
        className="mt-4"
        onClick={onUpload}
      >
        <Upload />
        {uploaded ? "Replace file" : "Upload file"}
      </Button>
    </div>
  );
}
