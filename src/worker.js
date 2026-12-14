export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;

    const m = path.match(/^\/secure\/([A-Za-z]{2})\/?$/);
    if (m) {
      const code = m[1].toLowerCase();
      const obj = await env.FLAGS.get(code + ".png");
      if (!obj) {
        return new Response("Flag not found for " + code.toUpperCase(), { status: 404 });
      }
      return new Response(obj.body, {
        headers: { "Content-Type": "image/png", "Cache-Control": "no-store" },
      });
    }

    if (path === "/secure" || path === "/secure/") {
      let email = "unknown";
      const jwt = request.headers.get("Cf-Access-Jwt-Assertion");
      if (jwt) {
        try {
          let part = jwt.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
          while (part.length % 4) part += "=";
          const payload = JSON.parse(atob(part));
          email = payload.email || "unknown";
        } catch (e) {}
      }
      const timestamp = new Date().toISOString();
      const country = (request.cf && request.cf.country) || "XX";
      const html = "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"utf-8\"><title>Secure</title></head>\n<body style=\"font-family:sans-serif;padding:2rem;\">\n<p>" +
        email + " authenticated at " + timestamp +
        " from <a href=\"/secure/" + country + "\">" + country + "</a></p>\n</body></html>";
      return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } });
    }

    return new Response("Not found", { status: 404 });
  },
};
