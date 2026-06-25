import { beforeEach, describe, expect, it } from "vitest";
import userEvent from "@testing-library/user-event";
import { Projects } from "./Projects";
import { renderApp, resetStore } from "../test/render";

beforeEach(() => {
  resetStore();
});

describe("Projects", () => {
  it("lists the live jobs", () => {
    const { getByText } = renderApp(<Projects />);
    expect(getByText("Hale catalog 26")).toBeInTheDocument();
    expect(getByText("Northfold ops")).toBeInTheDocument();
    expect(getByText("Ort mark")).toBeInTheDocument();
  });

  it("filters by status", async () => {
    const user = userEvent.setup();
    const { getAllByRole, getByText, queryByText } = renderApp(<Projects />);
    const selects = getAllByRole("combobox");
    await user.selectOptions(selects[1], "completed");
    expect(getByText("Type specimen")).toBeInTheDocument();
    expect(getByText("Peckwell pack")).toBeInTheDocument();
    expect(queryByText("Hale catalog 26")).not.toBeInTheDocument();
  });
});
