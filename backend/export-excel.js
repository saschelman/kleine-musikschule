const fs = require('fs');
const os = require('os');
const path = require('path');

// Zugangsdaten bevorzugt außerhalb des Projektordners laden (~/.kleine-musikschule.env)
const externalEnvPath = path.join(os.homedir(), '.kleine-musikschule.env');
const localEnvPath = path.join(__dirname, '.env');
const envPath = fs.existsSync(externalEnvPath) ? externalEnvPath : localEnvPath;
require('dotenv').config({ path: envPath });

const { PrismaClient } = require('@prisma/client');
const ExcelJS = require('exceljs');

const prisma = new PrismaClient();

async function exportToExcel() {
  console.log('Rufe Kursanmeldungen aus der Datenbank ab...');
  
  try {
    const [pfinztalRegs, lesPetitsAmisRegs, drachenhoehleRegs, archiveRegs] = await Promise.all([
      prisma.kursPfinztal.findMany({ orderBy: { createdAt: 'desc' } }),
      prisma.kursLesPetitsAmis.findMany({ orderBy: { createdAt: 'desc' } }),
      prisma.kursKitaDrachenhoehle.findMany({ orderBy: { createdAt: 'desc' } }),
      prisma.courseRegistration.findMany({ orderBy: { createdAt: 'desc' } }),
    ]);

    const totalCount =
      pfinztalRegs.length + lesPetitsAmisRegs.length + drachenhoehleRegs.length + archiveRegs.length;

    if (totalCount === 0) {
      console.log('Keine Kursanmeldungen gefunden.');
      return;
    }

    const workbook = new ExcelJS.Workbook();
    const groupedRegistrations = {};

    pfinztalRegs.forEach((reg) => {
      const parts = reg.kurszeit ? reg.kurszeit.trim().split(/\s+/) : [];
      const shortLabel = parts.length >= 2 ? `${parts[0]} ${parts[1]}` : parts[0] || '';
      const timeSuffix = shortLabel ? ` (${shortLabel})` : '';
      const groupKey = `Pfinztal${timeSuffix}`;
      if (!groupedRegistrations[groupKey]) groupedRegistrations[groupKey] = [];
      groupedRegistrations[groupKey].push({ ...reg, kurs: 'Musikkurs für Kinder (Pfinztal)' });
    });

    if (lesPetitsAmisRegs.length > 0) {
      groupedRegistrations['Les Petits Amis'] = lesPetitsAmisRegs.map((reg) => ({
        ...reg,
        kurs: 'Musikkurs für Kinder (Les Petits Amis)',
      }));
    }

    if (drachenhoehleRegs.length > 0) {
      groupedRegistrations['Kita Drachenhöhle'] = drachenhoehleRegs.map((reg) => ({
        ...reg,
        kurs: 'Musikkurs für Kinder (Kita Drachenhöhle)',
      }));
    }

    archiveRegs.forEach((reg) => {
      const groupKey =
        'Archiv - ' +
        reg.kurs +
        (reg.kurszeit ? ` (${reg.kurszeit.split(' ')[0]} ${reg.kurszeit.split(' ')[1]})` : '');
      if (!groupedRegistrations[groupKey]) groupedRegistrations[groupKey] = [];
      groupedRegistrations[groupKey].push(reg);
    });

    const columns = [
      { header: 'ID', key: 'id', width: 10 },
      { header: 'Datum', key: 'createdAt', width: 20 },
      { header: 'Kurs', key: 'kurs', width: 35 },
      { header: 'Kurszeit', key: 'kurszeit', width: 30 },
      { header: 'Kind Vorname', key: 'kVorname', width: 20 },
      { header: 'Kind Nachname', key: 'kNachname', width: 20 },
      { header: 'Alter', key: 'alter', width: 10 },
      { header: 'Eltern Vorname', key: 'vVorname', width: 20 },
      { header: 'Eltern Nachname', key: 'vNachname', width: 20 },
      { header: 'Bezahlt', key: 'bezahlt', width: 15 },
      { header: 'Adresse', key: 'adresse', width: 40 },
      { header: 'E-Mail', key: 'email', width: 30 },
      { header: 'Telefon', key: 'telefon', width: 20 },
      { header: 'Nachricht', key: 'nachricht', width: 40 },
      { header: 'Medien-Einwilligung', key: 'medien', width: 20 },
    ];

    let sheetCounter = 1;
    for (const [groupKey, groupRegs] of Object.entries(groupedRegistrations)) {
      // Excel Tabellenblatt-Namen dürfen maximal 31 Zeichen lang sein und keine bestimmten Sonderzeichen enthalten
      let baseName = groupKey.replace(/[\\/*?:\[\]]/g, '').substring(0, 28).trim();
      if (!baseName) baseName = `Kurs ${sheetCounter}`;
      
      let safeSheetName = baseName;
      let counter = 1;
      while (workbook.getWorksheet(safeSheetName)) {
        safeSheetName = `${baseName.substring(0, 26)} ${counter}`;
        counter++;
      }

      const worksheet = workbook.addWorksheet(safeSheetName);
      worksheet.columns = columns;

      // Header stylen
      worksheet.getRow(1).font = { bold: true };
      worksheet.getRow(1).fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FFD3D3D3' }
      };

      // Daten für diesen Kurs hinzufügen
      groupRegs.forEach((reg) => {
        worksheet.addRow({
          id: reg.id,
          createdAt: new Date(reg.createdAt).toLocaleString('de-DE'),
          kurs: reg.kurs,
          kurszeit: reg.kurszeit || '-',
          kVorname: reg.kVorname,
          kNachname: reg.kNachname,
          alter: reg.alter || '-',
          vVorname: reg.vVorname,
          vNachname: reg.vNachname,
          bezahlt: reg.bezahlt ? 'Ja' : 'Nein',
          adresse: reg.adresse,
          email: reg.email,
          telefon: reg.telefon,
          nachricht: reg.nachricht || '-',
          medien: reg.medien ? 'Ja' : 'Nein',
        });
      });
      
      sheetCounter++;
    }

    // Datei außerhalb des Git-Repositories in iCloud Drive speichern
    const defaultExportDir = path.join(
      os.homedir(),
      'Library',
      'Mobile Documents',
      'com~apple~CloudDocs',
      'Kleine Musikschule',
      'Kurse',
    );
    const exportDir = process.argv[2] || process.env.EXPORT_DIR || defaultExportDir;
    fs.mkdirSync(exportDir, { recursive: true });
    const dateStamp = new Date().toISOString().slice(0, 10);
    const filePath = path.join(exportDir, `kursanmeldungen-export-${dateStamp}.xlsx`);
    await workbook.xlsx.writeFile(filePath);
    
    console.log(`\nErfolgreich exportiert!`);
    console.log(`Es wurden ${totalCount} Anmeldungen in ${Object.keys(groupedRegistrations).length} Tabellenblätter (Kurse) aufgeteilt und außerhalb des Projekts gespeichert in:`);
    console.log(filePath);

  } catch (error) {
    console.error('Fehler beim Exportieren:', error);
  } finally {
    await prisma.$disconnect();
  }
}

exportToExcel();
