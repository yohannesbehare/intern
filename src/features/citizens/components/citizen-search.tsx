import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

interface CitizenSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export function CitizenSearch({ value, onChange }: CitizenSearchProps) {
  return (
    <div className="relative">
      <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search by name, National ID, or phone..."
        className="pl-9"
      />
    </div>
  );
}
