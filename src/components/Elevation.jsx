import { useId } from 'react';

// Parametric front elevations, drawn as line work like an architect's sheet.
// Every drawing picks out the lintel over its front door in Signal: the brand,
// hidden in plain sight. Lines "draw themselves" when the parent gets `.is-in`
// (see .elev in theme.css); with reduced motion they are simply there.

const W = 1000;
const GROUND = 400;

const rect = (x, y, w, h) => `M${x} ${y}h${w}v${h}h${-w}Z`;
const line = (x1, y1, x2, y2) => `M${x1} ${y1}L${x2} ${y2}`;

// A window with glazing bars: cols × rows panes.
function win(x, y, w, h, cols = 1, rows = 1) {
  let d = rect(x, y, w, h);
  for (let c = 1; c < cols; c += 1) d += line(x + (w * c) / cols, y, x + (w * c) / cols, y + h);
  for (let r = 1; r < rows; r += 1) d += line(x, y + (h * r) / rows, x + w, y + (h * r) / rows);
  return d;
}

// Front door with its lintel (returned separately so it can be Signal).
function door(x, w = 46, h = 110) {
  return { frame: rect(x, GROUND - h, w, h) + line(x + w - 10, GROUND - h / 2, x + w - 6, GROUND - h / 2), lintel: rect(x - 10, GROUND - h - 12, w + 20, 12) };
}

function build(type) {
  const p = []; // { d, k } where k: 'wall' | 'thin' | 'dash' | 'hatch' | 'fill'
  let lintel = '';
  let unit = ''; // Highlighted area (e.g. the apartment for sale), drawn as Signal hatch
  let span = [120, 880];
  let top = 100;
  const add = (d, k = 'thin') => p.push({ d, k });

  if (type === 'mill') {
    span = [110, 860]; top = 60;
    add(rect(110, 110, 750, 290), 'wall');
    for (let i = 0; i < 6; i += 1) add(`M${110 + i * 125} 110L${110 + i * 125 + 90} 60L${110 + (i + 1) * 125} 110`, 'wall');
    add(rect(890, 20, 36, 380), 'wall');
    add(line(880, 40, 936, 40));
    for (let f = 0; f < 4; f += 1) {
      for (let c = 0; c < 9; c += 1) {
        const x = 140 + c * 80; const y = 130 + f * 66;
        if (f === 3 && (c === 4)) continue; // entrance bay
        add(win(x, y, 44, 46, 2, 3));
        add(`M${x - 4} ${y - 4}Q${x + 22} ${y - 18} ${x + 48} ${y - 4}`);
        if (f === 0 && c >= 6) unit += rect(x - 8, y - 14, 60, 66);
      }
    }
    const dr = door(475, 50, 70); add(dr.frame, 'wall'); lintel = dr.lintel;
    for (let i = 0; i < 4; i += 1) add(line(110, 176 + i * 66, 860, 176 + i * 66), 'dash');
  }

  if (type === 'modernist') {
    span = [70, 930]; top = 236;
    add(rect(60, 236, 880, 16), 'wall');
    add(rect(100, 252, 800, 148), 'wall');
    add(rect(100, 252, 260, 148), 'hatch');
    add(rect(740, 252, 160, 148), 'hatch');
    add(win(380, 262, 340, 138, 4, 1));
    add(win(110, 262, 240, 22, 6, 1));
    add(win(750, 262, 140, 22, 3, 1));
    const dr = door(645, 58, 120); add(dr.frame, 'wall'); lintel = dr.lintel;
    add('M955 400C950 330 930 300 960 260C990 300 975 340 975 400', 'thin');
    add('M960 260C925 230 930 185 965 175C1000 185 1000 235 960 260', 'thin');
  }

  if (type === 'terrace') {
    span = [340, 660]; top = 70;
    [[80, 340], [660, 920]].forEach(([a, b]) => {
      add(rect(a, 170, b - a, 230), 'dash');
      add(`M${a} 170L${a} 170L${(a + b) / 2} 90L${b} 170`, 'dash');
    });
    add(rect(340, 170, 320, 230), 'wall');
    add('M330 172L500 82L670 172', 'wall');
    add(rect(540, 70, 40, 60), 'wall');
    add(rect(536, 64, 48, 8), 'thin');
    add('M370 400V290L390 270H480L500 290V400', 'wall');
    add(win(385, 295, 100, 90, 3, 2));
    add(win(380, 196, 90, 70, 2, 2));
    add(win(530, 196, 90, 70, 2, 2));
    for (let i = 0; i < 9; i += 1) add(line(340, 182 + i * 25, 360, 182 + i * 25), 'thin');
    const dr = door(560, 52, 112); add(dr.frame, 'wall'); lintel = dr.lintel;
    add(`M560 276Q586 258 612 276`);
  }

  if (type === 'barn') {
    span = [150, 850]; top = 100;
    add('M0 210C120 150 220 175 330 120S560 60 700 95 900 150 1000 120', 'dash');
    add(rect(150, 240, 700, 160), 'wall');
    add('M140 244L500 100L860 244', 'wall');
    for (let x = 170; x < 850; x += 22) {
      const yTop = x < 500 ? 244 - ((x - 140) * 144) / 360 : 244 - ((860 - x) * 144) / 360;
      if (x > 420 && x < 660) continue;
      add(line(x, Math.max(yTop + 6, 108), x, 400), 'thin');
    }
    add('M430 400V184L500 156L590 192V400Z', 'wall');
    add(line(500, 156, 500, 400)); add(line(430, 290, 590, 290));
    add(win(250, 300, 90, 70, 2, 1));
    const dr = door(680, 52, 112); add(dr.frame, 'wall'); lintel = dr.lintel;
  }

  if (type === 'works') {
    span = [150, 850]; top = 90;
    add(rect(150, 130, 700, 270), 'wall');
    add('M420 130V100H460V90H540V100H580V130', 'wall');
    add(rect(470, 100, 60, 300), 'wall');
    for (let y = 110; y < 390; y += 18) add(line(480, y, 520, y), 'thin');
    [[180, 270], [580, 820]].forEach(([a, b]) => {
      const n = Math.floor((b - a) / 82);
      for (let c = 0; c < n; c += 1) {
        add(win(a + c * 82 + 10, 160, 62, 90, 3, 4));
        add(win(a + c * 82 + 10, 280, 62, 90, 3, 4));
        if (c >= n - 2 && a > 500) unit += rect(a + c * 82 + 2, 152, 78, 106);
      }
    });
    add(line(150, 264, 850, 264), 'dash');
    const dr = door(478, 44, 100); add(dr.frame, 'wall'); lintel = dr.lintel;
  }

  if (type === 'split') {
    span = [160, 840]; top = 90;
    [[60, 160], [840, 940]].forEach(([a, b]) => add(rect(a, 140, b - a, 260), 'dash'));
    add('M160 400V160L500 140V400Z', 'wall');
    add('M500 400V110L840 90V400Z', 'wall');
    [[190, 330, 280, 40], [190, 230, 280, 40], [530, 290, 280, 40], [530, 190, 280, 40]].forEach(([x, y, w, h]) => add(win(x, y, w, h, 4, 1)));
    add(win(530, 130, 120, 30, 2, 1));
    for (let x = 680; x <= 830; x += 15) add(line(x, 90, x, 60), 'thin');
    add(line(670, 60, 840, 60));
    add(rect(190, 370, 120, 30), 'hatch');
    const dr = door(380, 50, 100); add(dr.frame, 'wall'); lintel = dr.lintel;
  }

  return { p, lintel, unit, span, top };
}

export default function Elevation({ type, className = '', label, scale = '1:100', showDims = true, highlight = true }) {
  const { p, lintel, unit, span, top } = build(type);
  const [a, b] = span;
  const dimY = Math.max(top - 34, 14);
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  return (
    <svg viewBox={`0 0 ${W} 460`} className={`elev ${className}`} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : 'true'} focusable="false" preserveAspectRatio="xMidYMax meet">
      <defs>
        <pattern id={`h${uid}`} width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="10" stroke="currentColor" strokeWidth="1" opacity=".45" />
        </pattern>
        <pattern id={`s${uid}`} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="var(--color-signal)" strokeWidth="2.5" />
        </pattern>
      </defs>
      {highlight && unit && <path d={unit} fill={`url(#s${uid})`} className="elev__unit" />}
      {p.map((e, i) => (
        <path
          key={i}
          d={e.d}
          pathLength="1"
          className={`elev__ln elev__ln--${e.k}`}
          fill={e.k === 'hatch' ? `url(#h${uid})` : 'none'}
          style={{ '--i': i }}
        />
      ))}
      <path d={line(0, GROUND, W, GROUND)} pathLength="1" className="elev__ln elev__ln--ground" />
      {lintel && <path d={lintel} className="elev__lintel" />}
      {showDims && (
        <g className="elev__dims" aria-hidden="true">
          <path d={`M${a} ${dimY}H${b}M${a} ${dimY - 8}V${dimY + 8}M${b} ${dimY - 8}V${dimY + 8}M${a - 6} ${dimY + 6}L${a + 6} ${dimY - 6}M${b - 6} ${dimY + 6}L${b + 6} ${dimY - 6}`} className="elev__dim" />
          <text x={(a + b) / 2} y={dimY - 10} textAnchor="middle">{((b - a) / 50).toFixed(2)} m</text>
          <text x="8" y={GROUND + 34}>FRONT ELEVATION · {scale}</text>
          <text x={W - 8} y={GROUND + 34} textAnchor="end">FFL ±0.00</text>
        </g>
      )}
    </svg>
  );
}
