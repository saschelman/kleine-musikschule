/**
 * E-Mail Templates for Kleine Musikschule Karlsruhe
 *
 * Warm orange theme matching kleine-musikschule.de, with email-safe table layouts
 * for the logo lockup, payment details, and 2-column course schedule grids.
 */

const { escapeHtml, sanitizeTelHref } = require("../utils/validation");

// ============================================================================
// COMMON COMPONENTS & STYLES
// ============================================================================

const STYLE = {
  fontExternal: "'Source Sans Pro', 'Helvetica Neue', Helvetica, Arial, sans-serif",
  fontInternal: "'Source Sans Pro', 'Helvetica Neue', Helvetica, Arial, sans-serif",
  colors: {
    primary: "#1c345c",
    accent: "#ff9f43",
    accentDark: "#d95b43",
    accentCoral: "#e07a5f",
    text: "#2c2c2c",
    lightText: "#645d56",
    muted: "#8c837a",
    bgBody: "#fdfaf6",
    bgCard: "#ffffff",
    cardBorder: "#efe6da",
    highlight: "#ff9f43",
    highlightBg: "#fff9f2",
    highlightBorder: "#f6dcc0",
    // Internal styles
    intText: "#2c2c2c",
    intBgBody: "#fdfaf6",
    intBorder: "#efe6da",
    intLabel: "#786d63",
    intVal: "#1c345c",
    intDivider: "#f4ece2",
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
        <td valign="middle" align="left" style="padding: 4px 0 0 0; text-align: left; font-family: ${STYLE.fontExternal}; letter-spacing: -0.015em;">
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
    <body style="font-family: ${STYLE.fontExternal}; background-color: ${STYLE.colors.bgBody}; padding: 24px 16px; color: ${STYLE.colors.text}; margin: 0;">
      <div style="max-width: 600px; margin: 0 auto; background: ${STYLE.colors.bgCard}; padding: 36px 32px; border-radius: 16px; border: 1px solid ${STYLE.colors.cardBorder}; box-shadow: 0 6px 20px rgba(28, 52, 92, 0.06);">
        
        <div style="text-align: center; padding-bottom: 24px; margin-bottom: 26px; border-bottom: 1px solid ${STYLE.colors.cardBorder};">
          <div style="margin-bottom: 20px;">
            ${emailLogoLockup("center")}
          </div>
          <h1 style="color: ${STYLE.colors.primary}; margin: 0; font-size: 23px; line-height: 1.3; font-weight: 700;">${title}</h1>
        </div>
        
        ${contentHtml}
        
        <div style="margin-top: 28px; margin-bottom: 24px; text-align: center;">
          <p style="font-size: 15px; line-height: 1.55; margin: 0 0 16px 0; color: ${STYLE.colors.text};">
            Herzliche musikalische Grüße,<br>
            <strong style="color: ${STYLE.colors.primary};">Alexander Flöter</strong><br>
            <span style="color: ${STYLE.colors.lightText}; font-size: 14px;">Kleine Musikschule Karlsruhe</span>
          </p>
          <img src="https://www.kleine-musikschule.de/images/alex-portrait-square.jpg" alt="Alexander Flöter" width="96" height="96" style="width: 96px; height: 96px; border-radius: 50%; border: 3px solid ${STYLE.colors.accent}; display: inline-block;">
        </div>
        
        <hr style="border: none; border-top: 1px solid ${STYLE.colors.cardBorder}; margin: 32px 0 18px;">
        <p style="font-size: 12px; color: ${STYLE.colors.muted}; text-align: center; margin: 0; line-height: 1.5;">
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
  <div style="background-color: ${STYLE.colors.highlightBg}; border: 1px solid ${STYLE.colors.highlightBorder}; border-left: 4px solid ${STYLE.colors.highlight}; padding: 20px 22px; margin: 24px 0; border-radius: 10px;">
    ${title ? `<h3 style="margin: 0 0 12px 0; color: ${STYLE.colors.accentDark}; font-size: 14px; text-transform: uppercase; letter-spacing: 0.06em; font-weight: 700;">${title}</h3>` : ""}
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
          <div style="background-color: #fff3e4; border: 1px solid #f6cfa4; border-radius: 8px; padding: 8px 12px; font-size: 14px; line-height: 1.3; white-space: nowrap;">
            <span style="color: ${STYLE.colors.accentDark}; font-weight: 700; display: inline-block; min-width: 24px;">${num}.</span>
            <span style="color: ${STYLE.colors.primary}; font-weight: 600;">${dateText}</span>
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
          <div style="background-color: #ffebd2; border: 1px dashed #e5933c; border-radius: 8px; padding: 9px 12px; text-align: center; font-size: 14px; line-height: 1.35; color: ${STYLE.colors.primary};">
            <strong>${escapeHtml(backupDate)}</strong> <em style="color: ${STYLE.colors.lightText};">(Ersatztermin)</em>
          </div>
        </td>
      </tr>
    `
    : "";

  const scheduleHtml = scheduleLabel
    ? `<p style="margin: 0 0 12px 0; font-size: 14px; line-height: 1.5; color: ${STYLE.colors.text};"><strong>Uhrzeit:</strong> ${escapeHtml(scheduleLabel)}</p>`
    : "";

  const holidayHtml = holidayNote
    ? `<p style="margin: 12px 0 0 0; font-size: 13px; line-height: 1.5; color: ${STYLE.colors.lightText};"><em>${escapeHtml(holidayNote)}</em></p>`
    : "";

  const content = `
    ${scheduleHtml}
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="width: 100%; border-collapse: collapse; margin: 0 -4px;">
      ${rows.join("")}
      ${backupRow}
    </table>
    ${holidayHtml}
    <p style="margin: 12px 0 0 0; font-size: 13px; line-height: 1.5; color: ${STYLE.colors.lightText};">
      Die Termine hängen dieser E-Mail außerdem als Kalender-Datei (.ics) an – einfach öffnen und direkt im Kalender speichern.
    </p>
  `;

  return externalInfoBox(content, "Die Termine im Überblick");
}

/**
 * Base layout for internal notifications (sent to admin)
 */
const internalEmailLayout = (headerHtml, contentHtml) => `
  <html>
    <body style="font-family: ${STYLE.fontInternal}; background-color: ${STYLE.colors.intBgBody}; padding: 24px 16px; color: ${STYLE.colors.intText}; margin: 0;">
      <div style="max-width: 600px; margin: 0 auto; background: ${STYLE.colors.bgCard}; border-radius: 14px; border: 1px solid ${STYLE.colors.intBorder}; box-shadow: 0 6px 20px rgba(28, 52, 92, 0.06); overflow: hidden;">
        
        ${headerHtml}

        <div style="padding: 28px 30px;">
          ${contentHtml}
        </div>
        
        <div style="background-color: #fff9f2; padding: 18px 20px; text-align: center; border-top: 1px solid ${STYLE.colors.intBorder};">
          <p style="margin: 0; font-size: 12px; color: ${STYLE.colors.muted};">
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
  <div style="background: linear-gradient(135deg, ${gradientConfig}); padding: 28px 20px; text-align: center; border-bottom: 4px solid ${borderColor};">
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

      if (row.fullWidth) {
        const padding = row.padding || "18px";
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
        <td style="padding: 11px 0; width: 40%; color: ${STYLE.colors.intLabel}; font-size: 14px; ${borderTop}">${row.label}</td>
        <td style="padding: 11px 0; color: ${STYLE.colors.intVal}; font-weight: 600; font-size: 14px; ${borderTop}">${row.value}</td>
      </tr>
    `;
    })
    .join("");

  return `
    <table role="presentation" style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
      <tr>
        <td colspan="2" style="padding: 0 0 8px 0; border-bottom: 2px solid ${STYLE.colors.highlightBorder};">
          <h3 style="color: ${STYLE.colors.accentDark}; margin: 0; font-size: 13px; text-transform: uppercase; letter-spacing: 0.06em; font-weight: 700;">${title}</h3>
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
    <p style="font-size: 15px; line-height: 1.65; margin: 0 0 14px 0;">Hallo <strong>${safeName}</strong>,</p>
    <p style="font-size: 15px; line-height: 1.65; margin: 0 0 18px 0;">
      vielen Dank für deine Nachricht an die kleine Musikschule Karlsruhe.
    </p>
    ${externalInfoBox(`
      <p style="margin: 0; font-size: 15px; line-height: 1.55; color: ${STYLE.colors.text};">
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
      <p style="margin: 0 0 14px 0; font-size: 14px; line-height: 1.55; color: ${STYLE.colors.text};">
        Diese E-Mail dient zugleich als <strong>Zahlungsaufforderung</strong>. Bitte überweist die Kursgebühr von <strong>${safeAmount}</strong> (für 10 Kurseinheiten) auf folgendes Konto:
      </p>
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="width: 100%; border-collapse: collapse; background: #ffffff; border: 1px solid #f4dec4; border-radius: 8px;">
        <tr>
          <td style="padding: 9px 14px; font-size: 14px; color: ${STYLE.colors.lightText}; border-bottom: 1px solid #f6ebe0; width: 38%;">Empfänger</td>
          <td style="padding: 9px 14px; font-size: 14px; color: ${STYLE.colors.primary}; font-weight: 600; border-bottom: 1px solid #f6ebe0;">Alexander Flöter</td>
        </tr>
        <tr>
          <td style="padding: 9px 14px; font-size: 14px; color: ${STYLE.colors.lightText}; border-bottom: 1px solid #f6ebe0;">IBAN</td>
          <td style="padding: 9px 14px; font-size: 14px; color: ${STYLE.colors.primary}; font-weight: 600; border-bottom: 1px solid #f6ebe0; font-family: monospace;">DE28 1203 0000 1200 7970 64</td>
        </tr>
        <tr>
          <td style="padding: 9px 14px; font-size: 14px; color: ${STYLE.colors.lightText}; border-bottom: 1px solid #f6ebe0;">Betrag</td>
          <td style="padding: 9px 14px; font-size: 14px; color: ${STYLE.colors.accentDark}; font-weight: 700; border-bottom: 1px solid #f6ebe0;">${safeAmount}</td>
        </tr>
        <tr>
          <td style="padding: 9px 14px; font-size: 14px; color: ${STYLE.colors.lightText};">Verwendungszweck</td>
          <td style="padding: 9px 14px; font-size: 14px; color: ${STYLE.colors.primary}; font-weight: 600;">${verwendungszweck}</td>
        </tr>
      </table>
      <p style="margin: 12px 0 0 0; font-size: 13px; line-height: 1.5; color: ${STYLE.colors.lightText};">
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
    <p style="font-size: 15px; line-height: 1.65; margin: 0 0 12px 0;">Hallo <strong>${safeKVorname}</strong> und <strong>${safeVVorname}</strong>,</p>
    <p style="font-size: 15px; line-height: 1.65; margin: 0 0 18px 0;">
      ich habe eure Anmeldung für den <strong>Musikkurs für Kinder (Les Petits Amis)</strong> erhalten. Ich freue mich sehr über euer Interesse!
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
    <p style="font-size: 15px; line-height: 1.65; margin: 0 0 12px 0;">Hallo <strong>${safeKVorname}</strong> und <strong>${safeVVorname}</strong>,</p>
    <p style="font-size: 15px; line-height: 1.65; margin: 0 0 18px 0;">
      ich habe eure Anmeldung für den <strong>Musikkurs für Kinder (Kita Drachenhöhle)</strong> erhalten. Ich freue mich sehr über euer Interesse!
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
      <div style="background-color: #fff3e4; border: 1px solid #f6cfa4; border-radius: 8px; padding: 11px 16px; margin: 0 0 18px 0; font-size: 15px; color: ${STYLE.colors.primary};">
        <span style="color: ${STYLE.colors.lightText};">Ausgewählte Kurszeit:</span> <strong>${safeKurszeit}</strong>
      </div>
    `
    : "";

  const content = `
    <p style="font-size: 15px; line-height: 1.65; margin: 0 0 12px 0;">Hallo <strong>${safeKVorname}</strong> und <strong>${safeVVorname}</strong>,</p>
    <p style="font-size: 15px; line-height: 1.65; margin: 0 0 16px 0;">
      ich habe eure Anmeldung für den <strong>Musikkurs für Kinder (Pfinztal)</strong> erhalten. Ich freue mich sehr über euer Interesse!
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
    <p style="font-size: 15px; line-height: 1.65; margin: 0 0 12px 0;">Hallo <strong>${safeKVorname}</strong> und <strong>${safeVVorname}</strong>,</p>
    <p style="font-size: 15px; line-height: 1.65; margin: 0 0 18px 0;">
      vielen Dank für euer Interesse am <strong>${safeCourseName}</strong>. Leider scheinen aktuell alle Kurse voll zu sein.
    </p>
    ${externalInfoBox(
      `
      <p style="margin: 0; font-size: 15px; line-height: 1.6; color: ${STYLE.colors.text};">
        Ich habe euch auf die <strong>Warteliste</strong> gesetzt. Wenn sich etwas ergibt oder ein Platz frei wird, melde ich mich direkt bei euch.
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
    ? `<p style="font-size: 15px; line-height: 1.65; margin: 0 0 16px 0;">Dein gewünschtes Zeitfenster: <strong>${safeKurszeit}</strong></p>`
    : "";

  const content = `
    <p style="font-size: 15px; line-height: 1.65; margin: 0 0 12px 0;">Hallo <strong>${safeVorname}</strong>,</p>
    <p style="font-size: 15px; line-height: 1.65; margin: 0 0 16px 0;">
      ich habe deine Anmeldung für <strong>${safeCourseName}</strong> erhalten. Ich freue mich sehr über dein Interesse!
    </p>
    ${kurszeitHtml}
    ${externalInfoBox(
      `
      <p style="margin: 0 0 10px 0; font-size: 15px; line-height: 1.55;">Ich schaue mir direkt an, welche Plätze noch frei sind, und melde mich bald persönlich mit allen weiteren Details bei dir zurück.</p>
      <p style="margin: 0; font-size: 14px; line-height: 1.5; color: ${STYLE.colors.lightText};"><em>Hinweis: Da die Plätze begrenzt sind, kann ich den Platz oder das gewünschte Zeitfenster nicht immer fest garantieren. Sollte ein Kurs voll sein, schauen wir gerne gemeinsam nach einer passenden Alternative.</em></p>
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
    <div style="background-color: #fff9f2; border: 1px solid #f6dcc0; border-left: 4px solid #ff9f43; padding: 14px 18px; margin-bottom: 24px; border-radius: 8px;">
      <p style="margin: 0; color: ${STYLE.colors.primary}; font-size: 15px;"><strong>Gewünschte Kurszeit:</strong> ${safeKurszeit}</p>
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
      value: `<a href="mailto:${safeEmail}" style="color: ${STYLE.colors.accentDark}; text-decoration: none; font-weight: 600;">${safeEmail}</a>`,
    },
    {
      label: "Telefon",
      value: `<a href="tel:${safeTelHref}" style="color: ${STYLE.colors.intVal}; text-decoration: none; font-weight: 600;">${safeTelefon}</a>`,
    },
  ]);

  const msgContent = data.nachricht
    ? escapeHtml(data.nachricht).replace(/\n/g, "<br>")
    : "Keine zusätzliche Nachricht hinterlassen.";
  const moreInfoSection = internalTableSection("Weitere Infos", [
    {
      label: "Medien-Erlaubnis",
      value: data.medien
        ? '<span style="color: #15803d;">Ja, erteilt</span>'
        : '<span style="color: #b91c1c;">Nein</span>',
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
      value: `<a href="mailto:${safeEmail}" style="color: ${STYLE.colors.accentDark}; text-decoration: none; font-weight: 600;">${safeEmail}</a>`,
    },
  ]);

  const locationSection = internalTableSection("Standort (Optional)", [
    {
      label: "Adresse / Ort",
      value: safeLocation || `<span style="color:${STYLE.colors.muted}; font-weight:normal;">Nicht angegeben</span>`,
    },
    { label: "Koordinaten", value: `<span style="font-family: monospace;">${safeCoordinates}</span>` },
  ]);

  const msgContent = escapeHtml(data.message).replace(/\n/g, "<br>");
  const msgSection = internalTableSection("Nachricht", [
    {
      fullWidth: true,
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
