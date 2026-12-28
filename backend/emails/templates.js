/**
 * E-Mail Templates for Kleine Musikschule Karlsruhe
 *
 * This file contains templates for automated replies to users and
 * internal notifications. The code is structured to reuse common
 * HTML parts for consistent styling and easier maintenance.
 */

const { escapeHtml, sanitizeTelHref } = require("../utils/validation");

// ============================================================================
// COMMON COMPONENTS & STYLES
// ============================================================================

const STYLE = {
  fontExternal: "'Helvetica Neue', Helvetica, Arial, sans-serif",
  fontInternal: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
  colors: {
    primary: "#2c3e50",
    text: "#333",
    lightText: "#666",
    muted: "#999",
    bgBody: "#f4f7f6",
    bgCard: "#ffffff",
    highlight: "#9bf1ff",
    highlightBg: "#f8fbfa",
    // Internal styles
    intText: "#334155",
    intBgBody: "#f8fafc",
    intBorder: "#e2e8f0",
    intLabel: "#64748b",
    intVal: "#1e293b",
    intDivider: "#f1f5f9",
  },
};

/**
 * Email-safe logo lockup matching the website header (Asset-1 graphic + stacked "kleine / musikschule")
 */
const emailLogoLockup = (align = "center") => `
  <a href="https://www.kleine-musikschule.de/" style="text-decoration: none; display: inline-block;">
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse: collapse; ${align === "center" ? "margin: 0 auto;" : ""}">
      <tr>
        <td valign="middle" style="padding: 0 12px 0 0;">
          <img src="https://www.kleine-musikschule.de/images/logo-email.png" alt="Logo der kleinen Musikschule Karlsruhe" width="102" height="60" style="display: block; width: 102px; height: 60px; border: 0;">
        </td>
        <td valign="middle" align="left" style="padding: 4px 0 0 0; text-align: left; font-family: 'Source Sans Pro', ${STYLE.fontExternal}; letter-spacing: -0.015em;">
          <div style="font-size: 23px; font-weight: 700; line-height: 0.95; color: #d95b43;">kleine</div>
          <div style="font-size: 18px; font-weight: 600; line-height: 1.05; color: #1c345c; margin-top: 1px;">musikschule</div>
        </td>
      </tr>
    </table>
  </a>
`;

/**
 * Base layout for external automated replies (sent to clients)
 */
const externalEmailLayout = (title, contentHtml) => `
  <html>
    <body style="font-family: ${STYLE.fontExternal}; background-color: ${STYLE.colors.bgBody}; padding: 20px; color: ${STYLE.colors.text};">
      <div style="max-width: 600px; margin: 0 auto; background: ${STYLE.colors.bgCard}; padding: 40px; border-radius: 12px; box-shadow: 0 8px 20px rgba(0,0,0,0.05);">
        
        <div style="text-align: center; margin-bottom: 30px;">
          <div style="margin-bottom: 22px;">
            ${emailLogoLockup("center")}
          </div>
          <h1 style="color: ${STYLE.colors.primary}; margin: 0; font-size: 24px;">${title}</h1>
        </div>
        
        ${contentHtml}
        
        <div style="margin-top: 25px; margin-bottom: 25px; text-align: center;">
          <p style="font-size: 16px; line-height: 1.5; margin: 0 0 15px 0; color: ${STYLE.colors.text};">
            Ganz herzliche musikalische Grüße,<br>
            <strong style="color: ${STYLE.colors.primary};">Alexander Flöter</strong><br>
            <span style="color: ${STYLE.colors.lightText}; font-size: 14px;">Kleine Musikschule Karlsruhe</span>
          </p>
          <img src="https://kleine-musikschule.de/images/alex-portrait-square.jpg" alt="Alexander Flöter" width="100" height="100" style="width: 100px; height: 100px; border-radius: 50%; border: 3px solid ${STYLE.colors.highlight}; display: inline-block;">
        </div>
        
        <hr style="border: none; border-top: 1px solid #eee; margin: 40px 0 20px;">
        <p style="font-size: 12px; color: ${STYLE.colors.muted}; text-align: center; margin: 0;">
          Du kannst auf diese E-Mail direkt antworten, falls du noch Fragen hast!
        </p>

      </div>
    </body>
  </html>
`;

/**
 * Reusable info box component for external emails
 */
const externalInfoBox = (contentHtml, title = "") => `
  <div style="background-color: ${STYLE.colors.highlightBg}; border-left: 4px solid ${STYLE.colors.highlight}; padding: 20px; margin: 30px 0; border-radius: 0 8px 8px 0;">
    ${title ? `<h3 style="margin-top: 0; color: ${STYLE.colors.primary}; font-size: 16px;">${title}</h3>` : ""}
    ${contentHtml}
  </div>
`;

/**
 * Base layout for internal notifications (sent to admin)
 */
const internalEmailLayout = (headerHtml, contentHtml) => `
  <html>
    <body style="font-family: ${STYLE.fontInternal}; background-color: ${STYLE.colors.intBgBody}; padding: 20px; color: ${STYLE.colors.intText}; margin: 0;">
      <div style="max-width: 600px; margin: 0 auto; background: ${STYLE.colors.bgCard}; border-radius: 12px; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06); overflow: hidden;">
        
        ${headerHtml}

        <div style="padding: 30px;">
          ${contentHtml}
        </div>
        
        <div style="background-color: #f1f5f9; padding: 20px; text-align: center; border-top: 1px solid ${STYLE.colors.intBorder};">
          <p style="margin: 0; font-size: 12px; color: #94a3b8;">
            Kleine Musikschule Karlsruhe &mdash; Automatisierte Benachrichtigung
          </p>
        </div>
      </div>
    </body>
  </html>
`;

/**
 * Reusable header component for internal emails
 */
const internalHeader = (title, subtitle, gradientConfig, borderColor, subtitleColor) => `
  <div style="background: linear-gradient(135deg, ${gradientConfig}); padding: 30px 20px; text-align: center; border-bottom: 4px solid ${borderColor};">
    <h1 style="color: #ffffff; margin: 0; font-size: 24px; font-weight: 600; letter-spacing: -0.025em;">${title}</h1>
    <p style="color: ${subtitleColor}; margin: 10px 0 0 0; font-size: 16px; font-weight: 500;">${subtitle}</p>
  </div>
`;

/**
 * Reusable table section for internal emails
 */
const internalTableSection = (title, rowsData) => {
  const rowsHtml = rowsData
    .map((row, index) => {
      const isFirst = index === 0;
      const borderTop = isFirst ? "" : `border-top: 1px solid ${STYLE.colors.intDivider};`;

      if (row.fullWidth) {
        const padding = row.padding || "20px";
        return `
        <tr>
          <td colspan="2" style="padding: ${padding}; ${borderTop} ${row.style || ""}">
            ${row.content}
          </td>
        </tr>
      `;
      }

      return `
      <tr>
        <td style="padding: 12px 0; width: 40%; color: ${STYLE.colors.intLabel}; font-size: 14px; ${borderTop}">${row.label}</td>
        <td style="padding: 12px 0; color: ${STYLE.colors.intVal}; font-weight: 500; ${borderTop}">${row.value}</td>
      </tr>
    `;
    })
    .join("");

  return `
    <table style="width: 100%; border-collapse: collapse; margin-bottom: 25px;">
      <tr>
        <td colspan="2" style="padding: 0 0 10px 0; border-bottom: 2px solid ${STYLE.colors.intBorder};">
          <h3 style="color: #0f172a; margin: 0; font-size: 16px; text-transform: uppercase; letter-spacing: 0.05em;">${title}</h3>
        </td>
      </tr>
      ${rowsHtml}
    </table>
  `;
};

// ============================================================================
// EXTERNAL EMAILS (AUTO-REPLIES TO CLIENTS)
// ============================================================================

function getContactAutoReplyText(name) {
  return [
    `Hallo ${name},`,
    "",
    "vielen Dank für deine Nachricht an die kleine Musikschule Karlsruhe.",
    "Wir melden uns so schnell wie möglich bei dir zurück.",
    "",
    "Musikalische Grüße",
    "Kleine Musikschule Karlsruhe",
  ].join("\n");
}

function getContactAutoReplyHtml(name) {
  const safeName = escapeHtml(name);
  const content = `
    <p style="font-size: 16px; line-height: 1.6;">Hallo <strong>${safeName}</strong>,</p>
    <p style="font-size: 16px; line-height: 1.6;">
      vielen Dank für deine Nachricht an die kleine Musikschule Karlsruhe.
    </p>
    ${externalInfoBox(`
      <p style="margin: 0; font-size: 15px; line-height: 1.5; color: ${STYLE.colors.text};">
        Wir werden dein Anliegen so schnell wie möglich bearbeiten und melden uns in Kürze persönlich bei dir zurück.
      </p>
    `)}
  `;

  return externalEmailLayout("Wir haben deine Nachricht erhalten! 🎵", content);
}

/**
 * Reusable payment request box for course confirmation emails
 */
function coursePaymentBox(amount, kVorname, kNachname) {
  const safeAmount = escapeHtml(amount);
  const verwendungszweck = escapeHtml(
    [kVorname, kNachname].filter(Boolean).join(" ").trim() || "Vorname Nachname (Kursteilnehmer/in)",
  );

  return externalInfoBox(
    `
      <p style="margin: 0 0 12px 0; font-size: 15px; line-height: 1.5; color: ${STYLE.colors.text};">
        Diese E-Mail dient zugleich als <strong>Zahlungsaufforderung</strong>. Bitte überweist die Kursgebühr von <strong>${safeAmount}</strong> (für 10 Kurseinheiten) auf folgendes Konto:
      </p>
      <p style="margin: 0 0 12px 0; font-size: 15px; line-height: 1.7; color: ${STYLE.colors.text};">
        <strong>Empfänger:</strong> Alexander Flöter<br>
        <strong>IBAN:</strong> DE28 1203 0000 1200 7970 64<br>
        <strong>Betrag:</strong> ${safeAmount}<br>
        <strong>Verwendungszweck:</strong> ${verwendungszweck}
      </p>
      <p style="margin: 0; font-size: 13px; line-height: 1.5; color: ${STYLE.colors.lightText};">
        <em>Hinweis: Inhaber des Karlsruher Passes erhalten 30 % Rabatt auf die Kursgebühr.</em>
      </p>
    `,
    "Zahlungsaufforderung & Kontodaten 💳",
  );
}

function getLesPetitsAmisRegistrationAutoReplyHtml(kVorname, vVorname, courseName, kNachname = "") {
  const safeKVorname = escapeHtml(kVorname);
  const safeVVorname = escapeHtml(vVorname);
  const content = `
    <p style="font-size: 16px; line-height: 1.6;">Hallo <strong>${safeKVorname}</strong> und <strong>${safeVVorname}</strong>,</p>
    <p style="font-size: 16px; line-height: 1.6;">
      ich habe eure Anmeldung für den <strong>Musikkurs für Kinder (Les Petits Amis)</strong> erhalten. Ich freue mich wirklich sehr über das Interesse!
    </p>
    ${coursePaymentBox("99 €", kVorname, kNachname)}
    ${externalInfoBox(
      `
      <ul style="margin: 10px 0; padding-left: 20px; font-size: 15px; line-height: 1.5; color: ${STYLE.colors.text};">
        <li>18.01.2027</li>
        <li>25.01.2027</li>
        <li>01.02.2027</li>
        <li>08.02.2027</li>
        <li>15.02.2027</li>
        <li>22.02.2027</li>
        <li>15.03.2027</li>
        <li>22.03.2027</li>
        <li>05.04.2027</li>
        <li>12.04.2027</li>
        <li><strong>19.04.2027</strong> <em>(Ersatztermin, falls ein Termin ausfällt – am 01.03., 08.03. sowie am 29.03. Ostermontag/Osterferien BW findet kein Kurs statt)</em></li>
      </ul>
      <p style="margin-top: 15px; font-size: 14px; color: ${STYLE.colors.lightText};">
        📅 <em>Die Termine findest du auch als iCal-Datei im Anhang dieser E-Mail – einfach öffnen und im Kalender speichern!</em>
      </p>
    `,
      "Die Termine im Überblick",
    )}
  `;

  return externalEmailLayout("Anmeldebestätigung & Zahlungsaufforderung 🎵", content);
}

function getKitaDrachenhoehleRegistrationAutoReplyHtml(kVorname, vVorname, courseName, kNachname = "") {
  const safeKVorname = escapeHtml(kVorname);
  const safeVVorname = escapeHtml(vVorname);
  const content = `
    <p style="font-size: 16px; line-height: 1.6;">Hallo <strong>${safeKVorname}</strong> und <strong>${safeVVorname}</strong>,</p>
    <p style="font-size: 16px; line-height: 1.6;">
      ich habe eure Anmeldung für den <strong>Musikkurs für Kinder (Kita Drachenhöhle)</strong> erhalten. Ich freue mich wirklich sehr über das Interesse!
    </p>
    ${coursePaymentBox("99 €", kVorname, kNachname)}
    ${externalInfoBox(
      `
      <ul style="margin: 10px 0; padding-left: 20px; font-size: 15px; line-height: 1.5; color: ${STYLE.colors.text};">
        <li>20.01.2027</li>
        <li>27.01.2027</li>
        <li>03.02.2027</li>
        <li>10.02.2027</li>
        <li>17.02.2027</li>
        <li>24.02.2027</li>
        <li>10.03.2027</li>
        <li>24.03.2027</li>
        <li>07.04.2027</li>
        <li>14.04.2027</li>
        <li><strong>21.04.2027</strong> <em>(Ersatztermin, falls ein Termin ausfällt – am 03.03., 17.03. sowie am 31.03. Osterferien BW findet kein Kurs statt)</em></li>
      </ul>
      <p style="margin-top: 15px; font-size: 14px; color: ${STYLE.colors.lightText};">
        📅 <em>Die Termine findest du auch als iCal-Datei im Anhang dieser E-Mail – einfach öffnen und im Kalender speichern!</em>
      </p>
    `,
      "Die Termine im Überblick",
    )}
  `;

  return externalEmailLayout("Anmeldebestätigung & Zahlungsaufforderung 🎵", content);
}

function getPfinztalRegistrationAutoReplyHtml(kVorname, vVorname, courseName, kurszeit, kNachname = "") {
  const safeKVorname = escapeHtml(kVorname);
  const safeVVorname = escapeHtml(vVorname);
  const safeKurszeit = escapeHtml(kurszeit);
  const kurszeitHtml = kurszeit
    ? `<p style="font-size: 16px; line-height: 1.6; margin-bottom: 10px;">Ausgewählte Kurszeit: <strong>${safeKurszeit}</strong></p>`
    : "";

  const content = `
    <p style="font-size: 16px; line-height: 1.6;">Hallo <strong>${safeKVorname}</strong> und <strong>${safeVVorname}</strong>,</p>
    <p style="font-size: 16px; line-height: 1.6;">
      ich habe eure Anmeldung für den <strong>Musikkurs für Kinder (Pfinztal)</strong> erhalten. Ich freue mich wirklich sehr über das Interesse!
    </p>
    ${kurszeitHtml}
    ${coursePaymentBox("119 €", kVorname, kNachname)}
    ${externalInfoBox(
      `
      <ul style="margin: 10px 0; padding-left: 20px; font-size: 15px; line-height: 1.5; color: ${STYLE.colors.text};">
        <li>18.01.2027</li>
        <li>25.01.2027</li>
        <li>01.02.2027</li>
        <li>08.02.2027</li>
        <li>15.02.2027</li>
        <li>22.02.2027</li>
        <li>15.03.2027</li>
        <li>22.03.2027</li>
        <li>05.04.2027</li>
        <li>12.04.2027</li>
        <li><strong>19.04.2027</strong> <em>(Ersatztermin, falls ein Termin ausfällt – am 01.03., 08.03. sowie am 29.03. Ostermontag/Osterferien BW findet kein Kurs statt)</em></li>
      </ul>
      <p style="margin-top: 15px; font-size: 14px; color: ${STYLE.colors.lightText};">
        📅 <em>Die Termine findest du auch als iCal-Datei im Anhang dieser E-Mail – einfach öffnen und im Kalender speichern!</em>
      </p>
    `,
      "Die Termine im Überblick",
    )}
  `;

  return externalEmailLayout("Anmeldebestätigung & Zahlungsaufforderung 🎵", content);
}

function getCourseRegistrationAutoReplyHtml(vorname, courseName, kurszeit) {
  const safeVorname = escapeHtml(vorname);
  const safeCourseName = escapeHtml(courseName);
  const safeKurszeit = escapeHtml(kurszeit);
  const kurszeitHtml = kurszeit
    ? `<p style="font-size: 16px; line-height: 1.6;">Dein gewünschtes Zeitfenster: <strong>${safeKurszeit}</strong></p>`
    : "";

  const content = `
    <p style="font-size: 16px; line-height: 1.6;">Hallo <strong>${safeVorname}</strong>,</p>
    <p style="font-size: 16px; line-height: 1.6;">
      ich habe deine Anmeldung für <strong>${safeCourseName}</strong> erhalten. Ich freue mich wirklich sehr über dein Interesse!
    </p>
    ${kurszeitHtml}
    ${externalInfoBox(
      `
      <p style="margin: 0 0 10px 0; font-size: 15px; line-height: 1.5;">Ich schaue mir direkt an, welche Plätze noch frei sind, und melde mich dann ganz bald persönlich mit allen weiteren Details bei dir zurück.</p>
      <p style="margin: 0; font-size: 14px; line-height: 1.5; color: ${STYLE.colors.lightText};"><em>Wichtiger Hinweis: Da die Plätze begrenzt sind, kann ich den Platz oder das gewünschte Zeitfenster leider nicht immer fest garantieren. Wenn der Kurs voll ist, ist er voll – aber ich schaue dann natürlich gerne mit dir gemeinsam nach einer guten Alternative!</em></p>
    `,
      "Wie geht es jetzt weiter?",
    )}
  `;

  return externalEmailLayout("Vielen Dank für die Anmeldung! 🎵", content);
}

// ============================================================================
// INTERNAL EMAILS (NOTIFICATIONS FOR ADMIN)
// ============================================================================

function getInternalContactText(data) {
  return [
    "Neue Kontaktanfrage über kleine-musikschule.de",
    "",
    `Name: ${data.name}`,
    `E-Mail: ${data.email}`,
    `Standort: ${data.location || "-"}`,
    `Koordinaten: ${data.coordinates || "-"}`,
    "",
    "Nachricht:",
    data.message,
  ].join("\n");
}

function getInternalCourseRegistrationHtml(data) {
  const safeKurs = escapeHtml(data.kurs);
  const safeKurszeit = escapeHtml(data.kurszeit);
  const safeKVorname = escapeHtml(data.kVorname);
  const safeKNachname = escapeHtml(data.kNachname);
  const safeAlter = escapeHtml(data.alter || "-");
  const safeVVorname = escapeHtml(data.vVorname);
  const safeVNachname = escapeHtml(data.vNachname);
  const safeAdresse = escapeHtml(data.adresse);
  const safeEmail = escapeHtml(data.email);
  const safeTelefon = escapeHtml(data.telefon);
  const safeTelHref = sanitizeTelHref(data.telefon);

  const headerHtml = internalHeader(
    "Neue Kursanmeldung",
    safeKurs,
    "#0ea5e9 0%, #0284c7 100%", // Blue gradient
    "#38bdf8", // Blue border
    "#e0f2fe", // Subtitle color
  );

  const kurszeitAlertHtml = data.kurszeit
    ? `
    <div style="background-color: #f0f9ff; border-left: 4px solid #0ea5e9; padding: 15px 20px; margin-bottom: 25px; border-radius: 0 8px 8px 0;">
      <p style="margin: 0; color: #0369a1; font-size: 15px;"><strong>Gewünschte Kurszeit:</strong> ${safeKurszeit}</p>
    </div>
  `
    : "";

  const childSection = internalTableSection("Kursteilnehmer/in", [
    { label: "Name", value: `${safeKVorname} ${safeKNachname}` },
    { label: "Alter", value: safeAlter },
  ]);

  const parentSection = internalTableSection("Gesetzliche/r Vertreter/in", [
    { label: "Name", value: `${safeVVorname} ${safeVNachname}` },
    { label: "Adresse", value: safeAdresse },
    {
      label: "E-Mail",
      value: `<a href="mailto:${safeEmail}" style="color: #0ea5e9; text-decoration: none; font-weight: 500;">${safeEmail}</a>`,
    },
    {
      label: "Telefon",
      value: `<a href="tel:${safeTelHref}" style="color: ${STYLE.colors.intVal}; text-decoration: none; font-weight: 500;">${safeTelefon}</a>`,
    },
  ]);

  const msgContent = data.nachricht
    ? escapeHtml(data.nachricht).replace(/\n/g, "<br>")
    : "Keine zusätzliche Nachricht hinterlassen.";
  const moreInfoSection = internalTableSection("Weitere Infos", [
    {
      label: "Medien-Erlaubnis",
      value: data.medien
        ? '<span style="color: #10b981;">✓ Ja erteilt</span>'
        : '<span style="color: #ef4444;">✗ Nein</span>',
    },
    {
      fullWidth: true,
      content: "Nachricht",
      padding: "12px 0 6px 0",
      style: `color: ${STYLE.colors.intLabel}; font-size: 14px;`,
    },
    {
      fullWidth: true,
      content: msgContent,
      padding: "15px",
      style: `background-color: ${STYLE.colors.intBgBody}; border-radius: 6px; color: ${STYLE.colors.intText}; line-height: 1.6; font-size: 15px; font-style: italic;`,
    },
  ]);

  const contentHtml = `
    ${kurszeitAlertHtml}
    ${childSection}
    ${parentSection}
    ${moreInfoSection}
  `;

  return internalEmailLayout(headerHtml, contentHtml);
}

function getInternalContactHtml(data) {
  const safeName = escapeHtml(data.name);
  const safeEmail = escapeHtml(data.email);
  const safeLocation = data.location ? escapeHtml(data.location) : "";
  const safeCoordinates = escapeHtml(data.coordinates || "-");

  const headerHtml = internalHeader(
    "Neue Kontaktanfrage",
    "kleine-musikschule.de",
    "#10b981 0%, #059669 100%", // Green gradient
    "#34d399", // Green border
    "#d1fae5", // Subtitle color
  );

  const senderSection = internalTableSection("Absender-Daten", [
    { label: "Name", value: safeName },
    {
      label: "E-Mail",
      value: `<a href="mailto:${safeEmail}" style="color: #10b981; text-decoration: none; font-weight: 500;">${safeEmail}</a>`,
    },
  ]);

  const locationSection = internalTableSection("Standort (Optional)", [
    {
      label: "Adresse / Ort",
      value: safeLocation || '<span style="color:#94a3b8; font-weight:normal;">Nicht angegeben</span>',
    },
    { label: "Koordinaten", value: `<span style="font-family: monospace;">${safeCoordinates}</span>` },
  ]);

  const msgContent = escapeHtml(data.message).replace(/\n/g, "<br>");
  const msgSection = internalTableSection("Nachricht", [
    {
      fullWidth: true,
      content: msgContent,
      padding: "20px",
      style: `background-color: ${STYLE.colors.intBgBody}; border-radius: 8px; color: ${STYLE.colors.intText}; line-height: 1.6; font-size: 15px; border-left: 4px solid #34d399; margin-top: 10px; display: block;`,
    },
  ]);

  const contentHtml = `
    ${senderSection}
    ${locationSection}
    ${msgSection}
  `;

  return internalEmailLayout(headerHtml, contentHtml);
}

module.exports = {
  getContactAutoReplyText,
  getContactAutoReplyHtml,
  getCourseRegistrationAutoReplyHtml,
  getLesPetitsAmisRegistrationAutoReplyHtml,
  getKitaDrachenhoehleRegistrationAutoReplyHtml,
  getPfinztalRegistrationAutoReplyHtml,
  getInternalCourseRegistrationHtml,
  getInternalContactText,
  getInternalContactHtml,
};
