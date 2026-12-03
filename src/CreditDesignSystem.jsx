import './CreditDesignSystem.css'

const colors = {
  primary: '#2FBF71',
  hover: '#1B7F4C',
  background: '#F8FAF9',
  surface: '#FFFFFF',
  success: '#22C55E',
  warning: '#F59E0B',
  danger: '#EF4444',
  border: '#E5E7EB',
  text: '#111827',
  secondary: '#6B7280',
  disabled: '#9CA3AF',
}

// Remove or replace entries to update the examples shown in the case study.
const palette = [
  ['Primary green', 'primary'], ['Background', 'background'],
  ['Surface / cards', 'surface'], ['Border / divider', 'border'],
  ['Primary text', 'text'], ['Secondary text', 'secondary'],
  ['Disabled text', 'disabled'], ['Successful', 'success'],
  ['Warning', 'warning'], ['Danger', 'danger'],
]

const typeSamples = [
  ['Heading 1', 28, 600], ['Heading 2', 22, 500],
  ['Heading 3', 18, 600], ['Body', 16, 400],
]

const buttons = [
  ['Primary action', 'primary'], ['Secondary action', 'secondary'], ['Disabled', 'disabled'],
]

const fields = [
  { label: 'Default', placeholder: 'Customer name' },
  { label: 'Focused', value: 'Customer name', state: 'focused' },
  { label: 'Error', value: 'Invalid amount', state: 'error', help: 'Enter a valid amount' },
  { label: 'Search', placeholder: 'Search customers', icon: 'Search' },
]

const statuses = [
  ['Fully paid', 'success'], ['Pending', 'warning'], ['Overdue', 'danger'],
]

const icons = {
  Dashboard: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  Customers: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M22 21v-2a4 4 0 0 0-3-4 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M16 3a4 4 0 0 1 0 8',
  Wallet: 'M20 8V5H5a2 2 0 0 0 0 4h16v11H5a2 2 0 0 1-2-2V7 M21 12h-5a2 2 0 0 0 0 4h5',
  History: 'M3 12a9 9 0 1 1 2 6 M3 5v5h5 M12 7v5l3 2',
  Reminders: 'M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9 M10 21h4',
  Reports: 'M4 21V11h3v10z M10.5 21V3h3v18z M17 21V7h3v14z',
  Search: 'M16 16l5 5 M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0',
  Calendar: 'M3 5h18v16H3z M7 3v4 M17 3v4 M3 10h18 M8 14h1 M12 14h1 M16 14h1 M8 17h1 M12 17h1',
  Add: 'M12 5v14 M5 12h14',
  Edit: 'M3 21l5-1L20 8a2.8 2.8 0 0 0-4-4L4 16z M14 6l4 4',
  Confirm: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M8 12l3 3 5-6',
  Settings: 'M9 3h6l1 3 3 1 2 4-2 2v3l-3 2-1 3H9l-1-3-3-2v-3l-2-2 2-4 3-1z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
}

function Icon({ name }) {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={icons[name]} />
  </svg>
}

export default function CreditDesignSystem() {
  const tokens = Object.fromEntries(Object.entries(colors).map(([name, value]) => ['--cc-ds-' + name, value]))

  return (
    <section className="cc-ds" aria-labelledby="credit-design-system" style={tokens}>
      <div className="cc-label">Design system</div>
      <h3 id="credit-design-system">Consistency across every interaction.</h3>

      <div className="cc-ds-group">
        <h4>Colour palette</h4>
        <ul className="cc-ds-palette">
          {palette.map(([label, token]) => (
            <li key={token}>
              <span className="cc-ds-swatch" style={{ background: colors[token] }} />
              <span>{label}</span>
              <small>{colors[token]}</small>
            </li>
          ))}
        </ul>
      </div>

      <div className="cc-ds-group">
        <h4>Typography</h4>
        <div className="cc-ds-type">
          <span aria-hidden="true">Aa</span>
          <ul>
            {typeSamples.map(([label, size, weight]) => (
              <li key={label} style={{ fontSize: size, fontWeight: weight }}>{label} · Inter {size}px</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="cc-ds-group">
        <h4>Buttons and actions</h4>
        <div className="cc-ds-row">
          {buttons.map(([label, variant]) => (
            <button key={variant} type="button" data-variant={variant} disabled={variant === 'disabled'}>{label}</button>
          ))}
        </div>
      </div>

      <div className="cc-ds-group">
        <h4>Input fields</h4>
        <div className="cc-ds-fields">
          {fields.map(({ label, placeholder, value, state, help, icon }) => (
            <label key={label} data-state={state}>
              {label}
              <span className="cc-ds-input">
                {icon && <Icon name={icon} />}
                <input readOnly value={value ?? ''} placeholder={placeholder} aria-invalid={state === 'error'}
                  aria-describedby={help ? 'cc-ds-field-' + state : undefined} />
              </span>
              {help && <small id={'cc-ds-field-' + state}>{help}</small>}
            </label>
          ))}
        </div>
      </div>

      <div className="cc-ds-group">
        <h4>Status indicators</h4>
        <ul className="cc-ds-row">
          {statuses.map(([label, token]) => (
            <li key={token} className="cc-ds-status" style={{ '--status-color': colors[token] }}>{label}</li>
          ))}
        </ul>
      </div>

      <div className="cc-ds-group">
        <h4>Iconography</h4>
        <ul className="cc-ds-icons">
          {Object.keys(icons).map((name) => <li key={name} aria-label={name} title={name}><Icon name={name} /></li>)}
        </ul>
      </div>
    </section>
  )
}
