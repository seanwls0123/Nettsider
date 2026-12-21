/* Blikkfang Studio – admin (Vercel). /admin, /admin/fil/<key>, POST /admin/slett/<id> */
import { get, list, del } from "@vercel/blob";
import { esc, isAuthorized } from "./_lib.js";

async function readJson(pathname) {
  const r = await get(pathname, { access: "private" });
  if (!r || r.statusCode !== 200) return null;
  return JSON.parse(await new Response(r.stream).text());
}

async function handle(request) {
  if (!isAuthorized(request)) {
    return new Response("Logg inn for å se bestillinger.", {
      status: 401,
      headers: { "WWW-Authenticate": 'Basic realm="Blikkfang admin", charset="UTF-8"' },
    });
  }
  const url = new URL(request.url);
  const p = url.searchParams.get("p") || "";

  if (p.startsWith("fil/")) {
    const key = decodeURIComponent(p.slice(4));
    if (!/^filer\/[0-9a-f-]+\/\d+$/.test(key)) return new Response("Ikke funnet", { status: 404 });
    const r = await get(key, { access: "private" });
    if (!r || r.statusCode !== 200) return new Response("Ikke funnet", { status: 404 });
    return new Response(r.stream, { headers: { "Content-Type": r.blob.contentType, "X-Content-Type-Options": "nosniff", "Cache-Control": "private, no-store" } });
  }

  if (p.startsWith("slett/") && request.method === "POST") {
    const id = decodeURIComponent(p.slice(6));
    if (/^[0-9a-f-]+$/.test(id)) {
      const order = await readJson(`bestillinger/${id}.json`);
      if (order) await del([...order.filer.map((f) => f.key), `bestillinger/${id}.json`]);
    }
    return Response.redirect(new URL("/admin", url), 303);
  }

  const { blobs } = await list({ prefix: "bestillinger/", limit: 100 });
  const orders = (await Promise.all(blobs.map(async (b) => {
    const o = await readJson(b.pathname);
    return o && { id: b.pathname.slice("bestillinger/".length, -5), ...o };
  }))).filter(Boolean);

  const rows = orders.map((o) => `
    <article>
      <header>
        <h2>${esc(o.type)} <span>${esc(o.pakke)}</span></h2>
        <time>${new Date(o.mottatt).toLocaleString("nb-NO", { timeZone: "Europe/Oslo" })}</time>
      </header>
      <p><strong>${esc(o.navn)}</strong> · <a href="mailto:${esc(o.epost)}">${esc(o.epost)}</a>${o.frist ? ` · Frist: <strong>${esc(o.frist)}</strong>` : ""}</p>
      <p class="desc">${esc(o.beskrivelse)}</p>
      ${o.filer.length ? `<div class="files">${o.filer.map((f) => `<a href="/admin/fil/${encodeURIComponent(f.key)}" target="_blank"><img src="/admin/fil/${encodeURIComponent(f.key)}" alt="${esc(f.navn)}"></a>`).join("")}</div>` : ""}
      <form method="POST" action="/admin/slett/${encodeURIComponent(o.id)}" onsubmit="return confirm('Slette denne bestillingen for godt?')">
        <button>Slett</button>
      </form>
    </article>`).join("");

  return new Response(`<!DOCTYPE html>
<html lang="no"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><title>Bestillinger</title>
<style>
  body{margin:0;font-family:system-ui,sans-serif;background:#0b0714;color:#f4f1fa;padding:1.5rem}
  main{max-width:800px;margin:auto} h1{margin-top:0}
  article{background:#1a1130;border:1px solid #2c2047;border-radius:14px;padding:1.3rem;margin-bottom:1rem}
  article header{display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap}
  h2{margin:0;font-size:1.15rem} h2 span{font-size:.8rem;background:#a855f7;padding:.15rem .6rem;border-radius:99px;margin-left:.4rem}
  time{color:#b3aac6;font-size:.9rem} a{color:#2dd4bf} .desc{white-space:pre-wrap;color:#d8d2e6}
  .files{display:flex;gap:.6rem;flex-wrap:wrap;margin-bottom:1rem} .files img{width:110px;height:110px;object-fit:cover;border-radius:8px}
  button{background:none;border:1px solid #fb7185;color:#fb7185;border-radius:8px;padding:.4rem .9rem;cursor:pointer}
</style></head>
<body><main>
  <h1>Bestillinger (${orders.length})</h1>
  ${rows || "<p>Ingen bestillinger ennå.</p>"}
</main></body></html>`, { headers: { "Content-Type": "text/html; charset=UTF-8", "Cache-Control": "no-store" } });
}

export const GET = handle;
export const POST = handle;
