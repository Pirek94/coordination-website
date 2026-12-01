import { NextResponse } from "next/server";
import { Resend } from "resend";
import { bindings, waitUntil } from "@/lib/cloudflare";

/** Anything longer than this is a paste accident, not a question for us. */
const MAX_MESSAGE = 4000;
const MAX_EMAIL = 254;
const MAX_PHONE = 32;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function readFlag(payload: unknown, key: string) {
  if (typeof payload !== "object" || payload === null) return false;

  return (payload as Record<string, unknown>)[key] === true;
}

function readField(payload: unknown, key: string) {
  if (typeof payload !== "object" || payload === null) return "";

  const value = (payload as Record<string, unknown>)[key];

  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.CONTACT_EMAIL;

  // A missing key is our problem, not the sender's, so it never reaches them.
  if (!apiKey || !from || !to) {
    console.error(
      "Formularz kontaktowy: brak RESEND_API_KEY, RESEND_FROM_EMAIL lub CONTACT_EMAIL",
    );

    return NextResponse.json(
      { error: "Formularz jest chwilowo niedostępny. Napisz na kontakt@coordination.pl." },
      { status: 500 },
    );
  }

  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Nie udało się odczytać wiadomości." }, { status: 400 });
  }

  const email = readField(payload, "email");
  const phone = readField(payload, "phone");
  const message = readField(payload, "message");
  const consent = readFlag(payload, "consent");
  const newsletter = readFlag(payload, "newsletter");

  if (!EMAIL.test(email) || email.length > MAX_EMAIL) {
    return NextResponse.json({ error: "Podaj poprawny adres e-mail." }, { status: 400 });
  }

  if (!phone) {
    return NextResponse.json({ error: "Podaj numer telefonu." }, { status: 400 });
  }

  if (phone.length > MAX_PHONE) {
    return NextResponse.json({ error: "Podaj krótszy numer telefonu." }, { status: 400 });
  }

  // Without the data-processing consent there is nothing we may do with any of
  // this, so it never leaves the route.
  if (!consent) {
    return NextResponse.json(
      { error: "Potrzebujemy zgody na przetwarzanie danych." },
      { status: 400 },
    );
  }

  if (!message) {
    return NextResponse.json({ error: "Napisz treść wiadomości." }, { status: 400 });
  }

  if (message.length > MAX_MESSAGE) {
    return NextResponse.json(
      { error: "Wiadomość jest za długa. Zmieść się w 4000 znaków." },
      { status: 400 },
    );
  }

  const header = [
    `Nadawca: ${email}`,
    `Telefon: ${phone}`,
    `Zgoda na przetwarzanie danych: ${consent ? "tak" : "nie"}`,
    `Newsletter: ${newsletter ? "tak" : "nie"}`,
  ];

  const resend = new Resend(apiKey);

  // The sender's address is the reply-to, so answering the notification answers
  // the person: `from` has to stay on our own verified domain.
  const { error } = await resend.emails.send({
    from,
    to,
    replyTo: email,
    subject: `Porozmawiajmy: wiadomość od ${email}`,
    text: `${header.join("\n")}\n\n${message}\n`,
  });

  if (error) {
    console.error("Formularz kontaktowy: Resend odrzucił wysyłkę", error);

    return NextResponse.json(
      { error: "Nie udało się wysłać wiadomości. Spróbuj ponownie za chwilę." },
      { status: 502 },
    );
  }

  // The message already reached our inbox, so whatever happens to the CRM copy
  // stays out of the answer the sender gets.
  await recordInquiry(email, phone, message);

  return NextResponse.json({ ok: true });
}

/**
 * Copies a sent message into Simple CRM (the coordination-simple-crm Worker) as
 * an inquiry, through the CRM service binding rather than a public URL. Never
 * throws: a CRM failure is only logged.
 */
async function recordInquiry(email: string, phone: string, message: string) {
  // Like the rest of the app, only production talks to Worker bindings; under
  // `next dev` the CRM binding would point at a Worker that is not running.
  if (process.env.NODE_ENV !== "production") {
    console.info("Formularz kontaktowy: poza produkcją pomijam zapis zapytania w CRM");
    return;
  }

  try {
    const { CRM: crm } = await bindings();

    if (!crm) {
      console.info("Formularz kontaktowy: brak bindingu CRM, pomijam zapis zapytania");
      return;
    }

    // The host is a placeholder: a service binding needs a valid URL but routes
    // on the path alone.
    const insert = crm
      .fetch("https://crm/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ source: "coordination", email, phone, message }),
      })
      .then(async (response) => {
        if (!response.ok) {
          const detail = await response.text().catch(() => "");

          console.error(
            `Formularz kontaktowy: CRM odrzucił zapytanie (HTTP ${response.status})`,
            detail.slice(0, 500),
          );
        }
      })
      .catch((error: unknown) => {
        console.error("Formularz kontaktowy: nie udało się zapisać zapytania w CRM", error);
      });

    const defer = await waitUntil().catch(() => undefined);

    if (defer) defer(insert);
    else await insert;
  } catch (error) {
    console.error("Formularz kontaktowy: nie udało się zapisać zapytania w CRM", error);
  }
}
