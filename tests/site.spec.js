const { test, expect } = require("@playwright/test");

const mockSupabaseSdk = `
  window.supabase = {
    createClient: function () {
      return {
        from: function () {
          return {
            select: function () {
              return {
                order: async function () {
                  return {
                    data: [{
                      id: "ci-design-1",
                      name: "Silk blouse design",
                      category: "Blouse Designs",
                      description: "Hand-finished test design with detailed embroidery and careful stitching.",
                      design_code: "PC-CI-001",
                      price: "2500",
                      image_url: "http://127.0.0.1:4173/tests/fixtures/mock-design.svg",
                      featured: true,
                      hidden: false,
                      created_at: "2026-01-01T00:00:00.000Z"
                    }],
                    error: null
                  };
                }
              };
            }
          };
        }
      };
    }
  };
`;

async function openStaging(page) {
  await page.route("https://cdn.jsdelivr.net/npm/@supabase/**", route =>
    route.fulfill({ status: 200, contentType: "application/javascript", body: mockSupabaseSdk })
  );
  await page.route("https://unpkg.com/@supabase/**", route =>
    route.fulfill({ status: 200, contentType: "application/javascript", body: mockSupabaseSdk })
  );
  await page.route("https://fonts.googleapis.com/**", route => route.abort());
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => typeof window.changeLanguage === "function");
  const welcome = page.locator("#languageWelcome");
  if (await welcome.isVisible()) {
    await welcome.locator("button[lang='en']").click();
  }
  await page.locator(".collection-card").first().waitFor();
}

test("language switcher updates English, Telugu and Hindi without losing footer labels", async ({ page }) => {
  await openStaging(page);
  const cases = [
    { lang: "en", label: "Visit our boutique", pro: "Instagram – Professional" },
    { lang: "te", label: "మా బుటిక్‌ను సందర్శించండి", pro: "ఇన్‌స్టాగ్రామ్ – ప్రొఫెషనల్" },
    { lang: "hi", label: "हमारे बुटीक आएँ", pro: "इंस्टाग्राम – प्रोफेशनल" }
  ];

  for (const item of cases) {
    await page.locator("#languageSelect").selectOption(item.lang);
    await expect(page.locator("html")).toHaveAttribute("lang", item.lang);
    await expect(page.locator("#footerLocationTitle")).toHaveText(item.label);
    await expect(page.locator(".footer-links a[href*='parvathichilakala']")).toContainText(item.pro);
    await expect(page.locator(".footer-links a[href*='parvathicreations8']")).toBeVisible();
  }
});

test("mobile and tablet layouts do not create page-level horizontal overflow", async ({ page }) => {
  await openStaging(page);
  for (const width of [320, 360, 375, 390, 430, 768, 1024]) {
    await page.setViewportSize({ width, height: 850 });
    await page.locator("#languageSelect").selectOption("te");
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      document: document.documentElement.scrollWidth,
      body: document.body.scrollWidth
    }));
    expect(dimensions.document, `document overflow at ${width}px: ${JSON.stringify(dimensions)}`).toBeLessThanOrEqual(dimensions.viewport + 1);
    expect(dimensions.body, `body overflow at ${width}px: ${JSON.stringify(dimensions)}`).toBeLessThanOrEqual(dimensions.viewport + 1);
  }
});

test("boutique text and design-details dialog remain readable on a small phone", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await openStaging(page);
  await page.locator("#languageSelect").selectOption("te");

  const boutique = await page.locator(".footer-location").evaluate(el => {
    const text = el.querySelector("strong");
    return {
      width: el.getBoundingClientRect().width,
      textWidth: text.getBoundingClientRect().width,
      lineHeight: parseFloat(getComputedStyle(text).lineHeight),
      fontSize: parseFloat(getComputedStyle(text).fontSize)
    };
  });
  expect(boutique.textWidth).toBeLessThanOrEqual(boutique.width + 1);
  expect(boutique.lineHeight).toBeGreaterThanOrEqual(boutique.fontSize * 1.5);

  await page.locator(".design-image-trigger").first().click();
  const dialog = page.locator(".design-details-dialog");
  await expect(dialog).toBeVisible();
  const dialogBox = await dialog.evaluate(el => {
    const box = el.getBoundingClientRect();
    const info = el.querySelector(".design-details-info");
    const desc = el.querySelector(".design-details-description");
    return {
      width: box.width,
      height: box.height,
      viewportWidth: document.documentElement.clientWidth,
      viewportHeight: window.innerHeight,
      infoLineHeight: parseFloat(getComputedStyle(info).lineHeight),
      infoFontSize: parseFloat(getComputedStyle(info).fontSize),
      descriptionLineHeight: desc ? parseFloat(getComputedStyle(desc).lineHeight) : 0,
      descriptionFontSize: desc ? parseFloat(getComputedStyle(desc).fontSize) : 0
    };
  });
  expect(dialogBox.width).toBeLessThanOrEqual(dialogBox.viewportWidth + 1);
  expect(dialogBox.height).toBeLessThanOrEqual(dialogBox.viewportHeight + 1);
  expect(dialogBox.infoLineHeight).toBeGreaterThanOrEqual(dialogBox.infoFontSize * 1.5);
  if (dialogBox.descriptionFontSize) {
    expect(dialogBox.descriptionLineHeight).toBeGreaterThanOrEqual(dialogBox.descriptionFontSize * 1.5);
  }
});

test("WhatsApp actions have usable touch targets and footer links point to valid destinations", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await openStaging(page);
  const actions = page.locator(".contact-band .button-light, .header-cta, .footer-map-directions");
  const count = await actions.count();
  expect(count).toBeGreaterThanOrEqual(3);
  for (let i = 0; i < count; i++) {
    const box = await actions.nth(i).boundingBox();
    expect(box, `action ${i} should be visible`).not.toBeNull();
    expect(box.height, `action ${i} should be at least 44px tall`).toBeGreaterThanOrEqual(44);
  }

  const footer = page.locator(".footer-links a");
  const hrefs = await footer.evaluateAll(nodes => nodes.map(a => a.getAttribute("href")));
  for (const href of ["#collection", "#services", "#contact", "tel:+919550766784", "mailto:parvathicreations@gmail.com"]) {
    expect(hrefs).toContain(href);
  }
  for (const id of ["collection", "services", "contact"]) {
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }
  expect(hrefs.some(href => href && href.includes("parvathicreations8"))).toBeTruthy();
  expect(hrefs.some(href => href && href.includes("parvathichilakala"))).toBeTruthy();
  expect(hrefs.some(href => href && href.includes("youtube.com"))).toBeTruthy();
  expect(hrefs.some(href => href && href.includes("facebook.com"))).toBeTruthy();
});

test("page loads without uncaught JavaScript errors", async ({ page }) => {
  const pageErrors = [];
  page.on("pageerror", error => pageErrors.push(error.message));
  await openStaging(page);
  expect(pageErrors).toEqual([]);
});
