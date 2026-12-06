import { useId, useRef, useState } from 'react';
import { config, forms } from '../content/site.js';
import Icon from './Icon.jsx';

// One accessible form used for viewings and valuations: inline errors, an error
// summary that takes focus, and loading / success / error states. With no
// config.formEndpoint it runs in demo mode and sends nothing.
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Form({ fields, submitLabel, success, context = {} }) {
  const base = useId();
  const init = Object.fromEntries(fields.map((f) => [f.id, '']));
  const [values, setValues] = useState(init);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const summaryRef = useRef(null);
  const doneRef = useRef(null);

  const set = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }));
  };

  const validate = () => {
    const e = {};
    fields.forEach((f) => {
      const v = values[f.id].trim();
      if (f.required && !v) e[f.id] = f.type === 'radio' ? `Choose ${f.label.toLowerCase()}.` : `Enter ${f.label.toLowerCase()}.`;
      else if (f.type === 'email' && v && !EMAIL.test(v)) e[f.id] = 'Enter an email address like name@example.com.';
      else if (f.id === 'postcode' && v && !/^[A-Za-z]{1,2}\d[A-Za-z\d]?\s*\d[A-Za-z]{2}$/.test(v)) e[f.id] = 'Enter a full UK postcode, like M4 6WX.';
    });
    return e;
  };

  const onSubmit = async (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) { requestAnimationFrame(() => summaryRef.current?.focus()); return; }
    setStatus('loading');
    try {
      if (config.formEndpoint) {
        const r = await fetch(config.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ ...values, ...context }) });
        if (!r.ok) throw new Error('send failed');
      } else {
        await new Promise((res) => setTimeout(res, 900));
      }
      setStatus('success');
      requestAnimationFrame(() => doneRef.current?.focus());
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div ref={doneRef} tabIndex={-1} className="form-done" role="status">
        <Icon name="success" size={28} />
        <p className="text-[1.25rem] font-semibold">{success(values.name.trim().split(' ')[0] || 'there')}</p>
      </div>
    );
  }

  const errList = Object.entries(errors).filter(([, m]) => m);
  return (
    <form noValidate onSubmit={onSubmit} className="form" aria-busy={status === 'loading'}>
      {errList.length > 0 && (
        <div ref={summaryRef} tabIndex={-1} className="form-summary" role="alert" aria-labelledby={`${base}-sum`}>
          <p id={`${base}-sum`} className="font-semibold">Please check {errList.length === 1 ? 'one thing' : `${errList.length} things`}:</p>
          <ul>{errList.map(([k, m]) => <li key={k}><a href={`#${base}-${k}`}>{m}</a></li>)}</ul>
        </div>
      )}
      {fields.map((f) => {
        const id = `${base}-${f.id}`;
        const err = errors[f.id];
        const desc = [f.hint && `${id}-hint`, err && `${id}-err`].filter(Boolean).join(' ') || undefined;
        if (f.type === 'radio') {
          return (
            <fieldset key={f.id} className="field" aria-describedby={desc}>
              <legend className="field__label">{f.label}{!f.required && <span className="field__opt"> (optional)</span>}</legend>
              {err && <p id={`${id}-err`} className="field__err"><Icon name="alert" size={18} />{err}</p>}
              <div className="chips" id={id}>
                {f.options.map((o) => (
                  <label key={o.id} className="chip">
                    <input type="radio" name={`${base}-${f.id}`} value={o.id} checked={values[f.id] === o.id} onChange={set(f.id)} />
                    <span>{o.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          );
        }
        return (
          <div key={f.id} className="field">
            <label htmlFor={id} className="field__label">{f.label}{!f.required && <span className="field__opt"> (optional)</span>}</label>
            {f.hint && <p id={`${id}-hint`} className="field__hint">{f.hint}</p>}
            {err && <p id={`${id}-err`} className="field__err"><Icon name="alert" size={18} />{err}</p>}
            {f.type === 'select' ? (
              <select id={id} className="input" value={values[f.id]} onChange={set(f.id)} aria-invalid={!!err} aria-describedby={desc}>
                <option value="">Choose one</option>
                {f.options.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            ) : (
              <input id={id} className="input" type={f.type} value={values[f.id]} onChange={set(f.id)} autoComplete={f.autoComplete} aria-invalid={!!err} aria-describedby={desc} inputMode={f.inputMode} />
            )}
          </div>
        );
      })}
      <p className="field__hint flex gap-2"><Icon name="info" size={18} className="flex-none mt-0.5" />{forms.privacy}</p>
      {status === 'error' && <p className="field__err" role="alert"><Icon name="alert" size={18} />That didn’t send. Please try again, or call us.</p>}
      <button type="submit" className="btn btn--signal self-start" disabled={status === 'loading'}>
        {status === 'loading' ? <><Icon name="loader" size={20} className="animate-spin" /> Sending…</> : <>{submitLabel} <Icon name="arrow" size={20} /></>}
      </button>
    </form>
  );
}
