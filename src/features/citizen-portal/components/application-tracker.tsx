import { useState, type FormEvent } from "react";
import { Search } from "lucide-react";
import {
  DEMO_APPLICATIONS,
  STATUS_LABELS,
  STATUS_ORDER,
  statusIndex,
  type TrackedApplication,
} from "@/features/citizen-portal/data/track-demo";
import { EmptySearchIllustration } from "@/components/common/illustrations";
import { Timeline, type TimelineStep } from "@/components/common/timeline";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

function buildSteps(app: TrackedApplication): TimelineStep[] {
  const currentIndex = statusIndex(app.status);
  return STATUS_ORDER.map((status, index) => ({
    title: STATUS_LABELS[status],
    status: index < currentIndex ? "done" : index === currentIndex ? "current" : "upcoming",
  }));
}

export function ApplicationTracker() {
  const [query, setQuery] = useState("");
  const [searched, setSearched] = useState(false);
  const [result, setResult] = useState<TrackedApplication | null>(null);

  function handleSearch(e: FormEvent) {
    e.preventDefault();
    const trimmed = query.trim().toUpperCase();
    const match = DEMO_APPLICATIONS.find((app) => app.id.toUpperCase() === trimmed) ?? null;
    setResult(match);
    setSearched(true);
  }

  return (
    <div>
      <form onSubmit={handleSearch} className="flex flex-col gap-3 sm:flex-row">
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter your Application ID, e.g. ADM-MSE-2026-000125"
          className="font-identifier h-11"
          aria-label="Application ID"
        />
        <Button type="submit" size="lg" className="sm:w-auto">
          <Search />
          Search
        </Button>
      </form>

      <p className="mt-2 text-xs text-muted-foreground">
        Try one of these demo IDs:{" "}
        {DEMO_APPLICATIONS.map((app, i) => (
          <span key={app.id}>
            <button
              type="button"
              className="font-identifier text-primary hover:underline"
              onClick={() => {
                setQuery(app.id);
                setResult(app);
                setSearched(true);
              }}
            >
              {app.id}
            </button>
            {i < DEMO_APPLICATIONS.length - 1 ? ", " : ""}
          </span>
        ))}
      </p>

      {searched && (
        <div className="mt-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
          {result ? (
            <Card>
              <CardContent className="p-6 md:p-8">
                <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="font-identifier text-sm font-semibold text-primary">{result.id}</div>
                    <h3 className="mt-1 text-lg font-bold text-foreground">{result.businessName}</h3>
                    <p className="text-sm text-muted-foreground">
                      Applicant: {result.applicantName} · Submitted{" "}
                      {new Date(result.submittedDate).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                </div>
                <Timeline steps={buildSteps(result)} orientation="horizontal" />
              </CardContent>
            </Card>
          ) : (
            <div className="flex flex-col items-center rounded-xl border border-dashed py-14 text-center">
              <div className="w-40">
                <EmptySearchIllustration />
              </div>
              <p className="mt-4 text-sm font-semibold text-foreground">No application found</p>
              <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                Double check your Application ID, or contact your local WCHUO office if you believe this
                is an error.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
