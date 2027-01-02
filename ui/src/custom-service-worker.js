/* RegExp pattern to match URLs in the shared target text (apps often share additional text, not only URLs) */
const URL_PATTERN = /https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)/gi;

self.addEventListener("fetch", (event) => {
  if (event.request.method === "GET") {
    const url = new URL(event.request.url);

    if (url.pathname.endsWith("/share-target")) {
      const urlRegExp = new RegExp(URL_PATTERN);
      // Apps share a link in "url", in "text", or in both (often with a
      // title or a comment around it), and any of them can be missing:
      // reading only "text" threw on a share without one.
      const sharedText = ["url", "text", "title"]
        .map((name) => url.searchParams.get(name))
        .filter(Boolean)
        .join(" ");
      const matches = [...new Set([...sharedText.matchAll(urlRegExp)].map((m) => m[0]))];
      const basePath = url.pathname.split("/").slice(0, -1).join("/");

      event.respondWith(
        (async () => {
          // Share-target defaults are explicit (issue #19): best/any/
          // auto-start, not the saved form defaults (the service worker
          // cannot read them). Failures redirect with ?share=failed so
          // the UI can toast instead of silently pretending success.
          let status = "ok";
          if (!matches.length) {
            status = "no-url";
          } else {
            const results = await Promise.allSettled(
              matches.map(async (url) => {
                const response = await fetch(`${basePath}/add`, {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    url,
                    quality: "best",
                    format: "any",
                    auto_start: true,
                  }),
                });
                if (!response.ok) throw new Error(`HTTP ${response.status}`);
              })
            );
            if (results.some((r) => r.status === "rejected")) status = "failed";
          }
          return Response.redirect(`${basePath || "/"}?share=${status}`, 303);
        })()
      );
    }
  }
});

importScripts("./ngsw-worker.js");
