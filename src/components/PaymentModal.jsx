import { useEffect, useState } from 'react'
import { ArrowLeft, Check, Copy, CreditCard, Mail, MessageCircle, X } from 'lucide-react'

const WHATSAPP_NUMBER = '2349036643748'
const CONTACT_EMAIL = 'enroll@gleanword.com'
const EXCHANGE_RATE_URL = 'https://open.er-api.com/v6/latest/NGN'
const RATE_CACHE_KEY = 'gleanword-ngn-usd-rate'
const TUITION_NGN = 100000

const paymentAccounts = {
  NGN: {
    name: 'Naira (NGN)',
    bankName: 'GT Bank',
    accountName: 'GLEANWORD LTD',
    accountNumber: '3006489287',
    amount: '₦100,000',
  },
  USD: {
    name: 'Dollars (USD)',
    bankName: 'GT Bank',
    accountName: 'GLEANWORD LTD',
    accountNumber: '3006489098',
  },
}

function readCachedRate() {
  let cachedValue
  try {
    cachedValue = sessionStorage.getItem(RATE_CACHE_KEY)
  } catch (error) {
    console.error('Unable to read the cached exchange rate.', error)
    return null
  }

  if (!cachedValue) return null

  try {
    const cachedRate = JSON.parse(cachedValue)
    if (Number.isFinite(cachedRate.rate) && cachedRate.rate > 0) {
      return { rate: cachedRate.rate, updatedAt: cachedRate.updatedAt, source: 'session' }
    }
    throw new Error('Cached NGN/USD exchange rate is invalid.')
  } catch (error) {
    console.error('Unable to use the cached exchange rate.', error)
    try {
      sessionStorage.removeItem(RATE_CACHE_KEY)
    } catch (removeError) {
      console.error('Unable to clear the invalid exchange-rate cache.', removeError)
    }
    return null
  }
}

function paymentMessage(form, currency, amount, account) {
  return [
    'Hello Gleanword Tech Academy, I am sending my enrollment payment receipt.',
    '',
    `Full Name: ${form.name}`,
    `Phone/WhatsApp: ${form.phone}`,
    `Email: ${form.email.trim() || 'Not provided'}`,
    `Course: ${form.course}`,
    `Class Mode: ${form.mode}`,
    `Schedule: ${form.schedule}`,
    '',
    `Selected Currency: ${currency === 'NGN' ? 'Naira (NGN)' : 'Dollars (USD)'}`,
    `Exact Amount: ${amount}`,
    `Bank Name: ${account.bankName}`,
    `Account Name: ${account.accountName}`,
    `Account Number: ${account.accountNumber}`,
    ...(currency === 'USD' ? ['Note: USD domiciliary transfers only.'] : []),
  ].join('\n')
}

function PaymentModal({ form, onBack, onClose }) {
  const [currency, setCurrency] = useState('NGN')
  const [exchangeRate, setExchangeRate] = useState(null)
  const [rateStatus, setRateStatus] = useState('loading')
  const [rateSource, setRateSource] = useState('')
  const [copyStatus, setCopyStatus] = useState('')

  useEffect(() => {
    let cancelled = false
    const controller = new AbortController()
    let timeoutId

    async function loadExchangeRate() {
      const cachedRate = readCachedRate()
      if (cachedRate) {
        setExchangeRate(cachedRate.rate)
        setRateSource(cachedRate.source)
        setRateStatus('ready')
        return
      }

      setRateStatus('loading')
      timeoutId = setTimeout(() => controller.abort(), 10000)
      try {
        const response = await fetch(EXCHANGE_RATE_URL, { signal: controller.signal })
        if (!response.ok) {
          throw new Error(`Exchange-rate service returned HTTP ${response.status}.`)
        }

        const data = await response.json()
        const rate = data?.rates?.USD
        if (data?.result !== 'success' || !Number.isFinite(rate) || rate <= 0) {
          throw new Error('Exchange-rate service returned an invalid NGN/USD rate.')
        }

        const updatedAt = Date.now()
        try {
          sessionStorage.setItem(RATE_CACHE_KEY, JSON.stringify({ rate, updatedAt }))
        } catch (error) {
          console.error('Unable to cache the exchange rate for this session.', error)
        }

        if (!cancelled) {
          setExchangeRate(rate)
          setRateSource('live')
          setRateStatus('ready')
        }
      } catch (error) {
        if (!cancelled) {
          console.error('Unable to fetch a live NGN/USD exchange rate.', error)
          setRateStatus('offline')
        }
      } finally {
        clearTimeout(timeoutId)
      }
    }

    void loadExchangeRate()
    return () => {
      cancelled = true
      controller.abort()
      clearTimeout(timeoutId)
    }
  }, [])

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  const account = paymentAccounts[currency]
  const usdAmount = exchangeRate === null ? null : Math.round(TUITION_NGN * exchangeRate)
  const amount = currency === 'NGN'
    ? paymentAccounts.NGN.amount
    : usdAmount === null
      ? 'Unavailable — live rate required'
      : `$${new Intl.NumberFormat('en-US').format(usdAmount)} USD`
  const receiptMessage = paymentMessage(form, currency, amount, account)
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(receiptMessage)}`
  const emailUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Gleanword enrollment payment receipt')}&body=${encodeURIComponent(receiptMessage)}`

  async function copyAccountNumber() {
    try {
      await navigator.clipboard.writeText(account.accountNumber)
      setCopyStatus('Account number copied')
    } catch (error) {
      console.error('Unable to copy the bank account number.', error)
      setCopyStatus('Copy failed — select the account number to copy it.')
    }
  }

  return (
    <>
        <button type="button" className="payment-back-button" onClick={onBack}>
          <ArrowLeft size={14} /> Edit registration details
        </button>
        <div className="payment-modal-heading">
          <span className="payment-modal-icon"><CreditCard size={19} /></span>
          <button type="button" className="payment-close" onClick={onClose} aria-label="Close payment options">
            <X size={18} />
          </button>
          <p className="eyebrow">COHORT 1 • PAYMENT DETAILS</p>
          <h2 id="payment-modal-title">Complete Your Enrollment</h2>
          <p>Choose your payment currency and use the matching account below.</p>
        </div>

        <div className="payment-student-summary">
          <span><small>STUDENT</small><strong>{form.name}</strong></span>
          <span><small>COURSE</small><strong>{form.course}</strong></span>
        </div>

        <div className="currency-switcher" role="tablist" aria-label="Payment currency">
          <button
            type="button"
            role="tab"
            aria-selected={currency === 'NGN'}
            aria-controls="payment-account-panel"
            className={currency === 'NGN' ? 'currency-tab is-active' : 'currency-tab'}
            onClick={() => { setCurrency('NGN'); setCopyStatus('') }}
          >
            Pay in Naira (₦)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={currency === 'USD'}
            aria-controls="payment-account-panel"
            className={currency === 'USD' ? 'currency-tab is-active' : 'currency-tab'}
            onClick={() => { setCurrency('USD'); setCopyStatus('') }}
          >
            Pay in Dollars ($)
          </button>
        </div>

        <div className="payment-account-panel" id="payment-account-panel" role="tabpanel">
          {currency === 'USD' && (
            <div className={`exchange-rate-message ${rateStatus === 'offline' ? 'is-offline' : ''}`} role="status" aria-live="polite">
              {rateStatus === 'loading' && 'Fetching the live NGN/USD exchange rate…'}
              {rateStatus === 'ready' && (
                <>
                  <span>Rate used: ₦1 = ${exchangeRate.toFixed(8)} USD. Your ₦100,000 tuition is converted and rounded to the nearest dollar.</span>
                  <small>{rateSource === 'session' ? 'Using the rate cached for this browser session.' : 'Live rate loaded just now.'}</small>
                </>
              )}
              {rateStatus === 'offline' && (
                <span>We couldn&apos;t fetch a live rate. No USD total is shown to avoid an inaccurate payment; reconnect or email us for assistance.</span>
              )}
            </div>
          )}

          <div className="account-details">
            <div className="account-detail-row"><span>Bank Name</span><strong>{account.bankName}</strong></div>
            <div className="account-detail-row"><span>Account Name</span><strong>{account.accountName}</strong></div>
            <div className="account-detail-row account-number-row">
              <span>Account Number</span>
              <div>
                <strong className="account-number">{account.accountNumber}</strong>
                <button type="button" className="copy-account-button" onClick={copyAccountNumber}>
                  {copyStatus === 'Account number copied' ? <Check size={14} /> : <Copy size={14} />}
                  {copyStatus === 'Account number copied' ? 'Copied' : 'Copy Account Number'}
                </button>
              </div>
            </div>
            <div className="account-detail-row amount-row"><span>Amount</span><strong>{amount}</strong></div>
            {currency === 'USD' && <p className="usd-transfer-note">USD domiciliary transfers only.</p>}
            {copyStatus && <p className={`account-copy-status ${copyStatus !== 'Account number copied' ? 'copy-error' : ''}`} role="status">{copyStatus}</p>}
          </div>

          <div className="payment-actions">
            <a
              className={`button button-blue payment-whatsapp ${currency === 'USD' && usdAmount === null ? 'is-disabled' : ''}`}
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              aria-disabled={currency === 'USD' && usdAmount === null}
              onClick={(event) => {
                if (currency === 'USD' && usdAmount === null) event.preventDefault()
              }}
            >
              <MessageCircle size={16} /> Send Payment Receipt on WhatsApp
            </a>
            <a className="payment-email-link" href={emailUrl}>
              <Mail size={14} /> Email these payment details instead
            </a>
          </div>
        </div>
    </>
  )
}

export default PaymentModal
