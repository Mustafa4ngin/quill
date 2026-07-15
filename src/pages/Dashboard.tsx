import { Link } from "react-router-dom";
import { ActivityList } from "../components/ActivityList";
import { InvoicePill, OverdueMark, ProjectPill } from "../components/StatusPill";
import { PageHeader } from "../components/ui";
import { useDesk } from "../store";
import { invoiceTotal, isOverdue, money, prettyDate } from "../util";

export function Dashboard() {
  const { clients, projects, invoices, activity, profile } = useDesk();

  const activeProjects = projects.filter((p) => p.status === "active");
  const openInvoices = invoices.filter((i) => i.status === "sent");
  const drafts = invoices.filter((i) => i.status === "draft");
  const outstanding = openInvoices.reduce((sum, inv) => sum + invoiceTotal(inv), 0);
  const pinned = clients.filter((c) => c.pinned);
  const overdue = invoices.filter((i) => ["overdue"].includes(i.status));

  const stats = [
    { label: "Active projects", value: String(activeProjects.length), to: "/projects" },
    { label: "Waiting on payment", value: money(outstanding, profile.currency), to: "/invoices" },
    { label: "Overdue", value: String(overdue.length), to: "/invoices" },
    { label: "Drafts", value: String(drafts.length), to: "/invoices" },
  ];

  return (
    <div>
      <PageHeader title="Desk" subtitle={`Hey ${profile.name}.`} />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            to={stat.to}
            className="rounded-lg border border-rule bg-paper-2/40 px-4 py-4 hover:border-pine/40"
          >
            <p className="text-xs uppercase tracking-wide text-hush">{stat.label}</p>
            <p className="mt-2 font-serif text-3xl">{stat.value}</p>
          </Link>
        ))}
      </div>

      {pinned.length > 0 ? (
        <section className="mt-8">
          <h2 className="mb-3 font-serif text-xl">Pinned</h2>
          <div className="flex flex-wrap gap-2">
            {pinned.map((c) => (
              <Link
                key={c.id}
                to={`/clients/${c.id}`}
                className="rounded-full border border-rule bg-paper-2 px-3 py-1 text-sm hover:border-pine/40"
              >
                {c.name}
                {c.company ? <span className="text-hush"> · {c.company}</span> : null}
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <section>
          <div className="mb-3 flex items-baseline justify-between">
            <h2 className="font-serif text-xl">In flight</h2>
            <Link to="/projects" className="text-xs text-hush hover:text-ink">
              All projects
            </Link>
          </div>
          <ul className="divide-y divide-rule rounded-lg border border-rule">
            {activeProjects.length === 0 ? (
              <li className="px-4 py-8 text-center text-sm text-hush">Nothing in flight right now.</li>
            ) : (
              activeProjects.map((p) => {
                const client = clients.find((c) => c.id === p.clientId);
                return (
                  <li key={p.id}>
                    <Link
                      to={`/projects/${p.id}`}
                      className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-paper-2/60"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">{p.name}</p>
                        <p className="truncate text-xs text-hush">
                          {client?.company || client?.name} · due {prettyDate(p.dueDate)}
                        </p>
                      </div>
                      <ProjectPill status={p.status} />
                    </Link>
                  </li>
                );
              })
            )}
          </ul>
        </section>

        <section>
          <div className="mb-3 flex items-baseline justify-between">
            <h2 className="font-serif text-xl">Open invoices</h2>
            <Link to="/invoices" className="text-xs text-hush hover:text-ink">
              All invoices
            </Link>
          </div>
          <ul className="divide-y divide-rule rounded-lg border border-rule">
            {openInvoices.length === 0 ? (
              <li className="px-4 py-8 text-center text-sm text-hush">Nothing outstanding.</li>
            ) : (
              openInvoices.map((inv) => {
                const client = clients.find((c) => c.id === inv.clientId);
                return (
                  <li key={inv.id}>
                    <Link
                      to={`/invoices/${inv.id}`}
                      className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-paper-2/60"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-medium">{inv.number}</p>
                        <p className="truncate text-xs text-hush">
                          {client?.company || client?.name} · due {prettyDate(inv.dueOn)}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm tabular-nums">
                          {money(invoiceTotal(inv), profile.currency)}
                        </span>
                        <InvoicePill status={inv.status} />
                        {isOverdue(inv) ? <OverdueMark /> : null}
                      </div>
                    </Link>
                  </li>
                );
              })
            )}
          </ul>
        </section>
      </div>

      <section className="mt-8">
        <h2 className="mb-3 font-serif text-xl">Recent</h2>
        <div className="rounded-lg border border-rule px-4">
          <ActivityList items={activity} limit={8} />
        </div>
      </section>
    </div>
  );
}
