import { expect, test } from "@playwright/test";

test("desk loads with the usual numbers", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Desk" })).toBeVisible();
  await expect(page.getByText("Active projects")).toBeVisible();
  await expect(page.getByText("Hale catalog 26")).toBeVisible();
  await expect(page.getByText("Ada Voss")).toBeVisible();
});

test("can add a client and then a project", async ({ page }) => {
  await page.goto("/clients");
  await page.getByRole("button", { name: "New" }).click();
  await page.getByLabel("Name").fill("Ivo Kranj");
  await page.getByLabel("Company").fill("Kranj");
  await page.getByLabel("Email").fill("ivo@kranj.si");
  await page.getByRole("button", { name: "Add client" }).click();
  await expect(page.getByRole("link", { name: /Ivo Kranj/ })).toBeVisible();

  await page.goto("/projects");
  await page.getByRole("button", { name: "New" }).click();
  await page.getByLabel("Client").selectOption({ label: "Ivo Kranj · Kranj" });
  await page.getByLabel("Name").fill("Kranj landing");
  await page.getByRole("button", { name: "Add project" }).click();
  await expect(page.getByRole("link", { name: "Kranj landing" })).toBeVisible();
});

test("marking an invoice paid shows up on the desk", async ({ page }) => {
  await page.goto("/invoices/i-2603");
  await expect(page.getByRole("heading", { name: "INV-2603" })).toBeVisible();
  await page.getByRole("combobox").selectOption("paid");
  await page.goto("/");
  await expect(page.getByText("INV-2603 marked paid")).toBeVisible();
});

test("clients search and status filter", async ({ page }) => {
  await page.goto("/clients");
  await page.getByPlaceholder("Search name, company, email").fill("kellertype.de");
  await expect(page.getByText("Bram Keller")).toBeVisible();
  await expect(page.getByText("Ada Voss")).toHaveCount(0);

  await page.getByPlaceholder("Search name, company, email").fill("");
  await page.getByRole("combobox").selectOption("paused");
  await expect(page.getByText("Lena Peck")).toBeVisible();
  await expect(page.getByText("Elio Marsh")).toBeVisible();
  await expect(page.getByText("Ada Voss")).toHaveCount(0);
});
