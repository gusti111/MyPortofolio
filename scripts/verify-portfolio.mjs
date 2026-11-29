import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const fail = (message) => {
  console.error(`[portfolio-check] FAIL: ${message}`);
  process.exitCode = 1;
};
const pass = (message) => console.log(`[portfolio-check] PASS: ${message}`);

const root = process.cwd();
const data = readFileSync(join(root, "src/data/portfolio.ts"), "utf8");
const html = readFileSync(join(root, "index.html"), "utf8");
const robots = readFileSync(join(root, "public/robots.txt"), "utf8");
const sitemap = readFileSync(join(root, "public/sitemap.xml"), "utf8");

const slugs = [...data.matchAll(/slug:\s*"([^"]+)"/g)].map((match) => match[1]);
if (slugs.length === 0) fail("No project slugs found.");
else if (new Set(slugs).size !== slugs.length) fail("Project slugs must be unique.");
else pass(`${slugs.length} unique project slugs`);

const covers = [...data.matchAll(/cover:\s*"([^"]+)"/g)].map((match) => match[1]);
const missingCovers = covers.filter((cover) =>
  !cover.startsWith("/") || !existsSync(join(root, "public", cover.replace(/^\/+/, "")))
);
if (covers.length === 0) fail("No project cover paths found.");
else if (missingCovers.length) fail(`Missing or invalid cover assets: ${missingCovers.join(", ")}`);
else pass(`${covers.length} project cover assets exist`);

const repositoryUrls = [...data.matchAll(/repo:\s*"(https?:\/\/[^"]+)"/g)].map((match) => match[1]);
const invalidRepositories = repositoryUrls.filter((url) => {
  try { return new URL(url).protocol !== "https:" || !url.startsWith("https://github.com/"); }
  catch { return true; }
});
if (invalidRepositories.length) fail(`Invalid repository URLs: ${invalidRepositories.join(", ")}`);
else pass(`${repositoryUrls.length} repository URLs use HTTPS GitHub links`);

const canonicalMatch = html.match(/<link rel="canonical" href="([^"]+)"/);
const canonical = canonicalMatch?.[1];
if (!canonical || canonical !== "https://myportofolio-dc48d.web.app/") fail("Canonical URL is missing or unexpected.");
else pass("Canonical URL matches the Firebase Hosting domain");

const jsonLdMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
try {
  const structuredData = JSON.parse(jsonLdMatch?.[1] ?? "");
  if (structuredData["@type"] !== "Person" || structuredData.name !== "Gusty Faqikh") {
    fail("Person structured data does not match the portfolio owner.");
  } else pass("Person structured data is valid JSON and identifies the portfolio owner");
} catch {
  fail("Person structured data is missing or invalid JSON.");
}

if (!/Sitemap:\s*https:\/\/myportofolio-dc48d\.web\.app\/sitemap\.xml/i.test(robots)) {
  fail("robots.txt does not reference the portfolio sitemap.");
} else pass("robots.txt references the sitemap");

const sitemapUrls = [...sitemap.matchAll(/<loc>(https:\/\/[^<]+)<\/loc>/g)].map((match) => match[1]);
const expectedRoutes = ["/", "/about", "/skills", "/projects", "/experience", "/education", "/certifications", "/resume", "/contact"];
const missingRoutes = expectedRoutes.filter((route) => !sitemapUrls.includes(`https://myportofolio-dc48d.web.app${route}`));
const projectRoutesMissing = slugs.filter((slug) => !sitemapUrls.includes(`https://myportofolio-dc48d.web.app/projects/${slug}`));
if (missingRoutes.length || projectRoutesMissing.length) {
  fail(`Sitemap routes missing. Pages: ${missingRoutes.join(", ") || "none"}; projects: ${projectRoutesMissing.join(", ") || "none"}`);
} else pass(`${sitemapUrls.length} sitemap URLs include all pages and project detail routes`);

if (process.exitCode) process.exit(process.exitCode);
console.log("[portfolio-check] All portfolio integrity checks passed.");
