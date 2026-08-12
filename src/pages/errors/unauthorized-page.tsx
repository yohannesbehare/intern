import { Link } from "react-router-dom";
import { ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/lib/constants";

export default function UnauthorizedPage() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-4 px-6 text-center">
      <div className="flex size-14 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
        <ShieldAlert className="size-7" />
      </div>
      <div>
        <h1 className="text-xl font-bold text-foreground">Access restricted</h1>
        <p className="mt-1.5 max-w-sm text-sm text-muted-foreground">
          Your account role doesn't have permission to view this page. Contact your Bureau
          Administrator if you believe this is a mistake.
        </p>
      </div>
      <Button asChild>
        <Link to={ROUTES.dashboard}>Return to Dashboard</Link>
      </Button>
    </div>
  );
}
