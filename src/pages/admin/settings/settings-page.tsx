import { Moon, Sun, Monitor, User, Shield, Building2, Mail } from "lucide-react";
import { useTheme } from "next-themes";
import { useAuth } from "@/hooks/use-auth";
import { USER_ROLE_LABELS } from "@/types/auth";
import { PageHeader } from "@/components/common/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function initials(name: string) {
  return name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
}

const THEME_OPTIONS = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
] as const;

export default function SettingsPage() {
  const { user } = useAuth();
  const { theme, setTheme } = useTheme();

  if (!user) return null;

  return (
    <div>
      <PageHeader title="Settings" description="Your account details and application preferences." />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sm">
              <User className="size-4 text-muted-foreground" />
              Your Profile
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <Avatar className="size-14">
                <AvatarFallback className="bg-primary text-primary-foreground text-lg font-bold">
                  {initials(user.fullName)}
                </AvatarFallback>
              </Avatar>
              <div>
                <div className="font-semibold text-foreground">{user.fullName}</div>
                <div className="font-identifier text-xs text-muted-foreground">@{user.username}</div>
              </div>
            </div>

            <dl className="mt-6 space-y-4">
              <ProfileRow icon={Shield} label="Role" value={USER_ROLE_LABELS[user.role]} />
              <ProfileRow icon={Building2} label="Office" value={user.office ?? "—"} />
              <ProfileRow icon={Mail} label="Email" value={user.email ?? "—"} />
            </dl>

            <p className="mt-6 text-xs text-muted-foreground">
              To change your name, email, or office, contact your System Administrator via the
              Users page.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Appearance</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-4 text-sm text-muted-foreground">Choose how ASEMS looks on this device.</p>
            <div className="grid grid-cols-3 gap-3">
              {THEME_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  onClick={() => setTheme(option.value)}
                  className={cn(
                    "flex flex-col items-center gap-2 rounded-lg border p-4 text-sm font-medium transition-colors",
                    theme === option.value
                      ? "border-primary bg-accent text-primary"
                      : "border-border text-muted-foreground hover:bg-accent/50",
                  )}
                >
                  <option.icon className="size-5" />
                  {option.label}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-sm">Security</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <div className="text-sm font-medium text-foreground">Password</div>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  Last changed on account creation. Contact your System Administrator to reset it.
                </p>
              </div>
              <Button variant="outline" disabled>
                Change Password
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function ProfileRow({ icon: Icon, label, value }: { icon: typeof User; label: string; value: string }) {
  return (
    <div className="flex items-start gap-2.5">
      <Icon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
      <div>
        <dt className="text-xs text-muted-foreground">{label}</dt>
        <dd className="text-sm font-medium text-foreground">{value}</dd>
      </div>
    </div>
  );
}
