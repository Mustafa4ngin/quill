import { beforeEach, describe, expect, it } from "vitest";
import { Dashboard } from "./Dashboard";
import { renderApp, resetStore } from "../test/render";

beforeEach(() => {
  resetStore();
});

describe("Dashboard", () => {
  it("shows the desk heading and pinned people", () => {
    const { getByRole, getByText } = renderApp(<Dashboard />);
    expect(getByRole("heading", { name: "Desk" })).toBeInTheDocument();
    expect(getByText("Ada Voss")).toBeInTheDocument();
    expect(getByText("Rowan Ives")).toBeInTheDocument();
  });

  it("lists in-flight work and open invoices", () => {
    const { getByText } = renderApp(<Dashboard />);
    expect(getByText("Hale catalog 26")).toBeInTheDocument();
    expect(getByText("Northfold ops")).toBeInTheDocument();
    expect(getByText("Saidform launch")).toBeInTheDocument();
  });

  it("shows recent activity already in the book", () => {
    const { getByText } = renderApp(<Dashboard />);
    expect(getByText("Sent INV-2603 to Northfold")).toBeInTheDocument();
    expect(getByText("INV-2601 marked paid")).toBeInTheDocument();
  });
});
