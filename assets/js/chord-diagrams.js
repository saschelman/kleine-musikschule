(function (global) {
  "use strict";

  var SVG_NS = "http://www.w3.org/2000/svg";
  var STRINGS = ["E", "A", "D", "G", "H", "e"];
  var DEFAULT_COLORS = ["#e07a5f", "#ff9f43", "#6bc5b6", "#8d82c4", "#1c345c"];

  function svgEl(tag, attrs, text) {
    var node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        node.setAttribute(k, String(attrs[k]));
      });
    }
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function createSvg(chord) {
    var x0 = 26;
    var y0 = 26;
    var dx = 17;
    var dy = 24;
    var fretCount = chord.fretCount || 4;
    var baseFret = chord.baseFret || 1;
    var color = chord.color || "#e07a5f";
    var roots = chord.roots || [];
    var gridWidth = dx * 5;
    var gridHeight = dy * fretCount;
    var viewHeight = y0 + gridHeight + 24;

    var svg = svgEl("svg", {
      viewBox: "0 0 132 " + viewHeight,
      class: "chord-diagram-svg",
      role: "img",
      "aria-label": (chord.title || chord.badge || "Akkord") + " Akkorddiagramm",
    });

    // Horizontal fret lines & nut
    for (var f = 0; f <= fretCount; f++) {
      var y = y0 + f * dy;
      if (f === 0 && baseFret === 1) {
        svg.appendChild(
          svgEl("rect", {
            x: x0 - 1,
            y: y - 2.5,
            width: gridWidth + 2,
            height: 4.5,
            rx: 2,
            fill: "#1c345c",
          }),
        );
      } else {
        svg.appendChild(
          svgEl("line", {
            x1: x0,
            y1: y,
            x2: x0 + gridWidth,
            y2: y,
            stroke: "rgba(28, 52, 92, 0.22)",
            "stroke-width": f === 0 ? 1.8 : 1.2,
          }),
        );
      }
    }

    // Vertical string lines & labels
    for (var s = 0; s < 6; s++) {
      var x = x0 + s * dx;
      var sw = (1.9 - s * 0.16).toFixed(2);
      svg.appendChild(
        svgEl("line", {
          x1: x,
          y1: y0,
          x2: x,
          y2: y0 + gridHeight,
          stroke: "rgba(28, 52, 92, 0.34)",
          "stroke-width": sw,
        }),
      );

      svg.appendChild(
        svgEl(
          "text",
          {
            x: x,
            y: y0 + gridHeight + 15,
            "text-anchor": "middle",
            "font-size": 9.5,
            "font-weight": 600,
            fill: "rgba(26, 26, 26, 0.55)",
          },
          STRINGS[s],
        ),
      );
    }

    // Fret number on left for higher positions
    if (baseFret > 1) {
      svg.appendChild(
        svgEl(
          "text",
          {
            x: x0 - 7,
            y: y0 + dy * 0.5 + 3.5,
            "text-anchor": "end",
            "font-size": 10.5,
            "font-weight": 700,
            fill: "#1c345c",
          },
          baseFret + ".",
        ),
      );
    }

    // Optional barre bar behind dots
    if (chord.barre) {
      var relBarre = chord.barre.fret - baseFret + 1;
      var by = y0 + (relBarre - 0.5) * dy;
      var bx1 = x0 + chord.barre.from * dx;
      var bx2 = x0 + chord.barre.to * dx;
      svg.appendChild(
        svgEl("rect", {
          x: bx1 - 6.5,
          y: by - 6.2,
          width: bx2 - bx1 + 13,
          height: 12.4,
          rx: 6.2,
          fill: "rgba(28, 52, 92, 0.16)",
          stroke: "rgba(28, 52, 92, 0.32)",
          "stroke-width": 1,
        }),
      );
    }

    // Muted, open, and fretted note markers
    (chord.frets || []).forEach(function (fret, idx) {
      var cx = x0 + idx * dx;
      var isRoot = roots.indexOf(idx) !== -1;

      if (fret === -1) {
        svg.appendChild(
          svgEl(
            "text",
            {
              x: cx,
              y: y0 - 9,
              "text-anchor": "middle",
              "font-size": 11,
              "font-weight": 700,
              fill: "rgba(26, 26, 26, 0.42)",
            },
            "×",
          ),
        );
      } else if (fret === 0) {
        svg.appendChild(
          svgEl("circle", {
            cx: cx,
            cy: y0 - 12.5,
            r: isRoot ? 4.8 : 4.2,
            fill: isRoot ? color : "none",
            stroke: isRoot ? color : "#1c345c",
            "stroke-width": 1.6,
          }),
        );
      } else {
        var rel = fret - baseFret + 1;
        var cy = y0 + (rel - 0.5) * dy;
        svg.appendChild(
          svgEl("circle", {
            cx: cx,
            cy: cy,
            r: isRoot ? 7.2 : 5.8,
            fill: isRoot ? color : "#1c345c",
            stroke: "#ffffff",
            "stroke-width": isRoot ? 1.4 : 1,
          }),
        );
        if (isRoot && chord.rootLabel) {
          svg.appendChild(
            svgEl(
              "text",
              {
                x: cx,
                y: cy + 3,
                "text-anchor": "middle",
                "font-size": chord.rootLabel.length > 1 ? 7.4 : 8.5,
                "font-weight": 700,
                fill: "#ffffff",
              },
              chord.rootLabel,
            ),
          );
        }
      }
    });

    return svg;
  }

  function createCard(chord, index, options) {
    var opts = options || {};
    var color = chord.color || DEFAULT_COLORS[index % DEFAULT_COLORS.length];
    var clickable = typeof opts.onSelect === "function";
    var card = document.createElement(clickable ? "button" : "div");
    card.className = "chord-diagram-tile";
    if (clickable) {
      card.type = "button";
      card.setAttribute("aria-label", (chord.title || chord.badge) + " auf dem Griffbrett anzeigen");
      card.addEventListener("click", function () {
        opts.onSelect(chord);
      });
    }

    var head = document.createElement("div");
    head.className = "chord-diagram-head";

    if (chord.badge) {
      var badge = document.createElement("span");
      badge.className = "chord-diagram-badge";
      badge.style.background = color;
      badge.textContent = chord.badge;
      head.appendChild(badge);
    }

    if (chord.title) {
      var title = document.createElement("span");
      title.className = "chord-diagram-title";
      title.textContent = chord.title;
      head.appendChild(title);
    }

    card.appendChild(head);

    if (chord.subtitle) {
      var sub = document.createElement("span");
      sub.className = "chord-diagram-sub";
      sub.textContent = chord.subtitle;
      card.appendChild(sub);
    }

    var svgChord = Object.assign({}, chord, { color: color });
    card.appendChild(createSvg(svgChord));
    return card;
  }

  function renderGrid(container, chords, options) {
    var el = typeof container === "string" ? document.getElementById(container) : container;
    if (!el) return;
    while (el.firstChild) el.removeChild(el.firstChild);
    chords.forEach(function (chord, idx) {
      el.appendChild(createCard(chord, idx, options));
    });
  }

  global.KMSChordDiagrams = {
    createSvg: createSvg,
    createCard: createCard,
    renderGrid: renderGrid,
  };
})(window);
