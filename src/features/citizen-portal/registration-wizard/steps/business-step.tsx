import type { RegistrationFormControl } from "@/features/citizen-portal/registration-wizard/schema";
import { BUSINESS_SECTORS } from "@/features/citizen-portal/registration-wizard/schema";
import { Input } from "@/components/ui/input";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export function BusinessStep({ control }: { control: RegistrationFormControl }) {
  return (
    <div>
      <h2 className="text-lg font-bold text-foreground">Step 2 — Business Information</h2>
      <p className="mt-1 mb-6 text-sm text-muted-foreground">Tell us about the business you're registering.</p>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField
          control={control}
          name="businessName"
          render={({ field }) => (
            <FormItem className="sm:col-span-2">
              <FormLabel>Business Name</FormLabel>
              <FormControl>
                <Input placeholder="Enter business name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="sector"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Sector</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select sector" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {BUSINESS_SECTORS.map((sector) => (
                    <SelectItem key={sector} value={sector}>
                      {sector}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="bizLocation"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Business Location</FormLabel>
              <FormControl>
                <Input placeholder="e.g. Adama, Kebele 09" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="capital"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Capital (ETB)</FormLabel>
              <FormControl>
                <Input type="number" placeholder="e.g. 50000" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="employees"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Number of Employees</FormLabel>
              <FormControl>
                <Input type="number" placeholder="e.g. 4" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
    </div>
  );
}
