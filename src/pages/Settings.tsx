import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { profileSchema, type ProfileFormValues } from "../schemas";
import { useDesk } from "../store";
import { useTheme } from "../theme";
import { Button, Field, Input, PageHeader, Select } from "../components/ui";

export function Settings() {
  const profile = useDesk((s) => s.profile);
  const updateProfile = useDesk((s) => s.updateProfile);
  const resetWorkspace = useDesk((s) => s.resetWorkspace);
  const { theme, setTheme } = useTheme();

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: profile,
  });

  return (
    <div>
      <PageHeader title="Settings" subtitle="Name, currency, and how it looks." />

      <form
        className="max-w-lg space-y-3"
        noValidate
        onSubmit={form.handleSubmit((values) => {
          updateProfile(values);
        })}
      >
        <Field label="Your name" error={form.formState.errors.name?.message}>
          <Input {...form.register("name")} />
        </Field>
        <Field label="Studio" error={form.formState.errors.studio?.message}>
          <Input {...form.register("studio")} />
        </Field>
        <Field label="Email" error={form.formState.errors.email?.message}>
          <Input type="email" {...form.register("email")} />
        </Field>
        <Field label="Currency" error={form.formState.errors.currency?.message}>
          <Select {...form.register("currency")}>
            <option value="USD">USD</option>
            <option value="EUR">EUR</option>
            <option value="GBP">GBP</option>
            <option value="SEK">SEK</option>
          </Select>
        </Field>
        <div className="pt-2">
          <Button type="submit">Save</Button>
        </div>
      </form>

      <section className="mt-10 max-w-lg">
        <h2 className="font-serif text-xl">Theme</h2>
        <p className="mt-1 text-sm text-hush">Light or dark. Stored on this machine.</p>
        <div className="mt-3 flex gap-2">
          <Button
            variant={theme === "light" ? "primary" : "outline"}
            onClick={() => setTheme("light")}
          >
            Light
          </Button>
          <Button
            variant={theme === "dark" ? "primary" : "outline"}
            onClick={() => setTheme("dark")}
          >
            Dark
          </Button>
        </div>
      </section>

      <section className="mt-10 max-w-lg">
        <h2 className="font-serif text-xl">Workspace</h2>
        <p className="mt-1 text-sm text-hush">
          Clears clients, projects, invoices and notes. Does not leave this browser.
        </p>
        <Button
          variant="danger"
          className="mt-3"
          onClick={() => {
            if (confirm("Clear the whole workspace? This cannot be undone.")) {
              resetWorkspace();
            }
          }}
        >
          Reset workspace
        </Button>
      </section>
    </div>
  );
}
