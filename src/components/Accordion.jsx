import { useId, useState } from 'react';
import Icon from './Icon.jsx';

// Accessible disclosure-pattern accordion. Panels animate with the CSS
// grid-rows technique (see .hr-acc in each concept's CSS), so no JS measuring.
export default function Accordion({ items, headingLevel = 3, defaultOpen = 0 }) {
  const [open, setOpen] = useState(defaultOpen);
  const base = useId();
  const H = `h${headingLevel}`;
  return (
    <div className="hr-acc">
      {items.map((item, i) => {
        const isOpen = open === i;
        const btn = `${base}-b${i}`;
        const panel = `${base}-p${i}`;
        return (
          <div className="hr-acc__item" data-open={isOpen} key={item.q}>
            <H className="hr-acc__heading">
              <button
                type="button"
                id={btn}
                className="hr-acc__btn"
                aria-expanded={isOpen}
                aria-controls={panel}
                onClick={() => setOpen(isOpen ? -1 : i)}
              >
                <span>{item.q}</span>
                <span className="hr-acc__icon">
                  <Icon name="plus" size={20} />
                </span>
              </button>
            </H>
            <div className="hr-acc__panel" id={panel} role="region" aria-labelledby={btn} inert={isOpen ? undefined : true}>
              <div className="hr-acc__inner">
                <p>{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
