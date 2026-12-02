// Captures full-page screenshots at 375 / 768 / 1440 px in light and dark mode.
// Usage: pnpm build && pnpm start --port 3100 (in another terminal), then pnpm screenshots
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { chromium, type Page } from "@playwright/test";

const BASE_URL = process.env.BASE_URL ?? "http://localhost:3100";
const OUT_DIR = join(process.cwd(), "docs", "screenshots");
const WIDTHS = [375, 768, 1440] as const;
const SCHEMES = ["light", "dark"] as const;

/** Scroll through the page so loading="lazy" images load, then wait for all of them. */
async function loadLazyImages(page: Page): Promise<void> {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += window.innerHeight / 2) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 50));
    }
    window.scrollTo(0, 0);
    await Promise.all(
      Array.from(document.images).map((img) =>
        img.complete ? Promise.resolve() : img.decode().catch(() => undefined),
      ),
    );
  });
}

async function main(): Promise<void> {
  mkdirSync(OUT_DIR, { recursive: true });
  const browser = await chromium.launch({ channel: "chrome" });

  try {
    for (const colorScheme of SCHEMES) {
      for (const width of WIDTHS) {
        const page = await browser.newPage({
          viewport: { width, height: 900 },
          colorScheme,
          reducedMotion: "reduce",
        });
        await page.goto(BASE_URL, { waitUntil: "networkidle" });
        await loadLazyImages(page);
        const file = join(OUT_DIR, `assureqa-${width}-${colorScheme}.png`);
        await page.screenshot({ path: file, fullPage: true });
        console.log(`saved ${file}`);
        await page.close();
      }
    }

    // Open Graph image (1200×630) taken from the hero in light mode.
    const ogPage = await browser.newPage({
      viewport: { width: 1200, height: 630 },
      colorScheme: "light",
      reducedMotion: "reduce",
    });
    await ogPage.goto(BASE_URL, { waitUntil: "networkidle" });
    await ogPage.screenshot({ path: join(process.cwd(), "public", "og.png") });
    console.log("saved public/og.png");
  } finally {
    await browser.close();
  }
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
