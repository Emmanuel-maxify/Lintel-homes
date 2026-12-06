import { useId, useMemo, useState } from 'react';
import Icon from './Icon.jsx';

// Interactive floor plan. Rooms are laid out from rows of relative widths.
// The room list (real buttons) is the accessible control; the drawing mirrors
// it and is clickable for mouse and touch users.
function layout(rows) {
  const PAD = 3;
  const inner = 100 - PAD * 2;
  let y = PAD;
  const rooms = [];
  rows.forEach((row) => {
    const total = row.rooms.reduce((s, r) => s + r.w, 0);
    let x = PAD;
    row.rooms.forEach((r) => {
      const w = (r.w / total) * inner;
      rooms.push({ ...r, x, y, w, h: row.h });
      x += w;
    });
    y += row.h;
  });
  return { rooms, height: y + PAD };
}

export default function FloorPlan({ floors, name }) {
  const [floor, setFloor] = useState(0);
  const [room, setRoom] = useState(0);
  const base = useId();
  const { rooms, height } = useMemo(() => layout(floors[floor].rows), [floor, floors]);
  const sel = rooms[room] || rooms[0];

  const pickFloor = (i) => { setFloor(i); setRoom(0); };

  return (
    <div className="plan">
      {floors.length > 1 && (
        <div className="seg mb-6" role="group" aria-label="Choose a floor">
          {floors.map((f, i) => (
            <button key={f.name} type="button" className="seg__btn" aria-pressed={floor === i} onClick={() => pickFloor(i)}>
              <Icon name="layers" size={18} />{f.name}
            </button>
          ))}
        </div>
      )}
      <div className="grid gap-6 lg:grid-cols-12 items-start">
        <figure className="lg:col-span-7 plan__sheet">
          <svg viewBox={`0 0 100 ${height}`} className="w-full h-auto" role="img" aria-label={`${floors[floor].name} plan of ${name}. ${rooms.length} spaces. ${sel.name} is selected.`}>
            <rect x="3" y="3" width="94" height={height - 6} className="plan__outer" />
            {rooms.map((r, i) => (
              <g key={r.name} className={`plan__room ${i === room ? 'is-sel' : ''} ${r.open ? 'is-open' : ''}`} onClick={() => setRoom(i)}>
                <rect x={r.x} y={r.y} width={r.w} height={r.h} />
                <text x={r.x + 1.6} y={r.y + 4.6} className="plan__num">{String(i + 1).padStart(2, '0')}</text>
              </g>
            ))}
            {/* Door swings: a quarter-arc on the shared wall of each row's first room */}
            {rooms.filter((_, i) => i % 2 === 0).map((r) => (
              <path key={`d-${r.name}`} d={`M${r.x + r.w - 7} ${r.y + r.h}a6 6 0 0 1 6-6`} className="plan__door" />
            ))}
          </svg>
          <figcaption className="plan__caption"><span>{floors[floor].name}</span><span>Not to scale · for guidance</span></figcaption>
        </figure>
        <div className="lg:col-span-5 flex flex-col gap-5">
          <div className="plan__detail" aria-live="polite" id={`${base}-detail`}>
            <p className="mono-label">Room {String(room + 1).padStart(2, '0')} / {String(rooms.length).padStart(2, '0')}</p>
            <p className="plan__name">{sel.name}</p>
            <p className="plan__dims"><Icon name="ruler" size={20} />{sel.dims}</p>
          </div>
          <ul className="plan__list" aria-label={`Rooms on the ${floors[floor].name.toLowerCase()}`}>
            {rooms.map((r, i) => (
              <li key={r.name}>
                <button type="button" aria-pressed={i === room} aria-controls={`${base}-detail`} onClick={() => setRoom(i)}>
                  <span className="mono-label">{String(i + 1).padStart(2, '0')}</span>
                  <span className="flex-1 text-left">{r.name}</span>
                  <span className="mono text-[0.875rem] text-graphite">{r.dims.split(' m')[0].includes('×') ? `${r.dims}` : ''}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
