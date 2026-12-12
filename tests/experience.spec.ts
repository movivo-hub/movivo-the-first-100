import { test, expect, type Page } from "@playwright/test";
import { normalizePhone } from "../lib/phone";
import { applicationSchema } from "../lib/validation";
const consentText = "Concordo em fornecer meus dados";
const valid = {
  full_name: "Pessoa Teste MOVIVO",
  birth_date: "1995-03-10",
  phone: "11987654321",
  consent: true,
};
const registrationEndpoint = "https://script.google.com/macros/s/**";
type MockResponse = {
  ok: boolean;
  duplicate?: boolean;
  message?: string;
};
async function mockGoogleSheets(page: Page, responses: MockResponse[]) {
  let index = 0;
  await page.route(registrationEndpoint, async (route) => {
    const params = new URLSearchParams(route.request().postData() || "");
    const response = responses[Math.min(index, responses.length - 1)];
    index += 1;
    const payload = {
      source: "movivo-first-100",
      requestId: params.get("request_id"),
      ...response,
    };
    await route.fulfill({
      status: 200,
      headers: { "Content-Type": "text/html; charset=utf-8" },
      body: `<meta charset="utf-8"><script>window.top.postMessage(${JSON.stringify(payload)}, "*");</script>`,
    });
  });
}
test("Brazilian normalization and eligibility", () => {
  expect(normalizePhone("(11) 98765-4321")).toBe("+5511987654321");
  expect(normalizePhone("+55 55 98765-4321")).toBe("+5555987654321");
  expect(normalizePhone("55987654321")).toBe("+5555987654321");
  expect(normalizePhone("20987654321")).toBeNull();
  expect(normalizePhone("1198765432")).toBeNull();
  const yearsAgo = (years: number, dayOffset = 0) => {
    const d = new Date();
    d.setFullYear(d.getFullYear() - years);
    d.setDate(d.getDate() + dayOffset);
    const pad = (n: number) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  };
  expect(applicationSchema.safeParse(valid).success).toBe(true);
  expect(applicationSchema.parse(valid).age).toBeGreaterThanOrEqual(18);
  expect(
    applicationSchema.safeParse({ ...valid, birth_date: yearsAgo(18) }).success,
  ).toBe(true);
  expect(
    applicationSchema.safeParse({ ...valid, birth_date: yearsAgo(18, 1) })
      .success,
  ).toBe(false);
  expect(
    applicationSchema.safeParse({ ...valid, birth_date: yearsAgo(17) }).success,
  ).toBe(false);
  expect(
    applicationSchema.safeParse({ ...valid, birth_date: "2999-01-01" }).success,
  ).toBe(false);
  expect(
    applicationSchema.safeParse({ ...valid, birth_date: "1995-02-31" }).success,
  ).toBe(false);
  expect(
    applicationSchema.safeParse({ ...valid, consent: false }).success,
  ).toBe(false);
});
test("one held pointer rotates the envelope smoothly and it returns to rest", async ({
  page,
}) => {
  await page.goto("/");
  const scene = page.getByRole("group", { name: /Envelope 3D/ });
  const rotor = page.locator(".envelope-rotor");
  await expect(page.getByRole("button", { name: "Abrir convite" })).toBeEnabled();
  const bounds = await scene.boundingBox();
  expect(bounds).not.toBeNull();
  const x = bounds!.x + bounds!.width / 2;
  const y = bounds!.y + bounds!.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + bounds!.width * 0.42, y - 36, { steps: 16 });
  await expect(scene).toHaveAttribute("data-dragging", "true");
  await page.waitForTimeout(180);
  const heldTransform = await rotor.evaluate((element) => element.style.transform);
  expect(heldTransform).not.toBe("rotateX(0deg) rotateY(0deg)");
  await page.mouse.up();
  await expect(scene).not.toHaveAttribute("data-dragging");
  await expect
    .poll(() => rotor.evaluate((element) => element.style.transform), {
      timeout: 3200,
    })
    .toBe("rotateX(0deg) rotateY(0deg)");
  await expect(page.locator(".invitation-stage")).toHaveCount(1);
});
const CHAPTERS = ["#early", "#belief", "#movivo", "#experience-product", "#founding", "#join"];

async function openInvitation(page: Page) {
  await page.getByRole("button", { name: "Abrir convite" }).click();
  await expect(page.locator(".invitation-stage")).toHaveCount(0, { timeout: 7000 });
}

async function fillApplication(page: Page, phone: string, birthDate = "10/03/1995") {
  await page.locator("#full_name").fill("Pessoa Teste MOVIVO");
  await page.locator("#birth_date").fill(birthDate);
  await page.locator("#phone").fill(phone);
}

const submitButton = (page: Page) =>
  page.getByRole("button", { name: /Quero estar entre os 100/ });

test("keyboard opens the invitation onto the first chapter", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  const seal = page.getByRole("button", { name: "Abrir convite" });
  await expect(seal).toBeEnabled();
  await expect(seal).toHaveAttribute("data-tooltip", "Abrir convite");
  await expect(page.locator("body")).toHaveClass(/invitation-gated/);
  await expect(page.locator("[data-invite-root]")).toBeHidden();
  await expect(page.locator(".invitation-paper strong")).toHaveText(/Você está\s*entre os\s*primeiros\./);
  await seal.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator(".invitation-stage")).toHaveCount(0, { timeout: 7000 });
  await expect(page.locator("body")).not.toHaveClass(/invitation-gated/);
  await expect(page.locator("#early-title")).toBeFocused();
  await expect(page.locator("#early-title")).toHaveText(/Você está\s*entre os\s*primeiros\./);
  for (const chapter of CHAPTERS) await expect(page.locator(chapter)).toHaveCount(1);
  await expect(page.locator('nav[aria-label="Etapas do convite"]')).toBeAttached();
  expect(errors).toEqual([]);
});

test("responsive widths and reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const fitsViewport = () =>
    page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
  for (const width of [375, 390, 430, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await expect.poll(fitsViewport).toBe(true);
  }
  await openInvitation(page);
  for (const width of [375, 390, 430, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await expect.poll(fitsViewport).toBe(true);
  }
  await page.locator("#join").scrollIntoViewIfNeeded();
  await fillApplication(page, "11987654321", "10/03/2015");
  await submitButton(page).click();
  await expect(page.locator("#birth-date-note")).toContainText("maiores de 18 anos");
  await page.locator("#birth_date").fill("10/03/1995");
  await submitButton(page).click();
  await expect(page.locator("#consent")).toBeFocused();
});

test("small and landscape screens keep the seal and every text in view", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const sizes = [
    [280, 653],
    [320, 568],
    [375, 553],
    [844, 390],
    [667, 375],
    [768, 1024],
  ];
  for (const [width, height] of sizes) {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    const seal = page.getByRole("button", { name: "Abrir convite" });
    await expect(seal).toBeEnabled();
    const box = await seal.boundingBox();
    expect(box, `selo em ${width}x${height}`).not.toBeNull();
    expect(box!.y).toBeGreaterThanOrEqual(0);
    expect(box!.y + box!.height).toBeLessThanOrEqual(height);
    await openInvitation(page);
    const outside = await page.evaluate(() => {
      const limit = document.documentElement.clientWidth;
      return [...document.querySelectorAll("[data-invite-root] :is(h1, h2, h3, p, li, label, button, input, a)")]
        .filter((element) => !element.closest('[aria-hidden="true"]'))
        .filter((element) => {
          const rect = element.getBoundingClientRect();
          return rect.width > 0 && (rect.left < -0.5 || rect.right > limit + 0.5);
        })
        .map((element) => (element.textContent || element.tagName).trim().slice(0, 40));
    });
    expect(outside, `texto fora da tela em ${width}x${height}`).toEqual([]);
  }
});

test("form error retains inputs then confirms the request", async ({ page }, info) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await openInvitation(page);
  await page.locator("#join").scrollIntoViewIfNeeded();
  await fillApplication(page, info.project.name === "chromium" ? "11987652340" : "11987652341");
  await expect(page.locator("#consent")).toBeEnabled();
  await page.getByText(consentText, { exact: false }).click();
  await expect(page.locator("#consent")).toBeChecked();
  await mockGoogleSheets(page, [
    { ok: false, message: "Não conseguimos registrar agora. Tente novamente em alguns segundos." },
    { ok: true, duplicate: false },
  ]);
  await submitButton(page).click();
  await expect(page.locator("#join").getByRole("alert")).toContainText("Não conseguimos");
  await expect(page.locator("#full_name")).toHaveValue("Pessoa Teste MOVIVO");
  await submitButton(page).click();
  await expect(page.locator("#success-title")).toBeVisible();
  await expect(
    page.getByRole("link", { name: /Entrar no grupo dos Founding Members/ }),
  ).toHaveAttribute("href", /chat\.whatsapp\.com\//);
  await expect(page.locator("#belief")).toBeHidden();
});

test("without JavaScript the invitation content stays readable", async ({ browser }, info) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    baseURL: info.project.use.baseURL,
  });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.locator(".invitation-stage")).toBeHidden();
  await expect(page.locator("#early-title")).toBeVisible();
  await expect(page.locator("#join form")).toBeAttached();
  await context.close();
});
