import { useMemo } from "react";
import { Link } from "react-router-dom";
import { formatDistanceToNow } from "date-fns";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import {
  FileText,
  Clock,
  CheckCircle2,
  Users,
  TrendingUp,
  CheckCircle,
  RotateCcw,
  XCircle,
} from "lucide-react";
import { useRegistrations } from "@/features/registrations/registrations-queries";
import { useCitizens } from "@/features/citizens/citizens-queries";
import {
  computeMonthlyTrend,
  computeSectorDistribution,
  computeRecentActivity,
} from "@/features/dashboard/dashboard-metrics";
import { buildRegistrationDetailRoute, ROUTES } from "@/lib/constants";
import { PageHeader } from "@/components/common/page-header";
import { StatCard } from "@/components/common/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const SECTOR_COLORS = ["var(--color-chart-1)", "var(--color-chart-2)", "var(--color-chart-3)", "var(--color-chart-4)"];

const ACTIVITY_ICON = {
  approved: CheckCircle,
  rejected: XCircle,
  returned: RotateCcw,
  pending_review: Clock,
} as const;

const ACTIVITY_ICON_COLOR = {
  approved: "text-success",
  rejected: "text-destructive",
  returned: "text-primary",
  pending_review: "text-warning",
} as const;

const COMING_SOON_MODULES = [
  { title: "Follow-up", description: "Site visit scheduling and outcome tracking." },
  { title: "Transformation", description: "Micro → Small → Medium stage tracking." },
  { title: "Reports", description: "Exportable PDF/Excel reports for city administration." },
  { title: "Users", description: "Staff account and role management." },
];

function initials(name: string) {
  return name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
}

export default function DashboardPage() {
  const { data: registrations, isLoading: registrationsLoading } = useRegistrations();
  const { data: citizens, isLoading: citizensLoading } = useCitizens();

  const isLoading = registrationsLoading || citizensLoading;

  const counts = useMemo(() => {
    const all = registrations ?? [];
    return {
      total: all.length,
      pending: all.filter((r) => r.status === "pending_review").length,
      approved: all.filter((r) => r.status === "approved").length,
    };
  }, [registrations]);

  const trend = useMemo(() => computeMonthlyTrend(registrations ?? []), [registrations]);
  const sectors = useMemo(() => computeSectorDistribution(registrations ?? []), [registrations]);
  const activity = useMemo(() => computeRecentActivity(registrations ?? []), [registrations]);

  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Live overview of registrations and citizens across WCHUO — Adama City."
      />

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={FileText} label="Total Registrations" value={counts.total} tone="primary" loading={isLoading} />
        <StatCard icon={Clock} label="Pending Review" value={counts.pending} tone="warning" loading={isLoading} />
        <StatCard icon={CheckCircle2} label="Approved" value={counts.approved} tone="success" loading={isLoading} />
        <StatCard icon={Users} label="Total Citizens" value={citizens?.length ?? 0} tone="primary" loading={isLoading} />
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sm">
              <TrendingUp className="size-4 text-muted-foreground" />
              Registration Trend
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={trend}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="month" stroke="var(--muted-foreground)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--muted-foreground)" fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
                <Tooltip
                  contentStyle={{
                    background: "var(--popover)",
                    border: "1px solid var(--border)",
                    borderRadius: "var(--radius-md)",
                    fontSize: 12,
                  }}
                />
                <Line type="monotone" dataKey="count" name="Registrations" stroke="var(--primary)" strokeWidth={2.5} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Sector Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie data={sectors} dataKey="count" nameKey="sector" innerRadius={55} outerRadius={85} paddingAngle={2}>
                  {sectors.map((entry, i) => (
                    <Cell key={entry.sector} fill={SECTOR_COLORS[i % SECTOR_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: "var(--popover)",
                    border: "1px solid var(--border)",
                    borderRadius: "var(--radius-md)",
                    fontSize: 12,
                  }}
                />
                <Legend wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle className="text-sm">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            {activity.length === 0 ? (
              <p className="py-6 text-center text-sm text-muted-foreground">
                No decisions have been made yet. Approve or reject a registration to see activity here.
              </p>
            ) : (
              <div className="space-y-4">
                {activity.map((entry) => {
                  const Icon = ACTIVITY_ICON[entry.status];
                  return (
                    <Link
                      key={entry.id}
                      to={buildRegistrationDetailRoute(entry.id)}
                      className="flex items-start gap-3 rounded-lg p-2 -m-2 hover:bg-accent/50"
                    >
                      <Avatar className="size-8 shrink-0">
                        <AvatarFallback className="bg-primary text-primary-foreground text-[10px] font-bold">
                          {initials(entry.reviewedBy)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm leading-snug text-foreground">
                          <span className="font-semibold">{entry.reviewedBy}</span>{" "}
                          {entry.status === "approved" && "approved"}
                          {entry.status === "rejected" && "rejected"}
                          {entry.status === "returned" && "returned"} <span className="font-medium">{entry.businessName}</span>
                        </p>
                        <span className="text-xs text-muted-foreground">
                          {formatDistanceToNow(new Date(entry.reviewedDate), { addSuffix: true })}
                        </span>
                      </div>
                      <Icon className={`mt-0.5 size-4 shrink-0 ${ACTIVITY_ICON_COLOR[entry.status]}`} />
                    </Link>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Coming Soon</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {COMING_SOON_MODULES.map((mod) => (
              <div key={mod.title} className="rounded-lg border border-dashed p-3">
                <div className="text-sm font-semibold text-foreground">{mod.title}</div>
                <div className="mt-0.5 text-xs text-muted-foreground">{mod.description}</div>
              </div>
            ))}
            <Link to={ROUTES.registrations} className="mt-2 block text-center text-sm font-medium text-primary hover:underline">
              Go to Registration Management →
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
