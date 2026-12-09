import { useEffect, useState } from 'react'
import { ArrowRight, CreditCard, UserRound, X } from 'lucide-react'
import PaymentModal from './PaymentModal.jsx'

function RegistrationModal({ initialCourse, onClose }) {
  const [stage, setStage] = useState('registration')
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    course: initialCourse,
    mode: 'Online',
    schedule: 'Weekday',
  })

  useEffect(() => {
    if (stage !== 'registration') return undefined

    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [stage, onClose])

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    setStage('payment')
  }

  function closeOnBackdrop(event) {
    if (event.target === event.currentTarget) onClose()
  }

  return (
    <div className="payment-modal-backdrop" onMouseDown={closeOnBackdrop}>
      <section
        className="payment-modal registration-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={stage === 'registration' ? 'registration-modal-title' : 'payment-modal-title'}
      >
        {stage === 'registration' ? (
          <>
            <div className="payment-modal-heading">
              <span className="payment-modal-icon"><UserRound size={19} /></span>
              <button type="button" className="payment-close" onClick={onClose} aria-label="Close registration">
                <X size={18} />
              </button>
              <p className="eyebrow">COHORT 1 • REGISTRATION</p>
              <h2 id="registration-modal-title">Apply for Cohort 1</h2>
              <p>Share your details to continue to secure GT Bank payment options.</p>
            </div>

            <form className="registration-modal-form" onSubmit={handleSubmit}>
              <label>
                Full Name
                <input name="name" type="text" autoComplete="name" placeholder="e.g. Alex Johnson" value={form.name} onChange={updateField} required />
              </label>
              <label>
                Phone / WhatsApp Number
                <input name="phone" type="tel" autoComplete="tel" placeholder="+234 000 000 0000" value={form.phone} onChange={updateField} required />
              </label>
              <label>
                <span>Email <span className="optional-label">(optional)</span></span>
                <input name="email" type="email" autoComplete="email" placeholder="you@example.com" value={form.email} onChange={updateField} />
              </label>
              <label>
                Course Selection
                <select name="course" value={form.course} onChange={updateField}>
                  <option>Full Stack Development - 4 Months</option>
                  <option>AI &amp; Automation - 3 Months</option>
                </select>
              </label>
              <div className="form-row">
                <label>
                  Class Mode
                  <select name="mode" value={form.mode} onChange={updateField}>
                    <option>Online</option>
                    <option>Physical</option>
                  </select>
                </label>
                <label>
                  Schedule
                  <select name="schedule" value={form.schedule} onChange={updateField}>
                    <option>Weekday</option>
                    <option>Weekend</option>
                  </select>
                </label>
              </div>
              <button type="submit" className="button button-blue form-submit">
                <CreditCard size={16} /> Continue to Payment <ArrowRight size={16} />
              </button>
            </form>
          </>
        ) : (
          <PaymentModal
            form={form}
            onBack={() => setStage('registration')}
            onClose={onClose}
          />
        )}
      </section>
    </div>
  )
}

export default RegistrationModal
