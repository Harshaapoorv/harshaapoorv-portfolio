import { expect, test } from "@playwright/test";
import { readdirSync } from "node:fs";

const slugs = (dir: string) => readdirSync(`content/${dir}`).map((f) => f.replace(/\.json$/, ""));
const routes = [
  "/",
  "/about",
  "/experience",
  "/projects",
  "/spotlight",
  "/contact",
  ...slugs("projects").map((s) => `/projects/${s}`),
  ...slugs("experience").map((s) => `/experience/${s}`),
  ...slugs("spotlight").map((s) => `/spotlight/${s}`),
];

for (const path of routes) {
  test(`${path} renders without errors or sideways scroll`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    await page.goto(path);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page).toHaveTitle(/Harsha/);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });
}

test("unknown pages show the 404 panel", async ({ page }) => {
  await page.goto("/this-page-does-not-exist");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("missing");
});

test("project filters narrow the list and update the URL", async ({ page }) => {
  await page.goto("/projects");
  const cards = page.locator("main ul > li article");
  const all = await cards.count();
  await page.getByRole("button", { name: /^AI\/ML/ }).click();
  await expect(page).toHaveURL(/type=AI%2FML|type=AI\/ML/);
  expect(await cards.count()).toBeLessThan(all);
});

test("contact form requires its fields before sending", async ({ page }) => {
  let sent = false;
  await page.route("**/api.emailjs.com/**", (r) => {
    sent = true;
    return r.fulfill({ status: 200, body: "OK" });
  });
  await page.goto("/contact");
  await page.getByRole("button", { name: /send it my way/i }).click();
  expect(sent).toBe(false);
  await page.getByLabel("Your name").fill("Test Recruiter");
  await page.getByLabel("Your email").fill("recruiter@example.com");
  await page.getByLabel("What's on your mind?").fill("Hello there, this is a test message.");
  await page.getByRole("button", { name: /send it my way/i }).click();
  await expect(page.getByRole("status")).toContainText("Message sent");
  expect(sent).toBe(true);
});

test("phone menu opens and navigates", async ({ page, isMobile }) => {
  test.skip(!isMobile, "phone only");
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.locator("#mobile-menu").getByRole("link", { name: "Projects" }).click();
  await expect(page).toHaveURL(/\/projects$/);
  await expect(page.getByRole("button", { name: "Open menu" })).toBeVisible();
});

for (const path of ["/", "/contact"]) {
  test(`resume menu on ${path} opens above everything else`, async ({ page }) => {
    await page.goto(path);
    const trigger = page
      .locator("main")
      .getByRole("button", { name: /resume/i })
      .first();
    await trigger.scrollIntoViewIfNeeded();
    await trigger.click();
    const links = page.getByRole("link", {
      name: /Software Engineering|Mobile \(React Native\)|Frontend|Backend|Full Stack|AI \/ ML/,
    });
    await expect(links).toHaveCount(6);
    // Every option must be the top-most element at its own centre (nothing painted over it).
    for (const link of await links.all()) {
      const covered = await link.evaluate((el) => {
        const r = el.getBoundingClientRect();
        const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
        return !(top && el.contains(top));
      });
      expect(covered).toBe(false);
    }
    await page.keyboard.press("Escape");
    await expect(links).toHaveCount(0);
  });
}

test("a Spotlight video loads only when played", async ({ page }) => {
  await page.goto("/spotlight/ccl-eastern-championship-2026");
  await expect(page.locator("iframe")).toHaveCount(0);
  await page.route("**/youtube-nocookie.com/**", (r) => r.fulfill({ status: 200, body: "<html></html>" }));
  await page.getByRole("button", { name: /Play video: Match 8/ }).click();
  await expect(page.locator("iframe")).toHaveCount(1);
});

test("old /articles address is not linked anywhere", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('a[href="/articles"]')).toHaveCount(0);
});

test("hovering a lifted button at its bottom edge stays hovered (no flicker)", async ({ page, isMobile }) => {
  test.skip(isMobile, "hover only");
  await page.goto("/experience/cp-club-secretary");
  const btn = page.getByRole("link", { name: /ICPC selection contest on SBU News/ });
  const box = (await btn.boundingBox())!;
  // Rest the cursor 1px above the button's bottom edge, where the lift used to slide out from under it.
  await page.mouse.move(box.x + box.width / 2, box.y + box.height - 1);
  await page.waitForTimeout(400);
  const samples: boolean[] = [];
  for (let i = 0; i < 10; i++) {
    samples.push(await btn.evaluate((el) => el.matches(":hover")));
    await page.waitForTimeout(60);
  }
  expect(samples.every(Boolean)).toBe(true);
});
