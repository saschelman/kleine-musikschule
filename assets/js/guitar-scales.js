const guitarScalesDB = {
  keys: ["C", "C#", "D", "Eb", "E", "F", "F#", "G", "Ab", "A", "Bb", "B"],
  scales: [
    {
      id: "minor-pentatonic",
      label: "Moll-Pentatonik",
      intervals: [0, 3, 5, 7, 10],
      formula: "1 – b3 – 4 – 5 – b7",
      character: "Kraftvoll, direkt, rockig & eingängig",
      genres: "Rock, Blues, Pop, Metal, Funk",
      description:
        "Die beliebteste Skala für Gitarren-Soli überhaupt. Sie besteht aus nur fünf Tönen ohne schwierige Halbtonschritte – dadurch klingt fast jede Tonfolge sofort rund und musikalisch. Ideal als erster Einstieg ins Improvisieren."
    },
    {
      id: "major-pentatonic",
      label: "Dur-Pentatonik",
      intervals: [0, 2, 4, 7, 9],
      formula: "1 – 2 – 3 – 5 – 6",
      character: "Fröhlich, offen, warm & melodisch",
      genres: "Pop, Country, Rock, Folk, Soul",
      description:
        "Das sonnige Gegenstück zur Moll-Pentatonik. Mit ihren fünf ausgewählten Tönen eignet sie sich perfekt für singbare Melodien, Country-Licks und positive Rock- oder Pop-Soli über Dur-Akkordfolgen."
    },
    {
      id: "blues",
      label: "Blues Skala",
      intervals: [0, 3, 5, 6, 7, 10],
      formula: "1 – b3 – 4 – b5 – 5 – b7",
      character: "Gefühlvoll, rau, soulig & ausdrucksstark",
      genres: "Blues, Blues-Rock, Jazz, Funk",
      description:
        "Die Moll-Pentatonik erweitert um einen einzigen magischen Ton: die „Blue Note“ (b5). Als Durchgangston oder leicht gezogen (Bending) verleiht sie jedem Solo sofort den typisch erdigen Blues-Charakter."
    },
    {
      id: "minor-natural",
      label: "Natürliches Moll",
      intervals: [0, 2, 3, 5, 7, 8, 10],
      formula: "1 – 2 – b3 – 4 – 5 – b6 – b7",
      character: "Melancholisch, emotional, ernst & episch",
      genres: "Rock, Pop, Metal, Filmmusik, Balladen",
      description:
        "Auch Äolisch genannt – die Standard-Moll-Tonleiter der westlichen Musik. Im Vergleich zur Moll-Pentatonik kommen die 2. und kleine 6. Stufe hinzu, was deutlich mehr Ausdruck und dramatische Spannung ermöglicht."
    },
    {
      id: "major-natural",
      label: "Dur-Tonleiter",
      intervals: [0, 2, 4, 5, 7, 9, 11],
      formula: "1 – 2 – 3 – 4 – 5 – 6 – 7",
      character: "Hell, fröhlich, klar & ausgewogen",
      genres: "Pop, Rock, Klassik, Folk, Jazz",
      description:
        "Das Fundament der gesamten Musiktheorie (auch Ionisch genannt). Alle anderen Skalen und Akkorde lassen sich von der Dur-Tonleiter ableiten – wer ihre Lagen auf dem Griffbrett kennt, versteht das ganze Griffbrett."
    },
    {
      id: "harmonic-minor",
      label: "Harmonisches Moll",
      intervals: [0, 2, 3, 5, 7, 8, 11],
      formula: "1 – 2 – b3 – 4 – 5 – b6 – 7",
      character: "Dramatisch, klassisch, geheimnisvoll & neoklassisch",
      genres: "Klassik, Neoklassik-Metal, Flamenco, Jazz",
      description:
        "Entsteht aus dem natürlichen Moll, indem die 7. Stufe um einen Halbton erhöht wird. Der große Sprung zwischen b6 und 7 erzeugt sofort einen unverwechselbar dramatischen, leicht orientalisch-klassischen Klang."
    },
    {
      id: "melodic-minor",
      label: "Melodisches Moll",
      intervals: [0, 2, 3, 5, 7, 9, 11],
      formula: "1 – 2 – b3 – 4 – 5 – 6 – 7",
      character: "Edel, modern, fließend & jazzig",
      genres: "Jazz, Fusion, Klassik, Modern Rock",
      description:
        "Kombiniert eine Moll-Terz (b3) mit der oberen Hälfte der Dur-Tonleiter (6 und 7). Dadurch entsteht ein sehr geschmeidiger, anspruchsvoller Klang, der vor allem im Jazz und in modernen Fusion-Soli beliebt ist."
    },
    {
      id: "dorian",
      label: "Dorisch",
      intervals: [0, 2, 3, 5, 7, 9, 10],
      formula: "1 – 2 – b3 – 4 – 5 – 6 – b7",
      character: "Cool, groovig, etwas heller als reines Moll",
      genres: "Funk, Santana-Rock, Jazz, Soul, Blues-Rock",
      description:
        "Eine Moll-Skala mit großer Sexte (6) statt kleiner Sexte (b6). Genau dieser eine Ton macht Dorisch weniger traurig und deutlich grooviger – perfekt für Funk-Jams und legendäre Santana- oder Pink-Floyd-Soli."
    },
    {
      id: "phrygian",
      label: "Phrygisch",
      intervals: [0, 1, 3, 5, 7, 8, 10],
      formula: "1 – b2 – b3 – 4 – 5 – b6 – b7",
      character: "Düster, spanisch, spannungsgeladen & kraftvoll",
      genres: "Metal, Flamenco, Film-Scores, Progressive Rock",
      description:
        "Das Markenzeichen von Phrygisch ist die kleine Sekunde (b2) direkt einen Bund über dem Grundton. Sie sorgt sofort für eine dunkle, intensive Stimmung und prägt sowohl harte Metal-Riffs als auch spanische Gitarrenmusik."
    },
    {
      id: "lydian",
      label: "Lydisch",
      intervals: [0, 2, 4, 6, 7, 9, 11],
      formula: "1 – 2 – 3 – #4 – 5 – 6 – 7",
      character: "Verträumt, schwebend, magisch & filmisch",
      genres: "Filmmusik, Instrumental-Rock (Satriani/Vai), Jazz, Dream-Pop",
      description:
        "Wie eine Dur-Tonleiter, aber mit erhöhter Quarte (#4). Dieser Ton nimmt die Erdung weg und erzeugt ein helles, schwebendes, fast märchenhaftes Gefühl – weltbekannt aus Kinomusik und virtuoser Instrumental-Gitarre."
    },
    {
      id: "mixolydian",
      label: "Mixolydisch",
      intervals: [0, 2, 4, 5, 7, 9, 10],
      formula: "1 – 2 – 3 – 4 – 5 – 6 – b7",
      character: "Locker, bluesig-fröhlich, treibend & rockig",
      genres: "Classic Rock, Blues, Funk, Country, Jam-Bands",
      description:
        "Eine Dur-Tonleiter mit kleiner Septime (b7). Sie passt wie angegossen über Dominant-Septakkorde (z. B. A7, D7, E7) und liefert diesen typischen, entspannt-rockigen Sound à la AC/DC, Grateful Dead oder Classic Rock."
    },
    {
      id: "locrian",
      label: "Lokrisch",
      intervals: [0, 1, 3, 5, 6, 8, 10],
      formula: "1 – b2 – b3 – 4 – b5 – b6 – b7",
      character: "Instabil, düster, experimentell & spannungsvoll",
      genres: "Jazz (über m7b5-Akkorde), Extreme Metal, Filmmusik",
      description:
        "Die wohl ungewöhnlichste der sieben Kirchentonleitern, weil ihr die reine Quinte fehlt (stattdessen b5). Sie klingt kaum aufgelöst und eignet sich vor allem für halbverminderte Akkorde (m7b5) oder bewusst düstere Passagen."
    },
    {
      id: "phrygian-dominant",
      label: "Phrygisch Dominant",
      intervals: [0, 1, 4, 5, 7, 8, 10],
      formula: "1 – b2 – 3 – 4 – 5 – b6 – b7",
      character: "Orientalisch, feurig, exotisch & hypnotisch",
      genres: "Flamenco, Orient-Rock, Klezmer, Metal, Jazz",
      description:
        "Die 5. Stufe von Harmonisch Moll (auch Spanisch-Phrygisch genannt). Die Mischung aus b2 und großer Terz (3) erzeugt unmittelbar feuriges Flamenco- und Nahost-Flair über Dur- oder Dominant-7-Akkorden."
    },
    {
      id: "hungarian-minor",
      label: "Ungarisches Moll",
      intervals: [0, 2, 3, 6, 7, 8, 11],
      formula: "1 – 2 – b3 – #4 – 5 – b6 – 7",
      character: "Exotisch, dramatisch, feurig & geheimnisvoll",
      genres: "Jazz Manouche, Filmmusik, Metal, Weltmusik",
      description:
        "Entsteht aus harmonischem Moll durch eine erhöhte Quarte (#4). Durch gleich zwei große Eineinhalbton-Schritte (b3→#4 und b6→7) entsteht ein sehr markanter, dramatischer Klang mit sofortigem Wiedererkennungswert für ausdrucksstarke Melodien."
    },
    {
      id: "whole-tone",
      label: "Ganzton-Skala",
      intervals: [0, 2, 4, 6, 8, 10],
      formula: "1 – 2 – 3 – #4 – #5 – b7",
      character: "Schwebend, traumartig, surreal & symmetrisch",
      genres: "Jazz, Impressionismus, Filmmusik, Fusion",
      description:
        "Eine symmetrische 6-Ton-Skala, bei der jeder Ton exakt einen Ganzton (2 Bünde) vom nächsten entfernt liegt. Da es kein klares Zentrum gibt, klingt sie schwerelos und geheimnisvoll – ideal über übermäßige Akkorde (aug)."
    },
    {
      id: "diminished",
      label: "Vermindert (HTGT)",
      intervals: [0, 1, 3, 4, 6, 7, 9, 10],
      formula: "1 – b2 – b3 – 3 – b5 – 5 – 6 – b7",
      character: "Spannungsvoll, virtuos, chromatisch & jazzig",
      genres: "Jazz, Fusion, Progressive Rock, Metal",
      description:
        "Die Halbton-Ganzton-Skala (HTGT) ist eine symmetrische 8-Ton-Skala, die sich alle drei Bünde exakt wiederholt. Sie erzeugt raffinierte Spannung über Dominant-7-Akkorden (besonders 7b9 / 7#9) und ermöglicht schnelle, fließende Läufe."
    }
  ]
};
