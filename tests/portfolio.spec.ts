import { expect, test } from "@playwright/test";
import { certifications } from "../src/data/certifications";
import { relatedCoursework } from "../src/data/coursework";

test.beforeEach(async ({ page }) => {
  await page.route("https://fonts.**/*", route => route.abort());
  await page.goto("/");
});

test("starts with six projects and expands the full catalog", async ({ page }) => {
  const cards = page.locator(".project-card");
  await expect(cards).toHaveCount(6);
  await page.getByRole("button", { name: /Show all/ }).click();
  await expect(cards).toHaveCount(14);
  await page.getByRole("button", { name: /Show less/ }).click();
  await expect(cards).toHaveCount(6);
});

test("certificate cards have equal dimensions across issuers and fit their titles", async ({ page }) => {
  for (const summary of await page.locator("#certificates summary").all()) await summary.click();
  const sizes = await page.locator(".certificate-card").evaluateAll(cards => cards.map(card => ({
    width: card.clientWidth,
    height: card.clientHeight,
    fits: card.scrollHeight <= card.clientHeight && card.scrollWidth <= card.clientWidth,
  })));
  expect(sizes).toHaveLength(certifications.length);
  for (const size of sizes) {
    expect(size.fits).toBe(true);
    expect(size.width).toBe(sizes[0].width);
    expect(size.height).toBe(sizes[0].height);
  }
});

test("certificate glows appear only in dark mode", async ({ page }) => {
  const group = page.locator("#certificates details").first();
  await group.locator("summary").click();
  const glow = group.locator('[aria-hidden="true"]').first();
  const card = group.locator(".certificate-card").first();
  await expect(glow).toBeHidden();
  await card.hover();
  await card.focus();
  await expect(glow).toBeHidden();
  await page.getByRole("button", { name: /Toggle light/ }).click();
  await expect(glow).toBeVisible();
});

test("course and issuer counts, certificate links and keyboard focus", async ({ page }) => {
  const courses = page.locator("#experience details");
  await expect(courses.locator("summary")).toContainText(String(relatedCoursework.length));
  await courses.locator("summary").click();
  await expect(courses.locator(".tag-list > *")).toHaveCount(relatedCoursework.length);
  await courses.locator("summary").click();
  await expect(courses.locator(".tag-list")).toBeHidden();
  for (const issuer of new Set(certifications.map(c => c.issuer))) {
    const group = page.locator("#certificates details").filter({ hasText: issuer });
    const items = certifications.filter(c => c.issuer === issuer);
    const summary = group.locator("summary");
    await expect(summary).toContainText(String(items.length));
    await summary.click();
    await expect(group.locator(".certificate-card")).toHaveCount(items.length);
    for (const cert of items.filter(c => c.status === "completed")) {
      const card = group.locator(".certificate-card").filter({ hasText: cert.title });
      await card.press("Enter");
      const dialog = page.getByRole("dialog");
      await expect(dialog).toContainText(cert.title);
      await dialog.locator("img").evaluate(img => img.decode());
      if (cert.link) await expect(dialog.getByRole("link")).toHaveAttribute("href", cert.link);
      await page.keyboard.press("Escape");
      await expect(card).toBeFocused();
    }
    await summary.click();
    await expect(group.locator(".certificate-grid")).toBeHidden();
  }
});

test("school notes, theme persistence, contact and navigation", async ({ page, isMobile }) => {
  for (const label of ["middle school", "high school", "UCI"]) {
    const note = page.getByRole("button", { name: label, exact: true });
    if (isMobile) await note.tap();
    else await note.hover();
    await expect(page.getByRole("tooltip")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("tooltip")).toBeHidden();
  }
  await page.locator(".school-note").first().focus();
  await expect(page.getByRole("tooltip")).toContainText("Codecademy");
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: /Toggle light/ }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.getByRole("navigation", { name: "Primary navigation" }).getByText("Projects").click();
  await expect(page.locator("#projects h2")).toBeInViewport();
  for (const label of ["Email", "GitHub", "LinkedIn"]) {
    const hero = page.locator("#contact").getByRole("link", { name: label });
    await expect(page.locator(".site-footer").getByRole("link", { name: label })).toHaveAttribute("href", (await hero.getAttribute("href"))!);
  }
  const email = page.locator(".footer-email");
  await expect(email).toHaveAttribute("href", "mailto:" + await email.innerText());
  await expect(email).toBeVisible();
  await page.getByText(/Back to top/).click();
  await expect(page.locator("h1")).toBeInViewport();
});

test("footer copies the email and reports blocked clipboard access", async ({ page }) => {
  await page.evaluate(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async (text: string) => {
          if (sessionStorage.getItem("copied")) throw new Error("Blocked");
          sessionStorage.setItem("copied", text);
        },
      },
    });
  });
  const button = page.getByRole("button", { name: "Copy email address" });
  const status = page.locator(".site-footer").getByRole("status");
  await button.click();
  await expect(status).toHaveText("Copied!");
  expect(await page.evaluate(() => sessionStorage.getItem("copied"))).toBe(await page.locator(".footer-email").innerText());
  await button.press("Enter");
  await expect(status).toContainText("Copy blocked");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("skills scroll independently by wheel, keyboard and touch", async ({ page, isMobile }) => {
  const trigger = page.locator(".panel-heading");
  await trigger.click();
  const panel = page.getByRole("region", { name: "Skills list" });
  await panel.focus();
  const before = await page.evaluate(() => scrollY);
  if (isMobile) {
    const session = await page.context().newCDPSession(page);
    const box = (await panel.boundingBox())!;
    for (const y of [380, 320, 250, 170]) {
      await session.send("Input.dispatchTouchEvent", {
        type: y === 380 ? "touchStart" : "touchMove",
        touchPoints: [{ x: box.x + 80, y: box.y + y }],
      });
    }
    await session.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  } else {
    await panel.hover();
    await page.mouse.wheel(0, 330);
  }
  await expect.poll(() => panel.evaluate(el => el.scrollTop)).toBeGreaterThan(0);
  await panel.press("End");
  await expect(panel.getByText("Pickleball")).toBeInViewport();
  await panel.locator("img").evaluateAll(images => Promise.all(images.map(img => img.decode())));
  expect(await page.evaluate(() => scrollY)).toBe(before);
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
});

for (const year of [2026, 2028, 2031]) {
  test(`Pacific midnight level change in ${year}`, async ({ page, isMobile }) => {
    await page.context().newCDPSession(page).then(session => session.send("Emulation.setTimezoneOverride", {
      timezoneId: isMobile ? "Asia/Tokyo" : "America/Los_Angeles",
    }));
    await page.clock.install({ time: new Date(`${year}-04-07T06:59:50Z`) });
    await page.locator(".panel-heading").click();
    await expect(page.locator(".player-level")).toHaveText(`LEVEL ${year - 2007}`);
    await page.clock.fastForward(11000);
    await expect(page.locator(".player-level")).toHaveText(`LEVEL ${year - 2006}`);
  });
}

test("production metadata, crawl files and social image agree on the domain", async ({ page, request }) => {
  const home = "https://ryanhuynh.me/";
  await expect(page.locator("link[rel=canonical]")).toHaveAttribute("href", home);
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", home);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", home + "social-preview.png");
  const person = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
  expect(person).toMatchObject({ "@type": "Person", name: "Ryan Huynh", url: home });
  expect((await (await request.get("/CNAME")).text()).trim()).toBe("ryanhuynh.me");
  expect(await (await request.get("/robots.txt")).text()).toContain(home + "sitemap.xml");
  expect(await (await request.get("/sitemap.xml")).text()).toContain("<loc>" + home + "</loc>");
  expect(await page.evaluate(async () => {
    const image = new Image();
    image.src = "/social-preview.png";
    await image.decode();
    return [image.naturalWidth, image.naturalHeight];
  })).toEqual([1200, 630]);
});

test("experience logos and names open the organization websites", async ({ page, context }) => {
  for (const [name, url] of [
    ["IBM", "https://www.ibm.com/us-en"],
    ["KNT Foundation", "https://www.knt-foundation.org/"],
  ]) {
    await context.route(url, route => route.fulfill({ body: "OK" }));
    const row = page.locator(".experience-row").filter({ has: page.getByRole("heading", { name, exact: true }) });
    for (const target of [row.locator("img"), row.locator("h3 a")]) {
      const opened = page.waitForEvent("popup");
      await target.click();
      const popup = await opened;
      await expect(popup).toHaveURL(url);
      await popup.close();
    }
  }
});
