import datetime

dates = [
    (2027, 1, 18),
    (2027, 1, 25),
    (2027, 2, 1),
    (2027, 2, 8),
    (2027, 2, 15),
    (2027, 2, 22),
    (2027, 3, 1),
    (2027, 3, 8),
    (2027, 3, 15),
    (2027, 3, 22),
]

ics_content = """BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Kleine Musikschule Karlsruhe//Musikkurs Pfinztal//DE
"""

for y, m, d in dates:
    dtstart = f"{y}{m:02d}{d:02d}T153000"
    dtend = f"{y}{m:02d}{d:02d}T160000"
    ics_content += f"""BEGIN:VEVENT
SUMMARY:Musikkurs für Kinder (Pfinztal)
DTSTART;TZID=Europe/Berlin:{dtstart}
DTEND;TZID=Europe/Berlin:{dtend}
LOCATION:Dieselstrasse 1, 76327 Pfinztal
DESCRIPTION:Kleine Musikschule Karlsruhe - Musikkurs für Kinder (Pfinztal)
END:VEVENT
"""

ics_content += "END:VCALENDAR\n"

with open("pfinztal-termine.ics", "w", encoding="utf-8") as f:
    f.write(ics_content)
