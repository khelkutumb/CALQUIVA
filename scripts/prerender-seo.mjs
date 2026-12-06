import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const origin = "https://calcrekha.pages.dev";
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
  "/about": { title: "About Calcrekha", description: "Discover Calcrekha's free online calculators for maths, finance, education and everyday tasks, with clear formulas and browser-based results.", heading: "About Calcrekha", body: "Calcrekha provides practical online calculators with clear inputs, formulas and results. Calculator inputs are processed in your browser." },
  "/contact": { title: "Contact Calcrekha", description: "Contact the Calcrekha team for calculator support, formula corrections, accessibility feedback, new tool suggestions or general questions.", heading: "Contact Calcrekha", body: "For questions, corrections or support, contact the Calcrekha team by email at khelkutumb@gmail.com." },
  "/privacy": { title: "Privacy Policy | Calcrekha", description: "Read how Calcrekha handles calculator inputs, browser processing, technical website information and privacy questions.", heading: "Privacy policy", body: "Calculator inputs are processed locally in your browser and are not sent to a Calcrekha account database. Contact khelkutumb@gmail.com with privacy questions." },
  "/terms": { title: "Terms of Use | Calcrekha", description: "Review the terms for using Calcrekha online calculators, including responsible use, result accuracy, assumptions and service availability.", heading: "Terms of use", body: "Use Calcrekha for lawful personal or business purposes. Check input values, units, assumptions and outputs before relying on a result." },
  "/disclaimer": { title: "Disclaimer | Calcrekha", description: "Understand the intended uses and limitations of Calcrekha calculators.", heading: "Disclaimer", body: "Calcrekha provides general-purpose calculations and educational information. Outputs may rely on simplified assumptions and are not professional financial, tax, legal or medical advice." }
};
const staticSections = {
  "/": [
    { heading: "Find a calculator for your task", paragraphs: ["Calcrekha brings together calculators for percentages, education, personal finance, business decisions, dates, time and everyday conversions. Browse the directory by topic, then open the calculator that matches the values you want to work with. Each calculator has its own page so you can return to a specific calculation when needed.", "Use the calculator's input labels to understand which values are required. Check units, time periods and assumptions before calculating, especially when a result depends on interest rates, tax rules or other changing information."] },
    { heading: "Understand the calculation, not just the answer", paragraphs: ["A useful calculator should make its method understandable. Calcrekha's calculator pages show the formula or calculation basis alongside the interactive tool so learners can review how an answer is produced. Try a simple set of values first, then compare the result with a manual calculation when accuracy matters.", "The tools are intended for general calculations and learning. Verify important financial, tax, legal or health-related decisions with an appropriate qualified source."] }
  ],
  "/calculators": [
    { heading: "Browse by subject and calculation", paragraphs: ["The calculator directory helps you find a tool by the type of problem you need to solve. Use finance calculators for interest, savings and loan estimates; maths calculators for percentages, ratios and number operations; and education calculators for marks, attendance and grade-related calculations.", "Other tools cover work hours, daily wages, bill splitting, fuel costs, measurements and common date calculations. Open an individual calculator to see its inputs and formula before entering your values."] },
    { heading: "Choose the right inputs", paragraphs: ["Before calculating, check whether a tool expects a percentage, decimal, date, monthly amount, annual rate or another unit. A correct formula can still produce a misleading answer if the input period or unit is wrong. Review the result and assumptions, then adjust the values if you need to compare different scenarios.", "Use the directory links to move between related calculators without having to return to the homepage each time."] }
  ],
  "/about": [
    { heading: "Practical calculators with clear methods", paragraphs: ["Calcrekha is a collection of online calculators for everyday maths, personal finance, education, business and common tasks. The aim is to make calculations easier to access while keeping the inputs, formula and result understandable rather than presenting a number without context.", "The calculator collection is organised into dedicated pages so that visitors can find a tool for a particular problem and review its calculation method."] },
    { heading: "Designed for learning and everyday use", paragraphs: ["Students can use the maths and education tools to check calculations and understand numerical relationships. Individuals and small businesses can use finance and everyday calculators to explore estimates and compare values.", "Calcrekha is a general-purpose calculator platform. It does not replace professional financial, tax, legal or medical advice, and users should verify important decisions with an appropriate source."] }
  ],
  "/contact": [
    { heading: "How to report a problem", paragraphs: ["If a calculator gives an unexpected result or a page does not work, tell us which calculator you used, the browser and device, and the steps that led to the issue. Include the input types or units involved, but avoid sending passwords, payment details or other confidential information.", "For a calculation correction, include the formula or reference you believe should be checked and a small example using non-sensitive values. This makes it easier to reproduce and review the issue."] },
    { heading: "Feedback and suggestions", paragraphs: ["For support, corrections and product feedback, contact the Calcrekha team at khelkutumb@gmail.com. Suggestions for new calculators are most useful when they describe the calculation, the inputs a visitor would need and the situation where the tool would help.", "Calcrekha cannot provide personalised financial, tax, legal or medical advice through support messages."] }
  ],
  "/disclaimer": [
    { heading: "General-purpose calculations", paragraphs: ["Calcrekha provides calculators for educational and general informational use. Results depend on the values entered, the formula implemented and any assumptions described on the calculator page. The output may not include every fee, tax, rule, exception or real-world factor that applies to an individual situation.", "A calculator result is not a recommendation to buy, sell, borrow, invest, diagnose or take a legal action. Review the method and verify important results independently."] },
    { heading: "Financial, tax and health-related decisions", paragraphs: ["Interest, loan, savings, tax and investment calculations may use simplified assumptions and may not reflect current rates, product terms, eligibility rules or personal circumstances. BMI and other health-related calculations are informational and are not a diagnosis or substitute for medical assessment.", "Consult an appropriately qualified professional or official source when a decision has financial, legal, tax or health consequences."] }
  ],
  "/privacy": [
    { heading: "Calculator inputs and browser processing", paragraphs: ["Calcrekha's calculators are designed to process calculation inputs in your browser. You do not need to create an account to use the general calculator tools. Avoid entering passwords, payment credentials or confidential personal information into any website form unless it is required and you understand how it is handled.", "Some website functions may rely on browser settings or technical services needed to deliver the pages. Your browser may also store preferences or site data according to its own configuration."] },
    { heading: "Technical information and privacy questions", paragraphs: ["Hosting, security and analytics services may process technical information such as page requests, browser details and network data to operate and protect the website. The exact information handled depends on the services enabled for the site.", "For privacy questions, contact khelkutumb@gmail.com. You can also use your browser's site settings to review or clear stored website data."] }
  ],
  "/terms": [
    { heading: "Using the calculators responsibly", paragraphs: ["You may use Calcrekha for lawful personal, educational or business calculations. You are responsible for entering appropriate values, checking units and reviewing the result before relying on it. Do not use the website to disrupt the service, bypass security controls or submit malicious content.", "Do not present a general calculator result as a professional certification, official assessment or guaranteed outcome."] },
    { heading: "Changes, accuracy and availability", paragraphs: ["Calculators and explanations may be updated as the site is improved. Although care is taken when implementing formulas, no website can guarantee that every result will be suitable for every situation or that every page will be available without interruption.", "Keep your own records of important calculations and verify consequential results with a trusted source or qualified professional."] }
  ]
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
    const title = calculator.title + " | Calcrekha";
    const descriptionBase = calculator.description + " Use the free calculator and review its formula.";
    const description = descriptionBase.length <= 155
      ? descriptionBase
      : descriptionBase.slice(0, 152).replace(/\s+\S*$/u, "") + "…";
    page = {
      title,
      description,
      heading: calculator.title,
      body: calculator.description + " Formula: " + calculator.formula + ". Enter the values requested by the calculator, calculate the result and review the assumptions before using it.",
      calculator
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
  const relatedCalculators = page.calculator
    ? [...calculators.values()].filter((item) => item.slug !== page.calculator.slug && item.category === page.calculator.category).slice(0, 6)
    : [];
  const relatedLinks = relatedCalculators.map((item) => '<li><a href="/calculator/' + escapeHtml(item.slug) + '/">' + escapeHtml(item.title) + '</a></li>').join("");
  const staticContent = (staticSections[path] || []).map((section) => '<section><h2>' + escapeHtml(section.heading) + '</h2>' + section.paragraphs.map((paragraph) => '<p>' + escapeHtml(paragraph) + '</p>').join('') + '</section>').join('');
  const fallback = page.calculator
    ? '<main class="seo-prerender-fallback"><h1>' + escapeHtml(page.heading) + '</h1>' +
      '<p>' + escapeHtml(page.calculator.description) + '</p>' +
      '<section><h2>What this calculator does</h2><p>This free online ' + escapeHtml(page.calculator.title.toLowerCase()) + ' helps you work through ' + escapeHtml(page.calculator.description.charAt(0).toLowerCase() + page.calculator.description.slice(1)) + ' The result is calculated from the values you enter in the calculator.</p></section>' +
      '<section><h2>How to use the calculator</h2><ol><li>Read the input labels and enter the values requested by the calculator.</li><li>Check that the values and units match the information you want to calculate.</li><li>Run the calculation and review the displayed result.</li><li>Use the formula and explanation below to understand how the result was produced.</li></ol></section>' +
      '<section><h2>Formula used</h2><p>' + escapeHtml(page.calculator.formula) + '</p><p>The formula is shown here so you can check the calculation method. Results depend on the inputs and assumptions used; review them before relying on a result.</p></section>' +
      '<section><h2>When to use this calculator</h2><p>Use this tool when you need a quick calculation related to ' + escapeHtml(page.calculator.category.toLowerCase()) + '. It is designed for general information and learning. For decisions that require professional judgement, verify the result with an appropriate qualified source.</p></section>' +
      '<nav aria-label="Related calculators"><h2>Related calculators</h2><ul>' + relatedLinks + '</ul><p><a href="/calculators/">Browse all calculators</a> · <a href="/about/">About Calcrekha</a> · <a href="/contact/">Contact</a></p></nav></main>'
    : '<main class="seo-prerender-fallback"><h1>' + escapeHtml(page.heading) + '</h1><p>' + escapeHtml(page.body) + '</p>' + staticContent + '<p><a href="/calculators/">Browse all calculators</a> · <a href="/about/">About Calcrekha</a> · <a href="/contact/">Contact</a></p></main>';
  html = html.replace('id="root"></div>', 'id="root">' + fallback + '</div>');
  html = html.replace("</head>", '<script type="application/ld+json">' + JSON.stringify(structured) + "</script>\n</head>");
  const output = path === "/" ? "dist/index.html" : join("dist", canonicalPath(path).slice(1), "index.html");
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, html, "utf8");
}
console.log("Prerendered " + paths.length + " Calcrekha routes with route-specific titles, descriptions, canonical URLs and crawlable content.");
