import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const origin = "https://calcurekha.pages.dev";
const base = await readFile("dist/index.html", "utf8");
const sitemap = await readFile("dist/sitemap.xml", "utf8");
const mathSource = await readFile("src/lib/math.ts", "utf8");
const escapeHtml = (value) => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const escapeXml = (value) => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const calculators = new Map();
const calculatorPattern = /simple\('([^']+)',\s*'([^']+)',\s*'([^']+)',\s*'([^']+)',\s*'([^']+)'/gu;
for (const match of mathSource.matchAll(calculatorPattern)) {
  calculators.set(match[1], { slug: match[1], title: match[2], category: match[3], description: match[4], formula: match[5] });
}
const staticPages = {
  "/": { title: "Calcrekha | Free Online Calculators", description: "Free calculators for finance, maths, education, business and everyday decisions. Fast, clear and easy to use.", heading: "Calculate smarter with Calcrekha", body: "Explore practical calculators for everyday maths, personal finance, education, business and common conversions. Enter your values, review the assumptions and calculate in your browser." },
  "/calculators": { title: "All Calculators | Calcrekha", description: "Browse free Calcrekha calculators for finance, maths, education, business and everyday tasks.", heading: "All calculators", body: "Browse the calculator directory to find a tool by topic. Each calculator explains its inputs and formula so you can review how the result is produced." },
  "/about": { title: "About Calcrekha", description: "Learn about Calcrekha's free, privacy-conscious calculator platform.", heading: "About Calcrekha", body: "Calcrekha provides practical online calculators with clear inputs, formulas and results. Calculator inputs are processed in your browser." },
  "/contact": { title: "Contact Calcrekha", description: "Contact Calcrekha with feedback, corrections or support requests.", heading: "Contact Calcrekha", body: "For questions, corrections or support, contact the Calcrekha team by email at khelkutumb@gmail.com." },
  "/privacy": { title: "Privacy Policy | Calcrekha", description: "Read how Calcrekha handles calculator inputs and website information.", heading: "Privacy policy", body: "Calculator inputs are processed locally in your browser and are not sent to a Calcrekha account database. Contact khelkutumb@gmail.com with privacy questions." },
  "/terms": { title: "Terms of Use | Calcrekha", description: "Review the terms for using Calcrekha calculators.", heading: "Terms of use", body: "Use Calcrekha for lawful personal or business purposes. Check input values, units, assumptions and outputs before relying on a result." },
  "/disclaimer": { title: "Disclaimer | Calcrekha", description: "Understand the intended uses and limitations of Calcrekha calculators.", heading: "Disclaimer", body: "Calcrekha provides general-purpose calculations and educational information. Outputs may rely on simplified assumptions and are not professional financial, tax, legal or medical advice." }
};
function setTag(html, regex, replacement) {
  return regex.test(html) ? html.replace(regex, replacement) : html.replace("</head>", replacement + "\n</head>");
}
function routePath(path) { return path === "/" ? "/" : path.replace(/\/+$/u, ""); }
function canonicalPath(path) { const clean = routePath(path); return clean === "/" ? "/" : clean + "/"; }
const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/gu)].map((match) => routePath(new URL(match[1]).pathname));
if (!paths.length) throw new Error("Sitemap contains no URLs; refusing to prerender an empty site.");
for (const path of paths) {
  let page = staticPages[path];
  const calculatorMatch = path.match(/^\/calculator\/([^/]+)$/u);
  if (calculatorMatch) {
    const calculator = calculators.get(calculatorMatch[1]);
    if (!calculator) throw new Error("Sitemap calculator route has no calculator definition: " + path);
    page = {
      title: calculator.title + " | Free Online Calculator | Calcrekha",
      description: calculator.description + " See the formula, understand the assumptions and calculate instantly with Calcrekha.",
      heading: calculator.title,
      body: calculator.description + " Formula: " + calculator.formula + ". Enter your values in the interactive calculator to calculate a result. Review the inputs and assumptions before using the result."
    };
  }
  if (!page) throw new Error("Sitemap route has no matching page metadata: " + path);
  const url = origin + canonicalPath(path);
  let html = base;
  html = setTag(html, /<title>[\s\S]*?<\/title>/u, "<title>" + escapeHtml(page.title) + "</title>");
  html = setTag(html, /<meta name="description" content="[^"]*"\s*\/>/u, '<meta name="description" content="' + escapeHtml(page.description) + '" />');
  html = setTag(html, /<link rel="canonical" href="[^"]*"\s*\/>/u, '<link rel="canonical" href="' + escapeHtml(url) + '" />');
  html = setTag(html, /<meta property="og:title" content="[^"]*"\s*\/>/u, '<meta property="og:title" content="' + escapeHtml(page.title) + '" />');
  html = setTag(html, /<meta property="og:description" content="[^"]*"\s*\/>/u, '<meta property="og:description" content="' + escapeHtml(page.description) + '" />');
  html = setTag(html, /<meta property="og:site_name" content="[^"]*"\s*\/>/u, '<meta property="og:site_name" content="Calcrekha" />');
  html = setTag(html, /<meta property="og:url" content="[^"]*"\s*\/>/u, '<meta property="og:url" content="' + escapeHtml(url) + '" />');
  html = setTag(html, /<meta name="twitter:title" content="[^"]*"\s*\/>/u, '<meta name="twitter:title" content="' + escapeHtml(page.title) + '" />');
  html = setTag(html, /<meta name="twitter:description" content="[^"]*"\s*\/>/u, '<meta name="twitter:description" content="' + escapeHtml(page.description) + '" />');
  html = setTag(html, /<meta name="robots" content="[^"]*"\s*\/>/u, '<meta name="robots" content="index,follow,max-image-preview:large" />');
  const structured = { "@context": "https://schema.org", "@type": calculatorMatch ? "SoftwareApplication" : "WebPage", name: page.title, description: page.description, url, publisher: { "@type": "Organization", name: "Calcrekha" }, isPartOf: { "@type": "WebSite", name: "Calcrekha", url: origin + "/" }, ...(calculatorMatch ? { applicationCategory: "UtilitiesApplication", operatingSystem: "Any", offers: { "@type": "Offer", price: "0", priceCurrency: "INR" } } : {}) };
  const fallback = '<main class="seo-prerender-fallback"><h1>' + escapeHtml(page.heading) + '</h1><p>' + escapeHtml(page.body) + '</p><p><a href="/calculators">Browse all calculators</a> · <a href="/about">About Calcrekha</a> · <a href="/contact">Contact</a></p></main>';
  html = html.replace('id="root"></div>', 'id="root">' + fallback + '</div>');
  html = html.replace("</head>", '<script type="application/ld+json">' + JSON.stringify(structured) + "</script>\n</head>");
  const output = path === "/" ? "dist/index.html" : join("dist", canonicalPath(path).slice(1), "index.html");
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, html, "utf8");
}
console.log("Prerendered " + paths.length + " Calcrekha routes with route-specific titles, descriptions, canonical URLs and crawlable content.");
