/**
 * E-Mail Templates for Kleine Musikschule Karlsruhe
 *
 * Warm orange theme matching kleine-musikschule.de, with email-safe table layouts
 * and full Light & Dark Mode support (Apple Mail, iOS Mail, Outlook, Gmail).
 */

const { escapeHtml, sanitizeTelHref } = require("../utils/validation");

// ============================================================================
// COMMON COMPONENTS & STYLES
// ============================================================================

const STYLE = {
  fontExternal: "'Source Sans Pro', 'Helvetica Neue', Helvetica, Arial, sans-serif",
  fontInternal: "'Source Sans Pro', 'Helvetica Neue', Helvetica, Arial, sans-serif",
  colors: {
    // High-contrast neutral darks invert cleanly in Gmail/Outlook Dark Mode
    primary: "#1a1a1a",
    brandNavy: "#1c345c",
    accent: "#ff9f43",
    accentDark: "#c84b31",
    accentCoral: "#e07a5f",
    text: "#222222",
    lightText: "#55504a",
    muted: "#6e675f",
    bgBody: "#fdfaf6",
    bgCard: "#ffffff",
    cardBorder: "#efe6da",
    highlight: "#ff9f43",
    highlightBg: "#fff9f2",
    highlightBorder: "#f6dcc0",
    // Internal styles
    intText: "#222222",
    intBgBody: "#fdfaf6",
    intBorder: "#efe6da",
    intLabel: "#55504a",
    intVal: "#1a1a1a",
    intDivider: "#f4ece2",
  },
};

/**
 * Shared <head> with color-scheme hints and Dark Mode CSS overrides
 * for Apple Mail, iOS Mail, Outlook, Thunderbird, and Webmail clients.
 */
const EMAIL_HEAD = `
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="color-scheme" content="light dark">
    <meta name="supported-color-schemes" content="light dark">
    <style>
      :root {
        color-scheme: light dark;
        supported-color-schemes: light dark;
      }

      @media (prefers-color-scheme: dark) {
        body,
        .em-body {
          background-color: #121316 !important;
          color: #f0f1f4 !important;
        }
        .em-card {
          background-color: #1c1e24 !important;
          border-color: #30343f !important;
          box-shadow: none !important;
        }
        .em-divider {
          border-color: #30343f !important;
        }
        .em-heading,
        .em-strong,
        .em-val,
        .em-date-text,
        .em-backup-text {
          color: #f5f6f8 !important;
        }
        .em-text {
          color: #e4e6eb !important;
        }
        .em-muted {
          color: #b8bec8 !important;
        }
        .em-accent-text,
        .em-link {
          color: #ffb067 !important;
        }
        .em-box {
          background-color: #25221e !important;
          border-color: #463a2c !important;
          border-left-color: #ff9f43 !important;
        }
        .em-table-card {
          background-color: #1c1e24 !important;
          border-color: #3a3d47 !important;
        }
        .em-table-row {
          border-bottom-color: #2e313b !important;
        }
        .em-date-pill {
          background-color: #2d261f !important;
          border-color: #554330 !important;
        }
        .em-backup-pill {
          background-color: #352a1f !important;
          border-color: #ff9f43 !important;
        }
        .em-footer-bar {
          background-color: #23252c !important;
          border-top-color: #30343f !important;
        }
        .em-logo-pill {
          background-color: #fdfaf6 !important;
          border-radius: 12px !important;
          padding: 10px 18px !important;
        }
        .em-logo-kleine {
          color: #d95b43 !important;
        }
        .em-logo-musikschule {
          color: #1c345c !important;
        }
      }

      /* Outlook.com / Outlook App Dark Mode */
      [data-ogsb] .em-body { background-color: #121316 !important; }
      [data-ogsb] .em-card { background-color: #1c1e24 !important; border-color: #30343f !important; }
      [data-ogsb] .em-box { background-color: #25221e !important; border-color: #463a2c !important; }
      [data-ogsb] .em-table-card { background-color: #1c1e24 !important; border-color: #3a3d47 !important; }
      [data-ogsb] .em-date-pill { background-color: #2d261f !important; border-color: #554330 !important; }
      [data-ogsb] .em-backup-pill { background-color: #352a1f !important; border-color: #ff9f43 !important; }
      [data-ogsb] .em-footer-bar { background-color: #23252c !important; }
      [data-ogsb] .em-logo-pill { background-color: #fdfaf6 !important; border-radius: 12px !important; padding: 10px 18px !important; }
      [data-ogsc] .em-heading,
      [data-ogsc] .em-strong,
      [data-ogsc] .em-val,
      [data-ogsc] .em-date-text,
      [data-ogsc] .em-backup-text { color: #f5f6f8 !important; }
      [data-ogsc] .em-text { color: #e4e6eb !important; }
      [data-ogsc] .em-muted { color: #b8bec8 !important; }
      [data-ogsc] .em-accent-text,
      [data-ogsc] .em-link { color: #ffb067 !important; }
      [data-ogsc] .em-logo-kleine { color: #d95b43 !important; }
      [data-ogsc] .em-logo-musikschule { color: #1c345c !important; }
    </style>
  </head>
`;

/**
 * Email-safe logo lockup matching the website header (Asset-1 graphic + stacked "kleine / musikschule")
 * Wrapped in a warm light pill so the dark-navy graphic & lettering stay crisp in Dark Mode too.
 */
const emailLogoLockup = (align = "center") => `
  <a href="https://www.kleine-musikschule.de/" style="text-decoration: none; display: inline-block;">
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" class="em-logo-pill" style="border-collapse: collapse; background-color: #fdfaf6; border-radius: 12px; ${align === "center" ? "margin: 0 auto;" : ""}">
      <tr>
        <td valign="middle" style="padding: 10px 12px 10px 16px;">
          <img src="https://www.kleine-musikschule.de/images/logo-email.png" alt="Logo der kleinen Musikschule Karlsruhe" width="102" height="60" style="display: block; width: 102px; height: 60px; border: 0;">
        </td>
        <td valign="middle" align="left" style="padding: 14px 18px 10px 0; text-align: left; font-family: ${STYLE.fontExternal}; letter-spacing: -0.015em;">
          <div class="em-logo-kleine" style="font-size: 23px; font-weight: 700; line-height: 0.95; color: #d95b43;">kleine</div>
          <div class="em-logo-musikschule" style="font-size: 18px; font-weight: 600; line-height: 1.05; color: #1c345c; margin-top: 1px;">musikschule</div>
        </td>
      </tr>
    </table>
  </a>
`;

/**
 * Base layout for external automated replies (sent to clients)
 */
const externalEmailLayout = (title, contentHtml) => `
  <!doctype html>
  <html lang="de">
    ${EMAIL_HEAD}
    <body class="em-body" style="font-family: ${STYLE.fontExternal}; background-color: ${STYLE.colors.bgBody}; padding: 24px 16px; color: ${STYLE.colors.text}; margin: 0;">
      <div class="em-card" style="max-width: 600px; margin: 0 auto; background-color: ${STYLE.colors.bgCard}; padding: 36px 32px; border-radius: 16px; border: 1px solid ${STYLE.colors.cardBorder}; box-shadow: 0 6px 20px rgba(28, 52, 92, 0.06);">
        
        <div class="em-divider" style="text-align: center; padding-bottom: 24px; margin-bottom: 26px; border-bottom: 1px solid ${STYLE.colors.cardBorder};">
          <div style="margin-bottom: 20px;">
            ${emailLogoLockup("center")}
          </div>
          <h1 class="em-heading" style="color: ${STYLE.colors.primary}; margin: 0; font-size: 23px; line-height: 1.3; font-weight: 700;">${title}</h1>
        </div>
        
        ${contentHtml}
        
        <div style="margin-top: 28px; margin-bottom: 24px; text-align: center;">
          <p class="em-text" style="font-size: 15px; line-height: 1.55; margin: 0 0 16px 0; color: ${STYLE.colors.text};">
            Herzliche musikalische Grüße,<br>
            <strong class="em-strong" style="color: ${STYLE.colors.primary};">Alexander Flöter</strong><br>
            <span class="em-muted" style="color: ${STYLE.colors.lightText}; font-size: 14px;">Kleine Musikschule Karlsruhe</span>
          </p>
          <img src="https://www.kleine-musikschule.de/images/alex-portrait-square.jpg" alt="Alexander Flöter" width="96" height="96" style="width: 96px; height: 96px; border-radius: 50%; border: 3px solid ${STYLE.colors.accent}; display: inline-block;">
        </div>
        
        <hr class="em-divider" style="border: none; border-top: 1px solid ${STYLE.colors.cardBorder}; margin: 32px 0 18px;">
        <p class="em-muted" style="font-size: 12px; color: ${STYLE.colors.muted}; text-align: center; margin: 0; line-height: 1.5;">
          Du kannst auf diese E-Mail direkt antworten, falls du noch Fragen hast.
        </p>

      </div>
    </body>
  </html>
`;

/**
 * Reusable warm orange info box component for external emails
 */
const externalInfoBox = (contentHtml, title = "") => `
  <div class="em-box" style="background-color: ${STYLE.colors.highlightBg}; border: 1px solid ${STYLE.colors.highlightBorder}; border-left: 4px solid ${STYLE.colors.highlight}; padding: 20px 22px; margin: 24px 0; border-radius: 10px;">
    ${title ? `<h3 class="em-accent-text" style="margin: 0 0 12px 0; color: ${STYLE.colors.accentDark}; font-size: 14px; text-transform: uppercase; letter-spacing: 0.06em; font-weight: 700;">${title}</h3>` : ""}
    ${contentHtml}
  </div>
`;

/**
 * Email-safe 2-column course dates grid matching .course-dates-list on the registration pages
 */
function courseDatesBox({ scheduleLabel = "", dates = [], backupDate = "", holidayNote = "" }) {
  const half = Math.ceil(dates.length / 2);
  const rows = [];

  for (let i = 0; i < half; i++) {
    const leftNum = i + 1;
    const leftDate = dates[i] ? escapeHtml(dates[i]) : "";
    const rightIdx = i + half;
    const rightNum = rightIdx + 1;
    const rightDate = dates[rightIdx] ? escapeHtml(dates[rightIdx]) : "";

    const renderCell = (num, dateText) => {
      if (!dateText) {
        return `<td width="50%" style="padding: 4px;"></td>`;
      }
      return `
        <td width="50%" style="padding: 4px;">
          <div class="em-date-pill" style="background-color: #fff3e4; border: 1px solid #f6cfa4; border-radius: 8px; padding: 8px 12px; font-size: 14px; line-height: 1.3; white-space: nowrap;">
            <span class="em-accent-text" style="color: ${STYLE.colors.accentDark}; font-weight: 700; display: inline-block; min-width: 24px;">${num}.</span>
            <span class="em-date-text" style="color: ${STYLE.colors.primary}; font-weight: 600;">${dateText}</span>
          </div>
        </td>
      `;
    };

    rows.push(`<tr>${renderCell(leftNum, leftDate)}${renderCell(rightNum, rightDate)}</tr>`);
  }

  const backupRow = backupDate
    ? `
      <tr>
        <td colspan="2" style="padding: 6px 4px 2px 4px;">
          <div class="em-backup-pill" style="background-color: #ffebd2; border: 1px dashed #e5933c; border-radius: 8px; padding: 9px 12px; text-align: center; font-size: 14px; line-height: 1.35; color: ${STYLE.colors.primary};">
            <strong class="em-backup-text" style="color: ${STYLE.colors.primary};">${escapeHtml(backupDate)}</strong> <em class="em-muted" style="color: ${STYLE.colors.lightText};">(Ersatztermin)</em>
          </div>
        </td>
      </tr>
    `
    : "";

  const scheduleHtml = scheduleLabel
    ? `<p class="em-text" style="margin: 0 0 12px 0; font-size: 14px; line-height: 1.5; color: ${STYLE.colors.text};"><strong class="em-strong" style="color: ${STYLE.colors.primary};">Uhrzeit:</strong> ${escapeHtml(scheduleLabel)}</p>`
    : "";

  const holidayHtml = holidayNote
    ? `<p class="em-muted" style="margin: 12px 0 0 0; font-size: 13px; line-height: 1.5; color: ${STYLE.colors.lightText};"><em>${escapeHtml(holidayNote)}</em></p>`
    : "";

  const content = `
    ${scheduleHtml}
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="width: 100%; border-collapse: collapse; margin: 0 -4px;">
      ${rows.join("")}
      ${backupRow}
    </table>
    ${holidayHtml}
    <p class="em-muted" style="margin: 12px 0 0 0; font-size: 13px; line-height: 1.5; color: ${STYLE.colors.lightText};">
      Die Termine hängen dieser E-Mail außerdem als Kalender-Datei (.ics) an – einfach öffnen und direkt im Kalender speichern.
    </p>
  `;

  return externalInfoBox(content, "Die Termine im Überblick");
}

/**
 * Base layout for internal notifications (sent to admin)
 */
const internalEmailLayout = (headerHtml, contentHtml) => `
  <!doctype html>
  <html lang="de">
    ${EMAIL_HEAD}
    <body class="em-body" style="font-family: ${STYLE.fontInternal}; background-color: ${STYLE.colors.intBgBody}; padding: 24px 16px; color: ${STYLE.colors.intText}; margin: 0;">
      <div class="em-card" style="max-width: 600px; margin: 0 auto; background-color: ${STYLE.colors.bgCard}; border-radius: 14px; border: 1px solid ${STYLE.colors.intBorder}; box-shadow: 0 6px 20px rgba(28, 52, 92, 0.06); overflow: hidden;">
        
        ${headerHtml}

        <div style="padding: 28px 30px;">
          ${contentHtml}
        </div>
        
        <div class="em-footer-bar" style="background-color: #fff9f2; padding: 18px 20px; text-align: center; border-top: 1px solid ${STYLE.colors.intBorder};">
          <p class="em-muted" style="margin: 0; font-size: 12px; color: ${STYLE.colors.muted};">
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
  <div style="background: linear-gradient(135deg, ${gradientConfig}); background-color: #e07a5f; padding: 28px 20px; text-align: center; border-bottom: 4px solid ${borderColor};">
    <h1 style="color: #ffffff; margin: 0; font-size: 23px; font-weight: 700; letter-spacing: -0.02em;">${title}</h1>
    <p style="color: ${subtitleColor}; margin: 8px 0 0 0; font-size: 15px; font-weight: 500;">${subtitle}</p>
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
      const rowClass = isFirst ? "" : "em-divider";

      if (row.fullWidth) {
        const padding = row.padding || "18px";
        return `
        <tr>
          <td colspan="2" class="${rowClass} ${row.extraClass || ""}" style="padding: ${padding}; ${borderTop} ${row.style || ""}">
            ${row.content}
          </td>
        </tr>
      `;
      }

      return `
      <tr>
        <td class="${rowClass} em-muted" style="padding: 11px 0; width: 40%; color: ${STYLE.colors.intLabel}; font-size: 14px; ${borderTop}">${row.label}</td>
        <td class="${rowClass} em-val" style="padding: 11px 0; color: ${STYLE.colors.intVal}; font-weight: 600; font-size: 14px; ${borderTop}">${row.value}</td>
      </tr>
    `;
    })
    .join("");

  return `
    <table role="presentation" style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
      <tr>
        <td colspan="2" class="em-divider" style="padding: 0 0 8px 0; border-bottom: 2px solid ${STYLE.colors.highlightBorder};">
          <h3 class="em-accent-text" style="color: ${STYLE.colors.accentDark}; margin: 0; font-size: 13px; text-transform: uppercase; letter-spacing: 0.06em; font-weight: 700;">${title}</h3>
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
    "Ich melde mich so schnell wie möglich bei dir zurück.",
    "",
    "Musikalische Grüße",
    "Alexander Flöter",
    "Kleine Musikschule Karlsruhe",
  ].join("\n");
}

function getContactAutoReplyHtml(name) {
  const safeName = escapeHtml(name);
  const content = `
    <p class="em-text" style="font-size: 15px; line-height: 1.65; margin: 0 0 14px 0; color: ${STYLE.colors.text};">Hallo <strong class="em-strong" style="color: ${STYLE.colors.primary};">${safeName}</strong>,</p>
    <p class="em-text" style="font-size: 15px; line-height: 1.65; margin: 0 0 18px 0; color: ${STYLE.colors.text};">
      vielen Dank für deine Nachricht an die kleine Musikschule Karlsruhe.
    </p>
    ${externalInfoBox(`
      <p class="em-text" style="margin: 0; font-size: 15px; line-height: 1.55; color: ${STYLE.colors.text};">
        Ich schaue mir dein Anliegen in Ruhe an und melde mich in Kürze persönlich bei dir zurück.
      </p>
    `)}
  `;

  return externalEmailLayout("Ich habe deine Nachricht erhalten", content);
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
      <p class="em-text" style="margin: 0 0 14px 0; font-size: 14px; line-height: 1.55; color: ${STYLE.colors.text};">
        Diese E-Mail dient zugleich als <strong class="em-strong" style="color: ${STYLE.colors.primary};">Zahlungsaufforderung</strong>. Bitte überweist die Kursgebühr von <strong class="em-strong" style="color: ${STYLE.colors.primary};">${safeAmount}</strong> (für 10 Kurseinheiten) auf folgendes Konto:
      </p>
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" class="em-table-card" style="width: 100%; border-collapse: collapse; background-color: #ffffff; border: 1px solid #f4dec4; border-radius: 8px;">
        <tr>
          <td class="em-table-row em-muted" style="padding: 9px 14px; font-size: 14px; color: ${STYLE.colors.lightText}; border-bottom: 1px solid #f6ebe0; width: 38%;">Empfänger</td>
          <td class="em-table-row em-val" style="padding: 9px 14px; font-size: 14px; color: ${STYLE.colors.primary}; font-weight: 600; border-bottom: 1px solid #f6ebe0;">Alexander Flöter</td>
        </tr>
        <tr>
          <td class="em-table-row em-muted" style="padding: 9px 14px; font-size: 14px; color: ${STYLE.colors.lightText}; border-bottom: 1px solid #f6ebe0;">IBAN</td>
          <td class="em-table-row em-val" style="padding: 9px 14px; font-size: 14px; color: ${STYLE.colors.primary}; font-weight: 600; border-bottom: 1px solid #f6ebe0; font-family: monospace;">DE28 1203 0000 1200 7970 64</td>
        </tr>
        <tr>
          <td class="em-table-row em-muted" style="padding: 9px 14px; font-size: 14px; color: ${STYLE.colors.lightText}; border-bottom: 1px solid #f6ebe0;">Betrag</td>
          <td class="em-table-row em-accent-text" style="padding: 9px 14px; font-size: 14px; color: ${STYLE.colors.accentDark}; font-weight: 700; border-bottom: 1px solid #f6ebe0;">${safeAmount}</td>
        </tr>
        <tr>
          <td class="em-muted" style="padding: 9px 14px; font-size: 14px; color: ${STYLE.colors.lightText};">Verwendungszweck</td>
          <td class="em-val" style="padding: 9px 14px; font-size: 14px; color: ${STYLE.colors.primary}; font-weight: 600;">${verwendungszweck}</td>
        </tr>
      </table>
      <p class="em-muted" style="margin: 12px 0 0 0; font-size: 13px; line-height: 1.5; color: ${STYLE.colors.lightText};">
        <em>Hinweis: Inhaber des Karlsruher Passes erhalten 30 % Rabatt auf die Kursgebühr.</em>
      </p>
    `,
    "Zahlungsaufforderung & Kontodaten",
  );
}

const MONDAY_COURSE_DATES_2027 = [
  "18.01.2027",
  "25.01.2027",
  "01.02.2027",
  "08.02.2027",
  "15.02.2027",
  "22.02.2027",
  "15.03.2027",
  "22.03.2027",
  "05.04.2027",
  "12.04.2027",
];

const WEDNESDAY_COURSE_DATES_2027 = [
  "20.01.2027",
  "27.01.2027",
  "03.02.2027",
  "10.02.2027",
  "17.02.2027",
  "24.02.2027",
  "10.03.2027",
  "24.03.2027",
  "07.04.2027",
  "14.04.2027",
];

function getLesPetitsAmisRegistrationAutoReplyHtml(kVorname, vVorname, courseName, kNachname = "") {
  const safeKVorname = escapeHtml(kVorname);
  const safeVVorname = escapeHtml(vVorname);
  const content = `
    <p class="em-text" style="font-size: 15px; line-height: 1.65; margin: 0 0 12px 0; color: ${STYLE.colors.text};">Hallo <strong class="em-strong" style="color: ${STYLE.colors.primary};">${safeKVorname}</strong> und <strong class="em-strong" style="color: ${STYLE.colors.primary};">${safeVVorname}</strong>,</p>
    <p class="em-text" style="font-size: 15px; line-height: 1.65; margin: 0 0 18px 0; color: ${STYLE.colors.text};">
      ich habe eure Anmeldung für den <strong class="em-strong" style="color: ${STYLE.colors.primary};">Musikkurs für Kinder (Les Petits Amis)</strong> erhalten. Ich freue mich sehr über euer Interesse!
    </p>
    ${coursePaymentBox("99 €", kVorname, kNachname)}
    ${courseDatesBox({
      scheduleLabel: "montags um 09:30 Uhr",
      dates: MONDAY_COURSE_DATES_2027,
      backupDate: "19.04.2027",
      holidayNote:
        "Hinweis: Am 01.03., 08.03. sowie am 29.03.2027 (Ostermontag / Osterferien BW) findet kein Kurs statt. Der 19.04.2027 ist als Ersatztermin eingeplant, falls ein regulärer Termin ausfallen sollte.",
    })}
  `;

  return externalEmailLayout("Anmeldebestätigung & Zahlungsaufforderung", content);
}

function getKitaDrachenhoehleRegistrationAutoReplyHtml(kVorname, vVorname, courseName, kNachname = "") {
  const safeKVorname = escapeHtml(kVorname);
  const safeVVorname = escapeHtml(vVorname);
  const content = `
    <p class="em-text" style="font-size: 15px; line-height: 1.65; margin: 0 0 12px 0; color: ${STYLE.colors.text};">Hallo <strong class="em-strong" style="color: ${STYLE.colors.primary};">${safeKVorname}</strong> und <strong class="em-strong" style="color: ${STYLE.colors.primary};">${safeVVorname}</strong>,</p>
    <p class="em-text" style="font-size: 15px; line-height: 1.65; margin: 0 0 18px 0; color: ${STYLE.colors.text};">
      ich habe eure Anmeldung für den <strong class="em-strong" style="color: ${STYLE.colors.primary};">Musikkurs für Kinder (Kita Drachenhöhle)</strong> erhalten. Ich freue mich sehr über euer Interesse!
    </p>
    ${coursePaymentBox("99 €", kVorname, kNachname)}
    ${courseDatesBox({
      scheduleLabel: "mittwochs um 09:30 Uhr",
      dates: WEDNESDAY_COURSE_DATES_2027,
      backupDate: "21.04.2027",
      holidayNote:
        "Hinweis: Am 03.03., 17.03. sowie am 31.03.2027 (Osterferien BW) findet kein Kurs statt. Der 21.04.2027 ist als Ersatztermin eingeplant, falls ein regulärer Termin ausfallen sollte.",
    })}
  `;

  return externalEmailLayout("Anmeldebestätigung & Zahlungsaufforderung", content);
}

function getPfinztalRegistrationAutoReplyHtml(kVorname, vVorname, courseName, kurszeit, kNachname = "") {
  const safeKVorname = escapeHtml(kVorname);
  const safeVVorname = escapeHtml(vVorname);
  const safeKurszeit = escapeHtml(kurszeit);
  const kurszeitBadgeHtml = kurszeit
    ? `
      <div class="em-date-pill" style="background-color: #fff3e4; border: 1px solid #f6cfa4; border-radius: 8px; padding: 11px 16px; margin: 0 0 18px 0; font-size: 15px; color: ${STYLE.colors.primary};">
        <span class="em-muted" style="color: ${STYLE.colors.lightText};">Ausgewählte Kurszeit:</span> <strong class="em-strong" style="color: ${STYLE.colors.primary};">${safeKurszeit}</strong>
      </div>
    `
    : "";

  const content = `
    <p class="em-text" style="font-size: 15px; line-height: 1.65; margin: 0 0 12px 0; color: ${STYLE.colors.text};">Hallo <strong class="em-strong" style="color: ${STYLE.colors.primary};">${safeKVorname}</strong> und <strong class="em-strong" style="color: ${STYLE.colors.primary};">${safeVVorname}</strong>,</p>
    <p class="em-text" style="font-size: 15px; line-height: 1.65; margin: 0 0 16px 0; color: ${STYLE.colors.text};">
      ich habe eure Anmeldung für den <strong class="em-strong" style="color: ${STYLE.colors.primary};">Musikkurs für Kinder (Pfinztal)</strong> erhalten. Ich freue mich sehr über euer Interesse!
    </p>
    ${kurszeitBadgeHtml}
    ${coursePaymentBox("119 €", kVorname, kNachname)}
    ${courseDatesBox({
      scheduleLabel: kurszeit ? `montags · ${kurszeit}` : "montags",
      dates: MONDAY_COURSE_DATES_2027,
      backupDate: "19.04.2027",
      holidayNote:
        "Hinweis: Am 01.03., 08.03. sowie am 29.03.2027 (Ostermontag / Osterferien BW) findet kein Kurs statt. Der 19.04.2027 ist als Ersatztermin eingeplant, falls ein regulärer Termin ausfallen sollte.",
    })}
  `;

  return externalEmailLayout("Anmeldebestätigung & Zahlungsaufforderung", content);
}

function getPfinztalWaitlistAutoReplyHtml(kVorname, vVorname, courseName) {
  const safeKVorname = escapeHtml(kVorname);
  const safeVVorname = escapeHtml(vVorname);
  const safeCourseName = escapeHtml(courseName || "Musikkurs für Kinder (Pfinztal)");

  const content = `
    <p class="em-text" style="font-size: 15px; line-height: 1.65; margin: 0 0 12px 0; color: ${STYLE.colors.text};">Hallo <strong class="em-strong" style="color: ${STYLE.colors.primary};">${safeKVorname}</strong> und <strong class="em-strong" style="color: ${STYLE.colors.primary};">${safeVVorname}</strong>,</p>
    <p class="em-text" style="font-size: 15px; line-height: 1.65; margin: 0 0 18px 0; color: ${STYLE.colors.text};">
      vielen Dank für euer Interesse am <strong class="em-strong" style="color: ${STYLE.colors.primary};">${safeCourseName}</strong>. Leider scheinen aktuell alle Kurse voll zu sein.
    </p>
    ${externalInfoBox(
      `
      <p class="em-text" style="margin: 0; font-size: 15px; line-height: 1.6; color: ${STYLE.colors.text};">
        Ich habe euch auf die <strong class="em-strong" style="color: ${STYLE.colors.primary};">Warteliste</strong> gesetzt. Wenn sich etwas ergibt oder ein Platz frei wird, melde ich mich direkt bei euch.
      </p>
    `,
      "Eintrag auf der Warteliste",
    )}
  `;

  return externalEmailLayout("Warteliste – Musikkurs Pfinztal", content);
}

function getCourseRegistrationAutoReplyHtml(vorname, courseName, kurszeit) {
  const safeVorname = escapeHtml(vorname);
  const safeCourseName = escapeHtml(courseName);
  const safeKurszeit = escapeHtml(kurszeit);
  const kurszeitHtml = kurszeit
    ? `<p class="em-text" style="font-size: 15px; line-height: 1.65; margin: 0 0 16px 0; color: ${STYLE.colors.text};">Dein gewünschtes Zeitfenster: <strong class="em-strong" style="color: ${STYLE.colors.primary};">${safeKurszeit}</strong></p>`
    : "";

  const content = `
    <p class="em-text" style="font-size: 15px; line-height: 1.65; margin: 0 0 12px 0; color: ${STYLE.colors.text};">Hallo <strong class="em-strong" style="color: ${STYLE.colors.primary};">${safeVorname}</strong>,</p>
    <p class="em-text" style="font-size: 15px; line-height: 1.65; margin: 0 0 16px 0; color: ${STYLE.colors.text};">
      ich habe deine Anmeldung für <strong class="em-strong" style="color: ${STYLE.colors.primary};">${safeCourseName}</strong> erhalten. Ich freue mich sehr über dein Interesse!
    </p>
    ${kurszeitHtml}
    ${externalInfoBox(
      `
      <p class="em-text" style="margin: 0 0 10px 0; font-size: 15px; line-height: 1.55; color: ${STYLE.colors.text};">Ich schaue mir direkt an, welche Plätze noch frei sind, und melde mich bald persönlich mit allen weiteren Details bei dir zurück.</p>
      <p class="em-muted" style="margin: 0; font-size: 14px; line-height: 1.5; color: ${STYLE.colors.lightText};"><em>Hinweis: Da die Plätze begrenzt sind, kann ich den Platz oder das gewünschte Zeitfenster nicht immer fest garantieren. Sollte ein Kurs voll sein, schauen wir gerne gemeinsam nach einer passenden Alternative.</em></p>
    `,
      "Wie geht es jetzt weiter?",
    )}
  `;

  return externalEmailLayout("Vielen Dank für die Anmeldung", content);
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
    "#ff9f43 0%, #e07a5f 100%",
    "#d95b43",
    "#fff6ec",
  );

  const kurszeitAlertHtml = data.kurszeit
    ? `
    <div class="em-box" style="background-color: #fff9f2; border: 1px solid #f6dcc0; border-left: 4px solid #ff9f43; padding: 14px 18px; margin-bottom: 24px; border-radius: 8px;">
      <p class="em-text" style="margin: 0; color: ${STYLE.colors.primary}; font-size: 15px;"><strong class="em-strong" style="color: ${STYLE.colors.primary};">Gewünschte Kurszeit:</strong> ${safeKurszeit}</p>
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
      value: `<a href="mailto:${safeEmail}" class="em-link" style="color: ${STYLE.colors.accentDark}; text-decoration: none; font-weight: 600;">${safeEmail}</a>`,
    },
    {
      label: "Telefon",
      value: `<a href="tel:${safeTelHref}" class="em-val" style="color: ${STYLE.colors.intVal}; text-decoration: none; font-weight: 600;">${safeTelefon}</a>`,
    },
  ]);

  const msgContent = data.nachricht
    ? escapeHtml(data.nachricht).replace(/\n/g, "<br>")
    : "Keine zusätzliche Nachricht hinterlassen.";
  const moreInfoSection = internalTableSection("Weitere Infos", [
    {
      label: "Medien-Erlaubnis",
      value: data.medien
        ? '<span style="color: #16a34a;">Ja, erteilt</span>'
        : '<span style="color: #ef4444;">Nein</span>',
    },
    {
      fullWidth: true,
      extraClass: "em-muted",
      content: "Nachricht",
      padding: "12px 0 6px 0",
      style: `color: ${STYLE.colors.intLabel}; font-size: 14px;`,
    },
    {
      fullWidth: true,
      extraClass: "em-box em-text",
      content: msgContent,
      padding: "14px 16px",
      style: `background-color: #fff9f2; border: 1px solid #f6dcc0; border-radius: 8px; color: ${STYLE.colors.intText}; line-height: 1.6; font-size: 14px;`,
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
    "#ff9f43 0%, #e07a5f 100%",
    "#d95b43",
    "#fff6ec",
  );

  const senderSection = internalTableSection("Absender-Daten", [
    { label: "Name", value: safeName },
    {
      label: "E-Mail",
      value: `<a href="mailto:${safeEmail}" class="em-link" style="color: ${STYLE.colors.accentDark}; text-decoration: none; font-weight: 600;">${safeEmail}</a>`,
    },
  ]);

  const locationSection = internalTableSection("Standort (Optional)", [
    {
      label: "Adresse / Ort",
      value: safeLocation || `<span class="em-muted" style="color:${STYLE.colors.muted}; font-weight:normal;">Nicht angegeben</span>`,
    },
    { label: "Koordinaten", value: `<span style="font-family: monospace;">${safeCoordinates}</span>` },
  ]);

  const msgContent = escapeHtml(data.message).replace(/\n/g, "<br>");
  const msgSection = internalTableSection("Nachricht", [
    {
      fullWidth: true,
      extraClass: "em-box em-text",
      content: msgContent,
      padding: "16px 18px",
      style: `background-color: #fff9f2; border: 1px solid #f6dcc0; border-left: 4px solid #ff9f43; border-radius: 8px; color: ${STYLE.colors.intText}; line-height: 1.6; font-size: 15px; display: block;`,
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
  getPfinztalWaitlistAutoReplyHtml,
  getInternalCourseRegistrationHtml,
  getInternalContactText,
  getInternalContactHtml,
};
