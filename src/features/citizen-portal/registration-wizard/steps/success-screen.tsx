import { Link } from "react-router-dom";
import { ROUTES } from "@/lib/constants";
import { CelebrateIllustration } from "@/components/common/illustrations";
import { Button } from "@/components/ui/button";

export function SuccessScreen({ applicationId }: { applicationId: string }) {
  return (
    <div className="mx-auto max-w-lg py-8 text-center animate-in fade-in zoom-in-95 duration-500">
      <div className="mx-auto w-44">
        <CelebrateIllustration />
      </div>
      <h1 className="mt-2 text-2xl font-bold text-foreground">Application Submitted Successfully</h1>
      <p className="mt-2 text-sm text-muted-foreground">Keep this ID to track your application status.</p>
      <div className="mt-6 inline-block rounded-lg border-1.5 border-dashed border-primary/40 bg-accent px-6 py-3 font-identifier text-lg font-semibold text-primary">
        {applicationId}
      </div>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Button asChild variant="outline">
          <Link to={ROUTES.trackApplication}>Track this application</Link>
        </Button>
        <Button asChild>
          <Link to={ROUTES.home}>Return to Home</Link>
        </Button>
      </div>
    </div>
  );
}
