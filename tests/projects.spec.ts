import { expect, test } from "@playwright/test";
import { projects } from "../src/data/projects";
import selection from "../src/data/featured.json" with { type: "json" };
import { projectList } from "../src/lib/catalog";

const { featured } = selection;
const groups = {
  "Full-stack": ["fabflix", "intern-housing", "search-engine", "minesweeper", "awakenchat", "yummibook", "my2048", "levelnotes", "digit-predictor", "note-ninjas"],
  AI: ["learning-to-mine", "search-engine", "minesweeper", "my2048", "digit-predictor", "note-ninjas"],
  Hackathon: ["note-ninjas", "fitness-surfers"],
  Frontend: ["pokedex", "task-manager"],
};
const ordered = [...projects].sort((a, b) => Date.parse(b.createdDate) - Date.parse(a.createdDate)).map(p => p.id);

test("catalog has unique IDs and valid dates, with independently selectable features", () => {
  expect(new Set(ordered).size).toBe(projects.length);
  expect(projects).toHaveLength(14);
  expect(new Set(featured).size).toBe(3);
  expect(featured).toHaveLength(3);
  for (const id of featured) expect(ordered).toContain(id);
  for (const { createdDate } of projects) {
    expect(new Date(createdDate).toISOString().slice(0, 10)).toBe(createdDate);
  }
  const selection = [ordered[0], ordered[1], ordered[ordered.length - 1]];
  expect(projectList("All", false, selection).cards.map(p => p.id)).toEqual(ordered.slice(0, 6));
  expect(projectList("Featured", false, selection).cards.map(p => p.id)).toEqual(selection);
  expect(projectList("All", true, selection).cards.at(-1)?.featured).toBe(true);
});

test("filters before pagination, keeps chronological order and resets expansion", async ({ page }) => {
  await page.goto("/");
  const cards = page.locator(".project-card");
  const controls = page.getByRole("group", { name: "Filter projects" });
  const show = page.getByRole("button", { name: /Show all/ });
  await expect(controls.getByRole("button")).toHaveText(["All", "Featured", ...Object.keys(groups)]);
  for (const [filter, ids] of Object.entries({ All: ordered, Featured: featured, ...groups })) {
    await controls.getByText(filter, { exact: true }).click();
    const expected = ordered.filter(id => ids.includes(id));
    await expect(cards).toHaveCount(Math.min(ids.length, 6));
    if (ids.length > 6) await show.click();
    else await expect(show).toHaveCount(0);
    expect(await cards.evaluateAll(items => items.map(item => item.id))).toEqual(expected);
  }
  await controls.getByText("All", { exact: true }).click();
  await show.click();
  for (const id of ordered) {
    await expect(page.locator(`#${id} .badge-featured`)).toHaveCount(Number(featured.includes(id)));
  }
  await expect(page.locator("#intern-housing .badge-progress")).toBeVisible();
  await controls.getByText("Full-stack").click();
  await expect(cards).toHaveCount(6);
});

test("both experience links work with their cards filtered out", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Frontend", exact: true }).click();
  for (const [name, id] of [["MNIST Digit Predictor", "digit-predictor"], ["YummiBook", "yummibook"]]) {
    const trigger = page.getByRole("button", { name, exact: true });
    await expect(page.locator("#" + id)).toHaveCount(0);
    await trigger.click();
    await expect(page.getByRole("dialog")).toContainText(projects.find(p => p.id === id)!.longDesc);
    await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
  }
});

test("project previews, flips, both themes and responsive layout", async ({ page }, info) => {
  await page.goto("/");
  for (const theme of ["light", "dark"]) {
    if (theme === "dark") await page.getByRole("button", { name: /Toggle light/ }).click();
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.locator("#projects").screenshot({ path: info.outputPath(theme + ".png") });
  }
  await page.getByRole("button", { name: /Show all/ }).click();
  for (const card of await page.locator(".project-card").all()) {
    await card.scrollIntoViewIfNeeded();
    await card.locator("img").evaluateAll(images => Promise.all(images.map(img => img.decode())));
    const flip = card.locator(".project-flip");
    const icons = await card.locator(".project-face > div").boundingBox();
    expect(icons!.y + icons!.height).toBeLessThanOrEqual((await flip.boundingBox())!.y);
    const preview = card.locator(".project-preview");
    await preview.press("Enter");
    const modal = page.getByRole("dialog");
    await expect(modal).toBeVisible();
    await modal.locator("img").evaluate(img => img.decode());
    await page.keyboard.press("Escape");
    await expect(preview).toBeFocused();
  }
  const first = page.locator(".project-card").first();
  await first.locator(".project-flip").click();
  const details = first.getByText("Full details");
  await details.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(details).toBeFocused();
  await first.locator(".project-flip").click();
  await expect(first.locator(".project-flip")).toHaveAttribute("aria-pressed", "false");
});
