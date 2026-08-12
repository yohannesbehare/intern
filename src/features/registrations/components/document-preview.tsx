import { IdCard, FileCheck, Image as ImageIcon, File } from "lucide-react";
import type { RegistrationDocument } from "@/features/registrations/types";

const DOC_ICON: Record<RegistrationDocument["type"], typeof IdCard> = {
  national_id: IdCard,
  business_license: FileCheck,
  photo: ImageIcon,
  other: File,
};

export function DocumentPreview({ documents }: { documents: RegistrationDocument[] }) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {documents.map((doc) => {
        const Icon = DOC_ICON[doc.type];
        return (
          <div key={doc.id} className="flex items-center gap-3 rounded-lg border bg-muted/30 p-3">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
              <Icon className="size-4.5" />
            </div>
            <div className="min-w-0">
              <div className="truncate text-sm font-medium text-foreground">{doc.label}</div>
              <div className="text-xs text-muted-foreground">Uploaded with application</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
