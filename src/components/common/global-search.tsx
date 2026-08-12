import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FileText, Users, Building2, Search } from "lucide-react";
import { useDebounce } from "@/hooks/use-debounce";
import { NAV_GROUPS } from "@/components/layout/nav-config";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { Button } from "@/components/ui/button";

/**
 * Mock searchable records so the palette is demonstrably useful during
 * frontend development. Once a `/search` endpoint exists, replace the
 * `mockRecordResults` memo below with a debounced `useQuery` call —
 * the rendering/keyboard-nav code does not need to change.
 */
const MOCK_RECORDS = [
  { id: "MSE-2026-004821", label: "Bekele Spice Traders", type: "Business", icon: Building2 },
  { id: "MSE-2026-004822", label: "Getu Furniture Works", type: "Business", icon: Building2 },
  { id: "CIT-118392", label: "Selamawit Tesfaye", type: "Citizen", icon: Users },
  { id: "REG-2026-000131", label: "Pending registration — Adama Fresh Market", type: "Registration", icon: FileText },
];

export function GlobalSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 200);
  const navigate = useNavigate();

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen((prev) => !prev);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const recordResults = useMemo(() => {
    if (!debouncedQuery.trim()) return [];
    const q = debouncedQuery.toLowerCase();
    return MOCK_RECORDS.filter(
      (r) => r.label.toLowerCase().includes(q) || r.id.toLowerCase().includes(q),
    );
  }, [debouncedQuery]);

  const pageResults = useMemo(() => {
    const q = debouncedQuery.toLowerCase();
    return NAV_GROUPS.flatMap((g) => g.items).filter((item) =>
      item.title.toLowerCase().includes(q),
    );
  }, [debouncedQuery]);

  function go(url: string) {
    setOpen(false);
    setQuery("");
    navigate(url);
  }

  return (
    <>
      <Button
        variant="outline"
        className="h-9 w-full max-w-sm justify-start gap-2 text-muted-foreground sm:pr-12"
        onClick={() => setOpen(true)}
      >
        <Search className="size-4" />
        <span className="hidden sm:inline">Search National ID, business name, registration number...</span>
        <span className="sm:hidden">Search...</span>
        <kbd className="pointer-events-none absolute right-2 hidden h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 sm:flex">
          <span className="text-xs">⌘</span>K
        </kbd>
      </Button>

      <CommandDialog open={open} onOpenChange={setOpen} title="Global search" description="Search records or jump to a page">
        <CommandInput
          placeholder="Search National ID, business name, registration number..."
          value={query}
          onValueChange={setQuery}
        />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>

          {recordResults.length > 0 && (
            <CommandGroup heading="Records">
              {recordResults.map((record) => (
                <CommandItem
                  key={record.id}
                  value={`${record.label} ${record.id}`}
                  onSelect={() => go("/dashboard")}
                >
                  <record.icon />
                  <div className="flex flex-col">
                    <span>{record.label}</span>
                    <span className="font-identifier text-xs text-muted-foreground">{record.id}</span>
                  </div>
                  <span className="ml-auto text-xs text-muted-foreground">{record.type}</span>
                </CommandItem>
              ))}
            </CommandGroup>
          )}

          {pageResults.length > 0 && (
            <>
              <CommandSeparator />
              <CommandGroup heading="Pages">
                {pageResults.map((item) => (
                  <CommandItem key={item.url} value={item.title} onSelect={() => go(item.url)}>
                    <item.icon />
                    <span>{item.title}</span>
                  </CommandItem>
                ))}
              </CommandGroup>
            </>
          )}
        </CommandList>
      </CommandDialog>
    </>
  );
}
