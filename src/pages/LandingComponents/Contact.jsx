import React from 'react'

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <h2 className="contact-title">Contact</h2>
        <p className="contact-description">
          Have questions or need assistance? Contact our support team at{' '}
          <a href="mailto:support@traditionhub.com" className="contact-link">
            support@dokomart.com
          </a>{' '}
          or call us at{' '}
          <a href="tel:+00000000" className="contact-link">
            000-000-0000
          </a>
          . We're here to help you with any inquiries about our products, services, or platform.
        </p>
      </div>
    </section>
  )
}

export default Contact
