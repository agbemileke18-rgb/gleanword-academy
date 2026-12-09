import { CalendarDays, Laptop, MapPin, UserRoundCheck } from 'lucide-react'

const LAGOS_OFFICE_ADDRESS = 'Lagos Office Hub, Lagos, Nigeria'

const features = [
  {
    icon: Laptop,
    title: 'Mostly Online',
    description: 'Live instructor-led sessions and recordings make it easy to learn from wherever you are.',
    label: 'LEARN FROM ANYWHERE',
  },
  {
    icon: MapPin,
    title: 'Physical Classes Available',
    description: LAGOS_OFFICE_ADDRESS,
    label: 'LAGOS OFFICE HUB',
  },
  {
    icon: UserRoundCheck,
    title: '1-on-1 Mentorship & Portfolio Building',
    description: 'Get one-on-one guidance, practical feedback and support building a portfolio you can show off.',
    label: 'PERSONAL GUIDANCE',
  },
  {
    icon: CalendarDays,
    title: 'Weekend and Weekday Classes Available',
    description: 'Choose weekend or weekday classes and make room for learning around your life.',
    label: 'WEEKDAY & WEEKEND',
  },
]

function WhySection() {
  return (
    <section className="why-section section-wrap" id="why-gleanword">
      <div className="section-heading">
        <div>
          <p className="eyebrow"><span className="section-dash" /> THE GLEANWORD DIFFERENCE</p>
          <h2>Why Learn With <span>Gleanword?</span></h2>
        </div>
        <p className="section-intro">More than lessons. A practical, supportive path from first steps to real-world confidence.</p>
      </div>
      <div className="feature-grid">
        {features.map(({ icon: Icon, title, description, label }, index) => (
          <article className="feature-card" key={title}>
            <div className="feature-top"><span className="feature-icon"><Icon size={19} /></span><span>0{index + 1}</span></div>
            <p className="feature-label">{label}</p>
            <h3>{title}</h3>
            <p className="feature-description">{description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default WhySection
