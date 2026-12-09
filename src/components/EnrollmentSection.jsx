import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Check, Copy, Mail, Phone, Share2 } from 'lucide-react'

const CONTACT_EMAIL = 'enroll@gleanword.com'
const ACADEMY_URL = 'https://techacademy.gleanword.com'

function EnrollmentSection({ onEnroll }) {
  const [copyStatus, setCopyStatus] = useState('')
  const [shareStatus, setShareStatus] = useState('')
  const shareTimeout = useRef(null)

  useEffect(() => () => window.clearTimeout(shareTimeout.current), [])

  function showShareStatus(status) {
    window.clearTimeout(shareTimeout.current)
    setShareStatus(status)
    shareTimeout.current = window.setTimeout(() => setShareStatus(''), 2500)
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL)
      setCopyStatus('Email copied')
    } catch (error) {
      console.error('Unable to copy the enrollment email address.', error)
      setCopyStatus('Copy failed — select the email address to copy it.')
    }
  }

  async function shareAcademyLink() {
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: 'Gleanword Tech Academy', url: ACADEMY_URL })
        showShareStatus('Link Copied!')
        return
      } catch (error) {
        if (error.name === 'AbortError') return
      }
    }

    try {
      await navigator.clipboard.writeText(ACADEMY_URL)
      showShareStatus('Link Copied!')
    } catch (error) {
      console.error('Unable to share the academy link.', error)
      showShareStatus('Unable to copy link.')
    }
  }

  return (
    <section className="enrollment-section section-wrap" id="contact">
      <div className="enrollment-banner">
        <div className="banner-spark">01 <span> / 01</span></div>
        <div>
          <p className="eyebrow">COHORT 1 • ENROLLMENT OPEN</p>
          <h2>LIMITED SLOTS FOR COHORT 1 —<br /><span>SECURE YOUR SPOT TODAY</span></h2>
          <p className="banner-details">Tuition: ₦100,000 per course <i /> Weekend and weekday classes available</p>
        </div>
        <div className="banner-stamp"><span>YOUR NEXT<br />CHAPTER</span><ArrowRight size={20} /></div>
      </div>

      <div className="contact-layout contact-layout-single">
        <div className="contact-copy">
          <p className="eyebrow"><span className="section-dash" /> YOUR MOVE</p>
          <h2>Let&apos;s get<br /><span>you started.</span></h2>
          <p className="contact-intro">Tell us a little about what you want to learn. We&apos;ll help you take it from here.</p>
          <button className="button button-blue" type="button" onClick={onEnroll}>
            Apply for Cohort 1 <ArrowRight size={16} />
          </button>
          <div className="contact-details">
            <a className="contact-item" href="tel:+2349036643748">
              <span className="contact-icon"><Phone size={17} /></span>
              <span><small>CALL / WHATSAPP</small><strong>+234 903 664 3748</strong></span>
            </a>
            <div className="contact-item">
              <span className="contact-icon"><Mail size={17} /></span>
              <span><small>EMAIL</small><strong>{CONTACT_EMAIL}</strong></span>
              <button className="copy-button" type="button" onClick={copyEmail} aria-label="Copy email address">
                {copyStatus === 'Email copied' ? <Check size={15} /> : <Copy size={15} />}
              </button>
            </div>
            {copyStatus && <p className={`copy-status ${copyStatus !== 'Email copied' ? 'copy-error' : ''}`} role="status">{copyStatus}</p>}
            <button className="contact-item share-link-button" type="button" onClick={shareAcademyLink}>
              <span className="contact-icon">
                {shareStatus === 'Link Copied!' ? <Check size={17} /> : <Share2 size={17} />}
              </span>
              <span><small>SHARE ACADEMY LINK</small><strong>{shareStatus || 'Share Academy Link'}</strong></span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default EnrollmentSection
