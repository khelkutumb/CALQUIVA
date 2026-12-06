export async function onRequest(context) {
  const requestUrl = new URL(context.request.url);

  // Keep the previous Pages hostname alive only as a permanent redirect.
  if (requestUrl.hostname === "calcurekha.pages.dev") {
    const destination = new URL(requestUrl.pathname + requestUrl.search, "https://calcrekha.pages.dev");
    return Response.redirect(destination.toString(), 301);
  }

  const response = await context.next();
  const pathname = requestUrl.pathname;

  if (pathname !== "/sitemap.xml" && pathname !== "/robots.txt") {
    return response;
  }

  const headers = new Headers(response.headers);
  if (pathname === "/sitemap.xml") {
    headers.set("Content-Type", "application/xml");
  } else {
    headers.set("Content-Type", "text/plain; charset=utf-8");
  }
  headers.set("X-Content-Type-Options", "nosniff");

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers
  });
}
