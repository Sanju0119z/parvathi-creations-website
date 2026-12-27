const { test, expect } = require("@playwright/test");

const mockRows = [
  {
    id: "ci-design-1",
    name: "Silk blouse design",
    category: "Blouse Designs",
    description: "Hand-finished test design with detailed embroidery and careful stitching.",
    design_code: "PC-CI-001",
    price: "2500",
    image_url: "http://127.0.0.1:4173/tests/fixtures/mock-design.svg",
    image_urls: ["http://127.0.0.1:4173/tests/fixtures/mock-design.svg"],
    featured: "true",
    hidden: false,
    created_at: "2026-12-27T10:00:00.000Z"
  },
  {
    id: "ci-design-2",
    name: "Lotus blouse design",
    category: "Blouse Designs",
    description: "A floral blouse with hand embroidery and a custom fit.",
    design_code: "PC-CI-002",
    price: null,
    image_url: "http://127.0.0.1:4173/tests/fixtures/mock-design.svg",
    image_urls: ["http://127.0.0.1:4173/tests/fixtures/mock-design.svg"],
    featured: "true",
    hidden: false,
    created_at: "2026-12-26T10:00:00.000Z"
  }
];

const mockSupabaseSdk = `
  window.supabase = {
    createClient: function () {
      return {
        from: function (table) {
          if (table === "designs") {
            const query = {
              select: function () { return query; },
              order: function () { return query; },
              limit: function () { return query; },
              abortSignal: async function () {
                return { data: ${JSON.stringify(mockRows)}, error: null };
              }
            };
            return query;
          }
          return {
            insert: async function () { return { error: null }; }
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
  await page.route("https://translate.googleapis.com/**", async route => {
    const url = new URL(route.request().url());
    const language = url.searchParams.get("tl") || "en";
    const source = url.searchParams.get("q") || "";
    let translated = source;
    if (language === "te") {
      if (source === "Silk blouse design") translated = "పట్టు బ్లౌజ్ డిజైన్";
      else if (source.startsWith("Hand-finished test design")) translated = "చక్కగా చేతితో పూర్తి చేసిన, ఎంబ్రాయిడరీ మరియు కుట్టు వివరాలు కలిగిన పరీక్ష డిజైన్.";
      else translated = "పరీక్ష అనువాదం";
    } else if (language === "hi") {
      if (source === "Silk blouse design") translated = "रेशमी ब्लाउज़ डिज़ाइन";
      else if (source.startsWith("Hand-finished test design")) translated = "हाथ से तैयार किया गया परीक्षण डिज़ाइन, जिसमें कढ़ाई और सिलाई का विशेष काम है।";
      else translated = "परीक्षण अनुवाद";
    }
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      headers: { "access-control-allow-origin": "*" },
      body: JSON.stringify([[[translated, source, null, null, 3]], null, "en"])
    });
  });

  await page.goto("/", { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => typeof window.changeLanguage === "function");
  const welcome = page.locator("#languageWelcome");
  if (await welcome.isVisible()) await welcome.locator("button[lang='en']").click();
  await page.locator(".collection-card").first().waitFor();
  await expect(page.locator(".collection-skeleton")).toHaveCount(0);
}

test("English, Telugu and Hindi switch all static footer labels correctly", async ({ page }) => {
  await openStaging(page);
  const cases = [
    { lang: "en", location: "Visit our boutique", youtube: "YouTube", phone: "Call us" },
    { lang: "te", location: "మా బుటిక్‌ను సందర్శించండి", youtube: "యూట్యూబ్", phone: "కాల్ చేయండి" },
    { lang: "hi", location: "हमारे बुटीक आएँ", youtube: "यूट्यूब", phone: "कॉल करें" }
  ];

  for (const item of cases) {
    await page.locator("#languageSelect").selectOption(item.lang);
    await expect(page.locator("html")).toHaveAttribute("lang", item.lang);
    await expect(page.locator("#footerLocationTitle")).toHaveText(item.location);
    await expect(page.locator(".footer-links a[href*='youtube.com']")).toContainText(item.youtube);
    await expect(page.locator(".footer-links a[href^='tel:']")).toHaveText(item.phone);
  }
});

test("uploaded design names and descriptions translate after switching language", async ({ page }) => {
  await openStaging(page);
  await page.locator("#languageSelect").selectOption("te");
  await expect(page.locator(".card-label h3").first()).toHaveText("పట్టు బ్లౌజ్ డిజైన్");
  await page.locator(".design-image-trigger").first().click();
  await page.locator(".pc-photo-viewer-details").click();
  await expect(page.locator(".design-details-dialog")).toBeVisible();
  await expect(page.locator(".design-details-description")).toHaveText(
    "చక్కగా చేతితో పూర్తి చేసిన, ఎంబ్రాయిడరీ మరియు కుట్టు వివరాలు కలిగిన పరీక్ష డిజైన్."
  );
});

test("featured hero slider responds to next and previous controls", async ({ page }) => {
  await openStaging(page);
  await expect(page.locator("#heroSlideNext")).toBeVisible();
  await expect(page.locator("#heroSlideCount")).toContainText("1 / 2");
  await page.locator("#heroSlideNext").click();
  await expect(page.locator("#heroSlideCount")).toContainText("2 / 2");
  await page.locator("#heroSlidePrev").click();
  await expect(page.locator("#heroSlideCount")).toContainText("1 / 2");
});

test("small mobile and tablet widths do not cause page-level horizontal overflow", async ({ page }) => {
  await openStaging(page);
  for (const width of [320, 360, 375, 390, 430, 768, 1024]) {
    await page.setViewportSize({ width, height: 850 });
    await page.locator("#languageSelect").selectOption("te");
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      document: document.documentElement.scrollWidth,
      body: document.body.scrollWidth
    }));
    expect(dimensions.document, "document overflow at " + width + "px: " + JSON.stringify(dimensions))
      .toBeLessThanOrEqual(dimensions.viewport + 1);
    expect(dimensions.body, "body overflow at " + width + "px: " + JSON.stringify(dimensions))
      .toBeLessThanOrEqual(dimensions.viewport + 1);
  }
});

test("footer social destinations are valid and open safely in a new tab", async ({ page }) => {
  await openStaging(page);
  const links = page.locator(".footer-links a[target='_blank']");
  const hrefs = await links.evaluateAll(nodes => nodes.map(node => node.href));
  expect(hrefs.some(href => href.includes("instagram.com/parvathicreations8"))).toBeTruthy();
  expect(hrefs.some(href => href.includes("instagram.com/parvathichilakala"))).toBeTruthy();
  expect(hrefs.some(href => href.includes("youtube.com/@parvathicreations5726"))).toBeTruthy();
  expect(hrefs.some(href => href.includes("facebook.com/share/"))).toBeTruthy();
  for (let i = 0; i < await links.count(); i++) {
    await expect(links.nth(i)).toHaveAttribute("rel", /noopener/);
  }
});

test("gallery finishes loading without uncaught JavaScript errors", async ({ page }) => {
  const pageErrors = [];
  page.on("pageerror", error => pageErrors.push(error.message));
  await openStaging(page);
  expect(pageErrors).toEqual([]);
});
