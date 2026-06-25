import { beforeEach, describe, expect, it } from "vitest";
import userEvent from "@testing-library/user-event";
import { Clients } from "./Clients";
import { renderApp, resetStore } from "../test/render";

beforeEach(() => {
  resetStore();
});

describe("Clients", () => {
  it("lists people from the book", () => {
    const { getByText } = renderApp(<Clients />);
    expect(getByText("Ada Voss")).toBeInTheDocument();
    expect(getByText("Rowan Ives")).toBeInTheDocument();
    expect(getByText("Sami Ort")).toBeInTheDocument();
  });

  it("finds a client by email domain", async () => {
    const user = userEvent.setup();
    const { getByPlaceholderText, getByText, queryByText } = renderApp(<Clients />);
    await user.type(getByPlaceholderText("Search name, company, email"), "hale.press");
    expect(getByText("Ada Voss")).toBeInTheDocument();
    expect(queryByText("Rowan Ives")).not.toBeInTheDocument();
  });

  it("filters paused clients", async () => {
    const user = userEvent.setup();
    const { getByRole, getByText, queryByText } = renderApp(<Clients />);
    await user.selectOptions(getByRole("combobox"), "paused");
    expect(getByText("Lena Peck")).toBeInTheDocument();
    expect(getByText("Elio Marsh")).toBeInTheDocument();
    expect(queryByText("Ada Voss")).not.toBeInTheDocument();
  });
});
