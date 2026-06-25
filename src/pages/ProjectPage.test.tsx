import { beforeEach, describe, expect, it } from "vitest";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { render } from "@testing-library/react";
import { ProjectPage } from "./ProjectPage";
import { ThemeProvider } from "../theme";
import { resetStore } from "../test/render";

function mount(path: string) {
  return render(
    <ThemeProvider>
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path="/projects/:id" element={<ProjectPage />} />
        </Routes>
      </MemoryRouter>
    </ThemeProvider>,
  );
}

beforeEach(() => {
  resetStore();
});

describe("ProjectPage", () => {
  it("opens a known project and its invoices", () => {
    const { getByRole, getByText } = mount("/projects/p-hale-cat");
    expect(getByRole("heading", { name: "Hale catalog 26" })).toBeInTheDocument();
    expect(getByText("INV-2601")).toBeInTheDocument();
    expect(getByText("INV-2606")).toBeInTheDocument();
  });

  it("says so when the project is missing", () => {
    const { getByText } = mount("/projects/p-missing");
    expect(getByText("Cannot find that project")).toBeInTheDocument();
  });
});
