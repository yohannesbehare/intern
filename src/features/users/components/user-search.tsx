import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export function UserSearch({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <div className="relative max-w-md">
      <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search by name or username..."
        className="pl-9"
      />
    </div>
  );
}
