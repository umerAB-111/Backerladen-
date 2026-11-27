import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, category, message } = body;

    // Einfache Validierung
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Bitte füllen Sie Name, E-Mail und Nachricht aus." },
        { status: 400 }
      );
    }

    // Ziel-E-Mail-Adresse (Standard oder aus Umgebungsvariablen)
    const recipientEmail = process.env.CONTACT_EMAIL || "hallo@backerladen.de";
    const resendApiKey = process.env.RESEND_API_KEY;

    // 1. Wenn RESEND_API_KEY konfiguriert ist, senden wir die E-Mail via Resend API
    if (resendApiKey) {
      const emailPayload = {
        from: "Bäckerladen Website <onboarding@resend.dev>",
        to: [recipientEmail],
        reply_to: email,
        subject: `Neue Anfrage / Vorbestellung von ${name} (${category || "Allgemein"})`,
        html: `
          <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #1E1712; max-width: 600px; padding: 20px; border: 1px solid #E4D4BE; border-radius: 12px;">
            <h2 style="color: #7A4822; border-bottom: 2px solid #F2E9DC; padding-bottom: 10px;">
              🍞 Neue Nachricht über den Bäckerladen
            </h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>E-Mail:</strong> <a href="mailto:${email}">${email}</a></p>
            ${phone ? `<p><strong>Telefon:</strong> <a href="tel:${phone}">${phone}</a></p>` : ""}
            <p><strong>Kategorie:</strong> ${category || "Allgemeine Anfrage"}</p>
            <div style="background-color: #FAF7F2; padding: 15px; border-radius: 8px; margin-top: 15px; border-left: 4px solid #7A4822;">
              <p style="margin: 0; font-weight: bold; color: #7A4822;">Nachricht / Vorbestellung:</p>
              <p style="margin-top: 8px; white-space: pre-wrap;">${message}</p>
            </div>
            <p style="margin-top: 25px; font-size: 12px; color: #685749; border-top: 1px solid #F2E9DC; padding-top: 10px;">
              Gesendet von der Bäckerladen Website. Sie können direkt auf diese E-Mail antworten.
            </p>
          </div>
        `,
      };

      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${resendApiKey}`,
        },
        body: JSON.stringify(emailPayload),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        console.error("Resend API Error:", errorData);
        // Falls API-Fehler, loggen wir und geben eine hilfreiche Nachricht zurück
      }
    } else {
      // Wenn noch kein Resend API Key hinterlegt ist, protokollieren wir die E-Mail sicher in der Konsole
      console.log("-----------------------------------------");
      console.log("📥 NEUE NACHRICHT EINGEGANGEN (Mock-Modus):");
      console.log(`Von: ${name} <${email}>`);
      console.log(`Telefon: ${phone || "Nicht angegeben"}`);
      console.log(`Kategorie: ${category || "Allgemein"}`);
      console.log(`Nachricht: ${message}`);
      console.log(`Ziel-E-Mail: ${recipientEmail}`);
      console.log("Hinweis: Trage 'RESEND_API_KEY' in deiner .env.local ein, um echte E-Mails zu versenden.");
      console.log("-----------------------------------------");
    }

    return NextResponse.json({
      success: true,
      message: "Vielen Dank! Ihre Nachricht wurde erfolgreich an die Backstube übermittelt.",
    });
  } catch (err: any) {
    console.error("Kontaktformular Fehler:", err);
    return NextResponse.json(
      { error: "Es gab ein Problem beim Übermitteln Ihrer Nachricht. Bitte versuchen Sie es später erneut." },
      { status: 500 }
    );
  }
}
