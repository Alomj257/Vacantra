'use client';
import Dropdown from '@/components/Select';

export function Field({ label, hint, full, children }) {
  return (
    <div className={full ? 'full' : undefined}>
      <label>{label}</label>
      {children}
      {hint ? <div className="hint">{hint}</div> : null}
    </div>
  );
}

export function Text({ label, hint, full, value, onChange, ...rest }) {
  return <Field label={label} hint={hint} full={full}><input value={value ?? ''} onChange={(e) => onChange(e.target.value)} {...rest} /></Field>;
}

export function Select({ label, hint, full, value, onChange, options }) {
  return (
    <Field label={label} hint={hint} full={full}>
      <Dropdown value={value ?? ''} onChange={onChange} options={options} />
    </Field>
  );
}

export function Area({ label, hint, full = true, value, onChange, rows = 4, ...rest }) {
  return <Field label={label} hint={hint} full={full}><textarea rows={rows} value={value ?? ''} onChange={(e) => onChange(e.target.value)} {...rest} /></Field>;
}

export function Check({ label, checked, onChange, full }) {
  return <div className={full ? 'full' : undefined}><label className="check"><input type="checkbox" checked={!!checked} onChange={(e) => onChange(e.target.checked)} /> {label}</label></div>;
}
