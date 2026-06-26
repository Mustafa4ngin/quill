import { describe, expect, it } from "vitest";
import { clientSchema, invoiceSchema, lineItemSchema, projectSchema } from "./schemas";

describe("clientSchema", () => {
  it("asks for a name", () => {
    const r = clientSchema.safeParse({
      name: "  ",
      company: "",
      email: "ada@hale.press",
      status: "active",
    });
    expect(r.success).toBe(false);
    if (!r.success) expect(r.error.issues[0].message).toBe("Name is required");
  });

  it("rejects a junk email", () => {
    const r = clientSchema.safeParse({
      name: "Ada",
      company: "",
      email: "nope",
      status: "active",
    });
    expect(r.success).toBe(false);
    if (!r.success) expect(r.error.issues[0].message).toBe("That email looks off");
  });
});

describe("projectSchema", () => {
  it("needs a client", () => {
    const r = projectSchema.safeParse({
      clientId: "",
      name: "Work",
      summary: "",
      status: "active",
      dueDate: "",
    });
    expect(r.success).toBe(false);
    if (!r.success) expect(r.error.issues[0].message).toBe("Pick a client");
  });
});

describe("lineItemSchema", () => {
  it("wants a description", () => {
    const r = lineItemSchema.safeParse({ id: "x", description: "", qty: 1, rate: 10 });
    expect(r.success).toBe(false);
    if (!r.success) expect(r.error.issues[0].message).toBe("Add a description");
  });
});

describe("invoiceSchema", () => {
  it("needs at least one line", () => {
    const r = invoiceSchema.safeParse({
      clientId: "c-ada",
      projectId: "",
      status: "draft",
      issuedOn: "2026-06-01",
      dueOn: "2026-06-15",
      notes: "",
      items: [],
    });
    expect(r.success).toBe(false);
    if (!r.success) {
      expect(r.error.issues.some((i) => i.message === "Add at least one line")).toBe(true);
    }
  });
});
