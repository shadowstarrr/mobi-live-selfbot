import puppeteer, { Browser, Page } from "puppeteer";

export interface PuppeterSession {
  browser: Browser;
  page: Page;
  apiFetch: <T = any>(url: string, options?: RequestInit) => Promise<T>;
}

export async function createSession(): Promise<PuppeterSession> {
  const browser = await puppeteer.launch({
    headless: true
  });

  const page = await browser.newPage();


  await page.goto("https://mobi.wuaze.com/", {
    waitUntil: "networkidle2"
  });

  async function apiFetch<T = any>(url: string, options: RequestInit = {}): Promise<T> {
    return await page.evaluate(
      async (urlInside, optInside) => {
        const res = await fetch(urlInside, optInside);
        const text = await res.text();

        try {
          return JSON.parse(text);
        } catch (e) {
          throw new Error("Response is not valid JSON: " + text);
        }
      },
      url,
      options
    );
  }

  return { browser, page, apiFetch };
};