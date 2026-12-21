/* Blikkfang Studio – ny bestilling (Vercel)
   Lagrer bestilling + bilder privat i Vercel Blob, og varsler på e-post via Resend
   når RESEND_API_KEY og NOTIFY_EMAIL er satt. */
import { put } from "@vercel/blob";
import { waitUntil } from "@vercel/functions";
import { json, esc, toBase64 } from "./_lib.js";

const MAX_FILES = 5;
const MAX_TOTAL_BYTES = 4 * 1024 * 1024; // Vercel tar maks 4,5 MB per forespørsel
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif", "image/heic"];

export async function POST(request) {
  let form;
  try { form = await request.formData(); } catch { return json({ ok: false, error: "Ugyldig skjema" }, 400); }

  if (form.get("bot-field")) return json({ ok: true });

  const get = (k, max = 200) => String(form.get(k) || "").trim().slice(0, max);
  const order = {
    navn: get("navn"), epost: get("epost"), type: get("type"), pakke: get("pakke"),
    frist: get("frist", 20), beskrivelse: get("beskrivelse", 5000),
    mottatt: new Date().toISOString(), filer: [],
  };

  if (!order.navn || !order.type || !order.beskrivelse || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(order.epost)) {
    return json({ ok: false, error: "Mangler påkrevde felt" }, 400);
  }
  if (!form.get("samtykke")) return json({ ok: false, error: "Mangler samtykke" }, 400);

  const files = form.getAll("referanser").filter((f) => typeof f === "object" && f.size > 0);
  if (files.length > MAX_FILES) return json({ ok: false, error: `Maks ${MAX_FILES} bilder` }, 400);
  const total = files.reduce((s, f) => s + f.size, 0);
  if (total > MAX_TOTAL_BYTES) return json({ ok: false, error: "Bildene er for store" }, 413);
  if (files.some((f) => !ALLOWED_TYPES.includes(f.type))) return json({ ok: false, error: "Kun bilder er lov" }, 400);

  // Nyeste først: listen sorteres alfabetisk, så vi teller baklengs
  const id = `${String(9999999999999 - Date.now()).padStart(13, "0")}-${crypto.randomUUID().slice(0, 8)}`;

  const attachments = [];
  for (let i = 0; i < files.length; i++) {
    const f = files[i];
    const navn = f.name.slice(0, 120) || `bilde-${i + 1}`;
    const buf = await f.arrayBuffer();
    const key = `filer/${id}/${i}`;
    await put(key, buf, { access: "private", contentType: f.type, addRandomSuffix: false });
    attachments.push({ filename: navn, content: toBase64(buf) });
    order.filer.push({ key, navn });
  }

  await put(`bestillinger/${id}.json`, JSON.stringify(order), {
    access: "private", contentType: "application/json", addRandomSuffix: false,
  });

  if (process.env.RESEND_API_KEY && process.env.NOTIFY_EMAIL) {
    waitUntil(sendNotification(order, attachments, new URL("/admin", request.url).href));
  }
  return json({ ok: true });
}

export function GET() {
  return json({ ok: false, error: "Bruk POST" }, 405);
}

async function sendNotification(o, attachments, adminUrl) {
  const rows = [["Navn", o.navn], ["E-post", o.epost], ["Type", o.type], ["Pakke", o.pakke], ["Frist", o.frist || "Ingen"]];
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n") + `\n\n${o.beskrivelse}\n\nReferansebilder: ${attachments.length}\nAlle bestillinger: ${adminUrl}\n\nSvar på denne e-posten for å svare kunden.`;
  const html = `<h2 style="font-family:sans-serif">Ny bestilling: ${esc(o.type)}</h2>
<table style="font-family:sans-serif;font-size:15px">${rows.map(([k, v]) => `<tr><td style="padding:4px 16px 4px 0;color:#666">${k}</td><td><b>${esc(v)}</b></td></tr>`).join("")}</table>
<p style="font-family:sans-serif;font-size:15px;white-space:pre-wrap;background:#f3f3f7;padding:14px;border-radius:8px">${esc(o.beskrivelse)}</p>
<p style="font-family:sans-serif;font-size:14px;color:#666">Referansebilder: ${attachments.length} (vedlagt) · <a href="${adminUrl}">Alle bestillinger</a><br>Svar på denne e-posten for å svare kunden direkte.</p>`;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.NOTIFY_FROM || "EyeCatch Studios <onboarding@resend.dev>",
        to: [process.env.NOTIFY_EMAIL], reply_to: o.epost,
        subject: `Ny bestilling: ${o.type} – ${o.navn}`, text, html, attachments,
      }),
    });
    if (!res.ok) console.log("Resend-feil", res.status, await res.text());
  } catch (err) {
    console.log("Kunne ikke sende varsel", err);
  }
}
