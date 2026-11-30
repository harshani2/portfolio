import { useState } from 'react'
import './CreditUsabilityTesting.css'

const base = `${import.meta.env.BASE_URL}images/credit/`
const iterations = [
  { id: 'payment', title: 'Simplifying partial repayments', intro: 'Recording a partial repayment should not require unnecessary calculations during a transaction.', before: 'The earlier payment flow relied on manual amount entry, without an immediate preview of the remaining balance.', after: 'Full, 50% and custom payment options simplify amount entry, while a remaining balance preview makes the effect of the payment visible before confirmation.', decision: 'Reduce calculation effort and make repayment decisions clearer.' },
  { id: 'dashboard', title: 'Improving dashboard visibility', intro: 'The dashboard needs to surface information that helps staff decide what to do next.', before: 'Repayment priorities were less prominent in the earlier dashboard.', after: 'Dedicated overdue alerts and clearer repayment priorities bring time-sensitive information into focus.', decision: 'Prioritise actionable information over passive reporting.' },
  { id: 'history', title: 'Making transaction history easier to understand', intro: 'Staff need to distinguish credit purchases from repayments when reviewing a customer’s account.', before: 'The earlier history provided limited visual distinction between purchases and repayments.', after: 'Clearer transaction labels and visual distinctions between credit and payment amounts make the financial history easier to interpret.', decision: 'Make transaction types recognisable at a glance.' }
]

function Comparison({ item, index }) {
  const [active, setActive] = useState('before')
  const [missing, setMissing] = useState({})
  const filename = `${item.id}-${active}.png`
  return <article className="cc-usability-iteration">
    <div className="cc-usability-kicker">ITERATION / {String(index + 1).padStart(2, '0')}</div>
    <h3>{item.title}</h3>
    <p>{item.intro}</p>
    <div className="cc-compare-controls">
      <div className="cc-compare-toggle" role="group" aria-label={`${item.title}: compare designs`}>
        {['before', 'after'].map(state => <button key={state} type="button" aria-pressed={active === state} onClick={() => setActive(state)}>{state.toUpperCase()}</button>)}
      </div>
    </div>
    <div className="cc-compare-frame" data-comparison={item.id}>
      {missing[active] ? <div className="cc-compare-placeholder"><strong>{active === 'before' ? 'Before' : 'After'} screenshot</strong><small>Add {filename}</small></div> : <img key={active} src={`${base}${filename}`} alt={`${item.title} — ${active} design`} loading="lazy" onError={() => setMissing(old => ({ ...old, [active]: true }))} />}
    </div>
    <p className="cc-compare-caption" aria-live="polite"><strong>{active === 'before' ? 'Before: ' : 'After: '}</strong>{item[active]}</p>
    <div className="cc-usability-decision"><div className="cc-usability-kicker">DESIGN DECISION</div><p>{item.decision}</p></div>
  </article>
}

export default function CreditUsabilityTesting() {
  return <div className="cc-usability">
    <p>Usability testing informed three refinements to the prototype, focusing on repayment entry, dashboard visibility and the readability of transaction history.</p>
    <p>Rather than adding unnecessary complexity, I focused on <mark className="cc-highlight">reducing friction in existing workflows.</mark></p>
    <div className="cc-test-results">
      <h3>Validating the design through real user interactions.</h3>
      <div className="cc-test-metrics">
        {[
          ['4', 'Test participants', 'Users involved in prototype evaluation'],
          ['4', 'Core tasks', 'Everyday credit management activities'],
          ['90%', 'Task completion rate', 'Successfully completed tasks'],
          ['3', 'Design iterations', 'Improvements based on user feedback']
        ].map(([value, label, detail]) => <div className="cc-test-metric" key={label}>
          <strong>{value}</strong><h4>{label}</h4><p>{detail}</p>
        </div>)}
      </div>
      <p className="cc-test-note">Illustrative figures only — replace with verified testing results.</p>
      <h3>Task completion results</h3>
      <p>A task-level view of how successfully participants completed core credit management activities.</p>
      <div className="cc-task-chart">
        {[
          ['Find an existing customer', 100],
          ['Record a credit purchase', 80],
          ['Record a partial repayment', 80],
          ['Check outstanding balance', 100]
        ].map(([label, value]) => <div className="cc-task-row" key={label}>
          <div className="cc-task-label"><span>{label}</span><strong>{value}%</strong></div>
          <div className="cc-task-track" aria-hidden="true"><div style={{ width: `${value}%` }} /></div>
        </div>)}
      </div>
      <p className="cc-test-note">Example data for layout demonstration.</p>
    </div>
    {iterations.map((item, index) => <Comparison key={item.id} item={item} index={index} />)}
    <div className="cc-usability-takeaway"><h3>What testing reinforced</h3><p>Meaningful improvements can come from making existing actions <span className="cc-emphasis">simpler, clearer and easier to understand.</span></p></div>
  </div>
}
