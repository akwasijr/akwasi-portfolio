import { useState } from 'react';
import { motion } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1];

const HEADING = ['Let\u2019s build', 'something', 'together.'];

const ENGAGEMENTS = [
  'Not sure yet',
  'AI product design',
  'Design sprint or workshop',
  'Prototype to production build',
  'Design system / framework',
  'Advisory or review',
];

function Field({ id, label, type = 'text', placeholder, required, value, onChange, textarea }) {
  const Tag = textarea ? 'textarea' : 'input';
  return (
    <p className="contact-field">
      <label className="contact-field__label" htmlFor={id}>
        {label} {required && <span aria-hidden="true">*</span>}
      </label>
      <Tag
        id={id}
        name={id}
        className="contact-field__input"
        type={textarea ? undefined : type}
        rows={textarea ? 4 : undefined}
        placeholder={placeholder}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </p>
  );
}

export default function ContactSection({ onClose }) {
  const [form, setForm] = useState({
    name: '', company: '', email: '', website: '', heard: '', engagement: ENGAGEMENTS[0], message: '',
  });
  const [copied, setCopied] = useState(false);

  const set = (key) => (val) => setForm((f) => ({ ...f, [key]: val }));

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('akwasi@outlook.com');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = 'mailto:akwasi@outlook.com';
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const body = [
      `Name: ${form.name}`,
      `Company: ${form.company || '—'}`,
      `Email: ${form.email}`,
      `Website: ${form.website || '—'}`,
      `How they found me: ${form.heard || '—'}`,
      `Engagement: ${form.engagement}`,
      '',
      form.message,
    ].join('\n');
    window.location.href =
      `mailto:akwasi@outlook.com?subject=${encodeURIComponent(`New enquiry from ${form.name || 'the site'}`)}` +
      `&body=${encodeURIComponent(body)}`;
  };

  return (
    <section className="section section--light contact-section">
      <div className="section-inner contact-grid">
        {/* ── Left: heading + direct contact routes ── */}
        <div className="contact-lead">
          <h2 className="contact-heading">
            {HEADING.map((line, i) => (
              <span key={line} className="contact-heading__line">
                <motion.span
                  className="contact-heading__inner"
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.15 + i * 0.12, ease }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h2>

          <motion.div
            className="contact-routes"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6, ease }}
          >
            <div className="contact-route">
              <span className="contact-route__kicker">Email me</span>
              <a className="contact-route__value" href="mailto:akwasi@outlook.com">
                akwasi@outlook.com
              </a>
              <button type="button" className="contact-route__action" onClick={copyEmail}>
                {copied ? 'Copied' : 'Copy email address'}
                <span className="contact-route__arrow" aria-hidden="true">→</span>
              </button>
            </div>

            <div className="contact-route">
              <span className="contact-route__kicker">Call me</span>
              <a className="contact-route__value" href="tel:+14702449539">+1 470 244 9539</a>
              <a className="contact-route__action" href="tel:+31634015149">
                +31 6 340 15 149
                <span className="contact-route__arrow" aria-hidden="true">→</span>
              </a>
            </div>

            <div className="contact-route">
              <span className="contact-route__kicker">Elsewhere</span>
              <span className="contact-route__value">LinkedIn</span>
              <a
                className="contact-route__action"
                href="https://www.linkedin.com/in/akwasi-fosuhene-0021a823/"
                target="_blank"
                rel="noreferrer"
              >
                View profile
                <span className="contact-route__arrow" aria-hidden="true">→</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* ── Right: enquiry form ── */}
        <motion.form
          className="contact-form"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease }}
        >
          <Field id="name" label="Your name" placeholder="Full name" required
            value={form.name} onChange={set('name')} />
          <Field id="company" label="Your company" placeholder="Company name"
            value={form.company} onChange={set('company')} />
          <Field id="email" label="Your email address" type="email" placeholder="Email address" required
            value={form.email} onChange={set('email')} />
          <Field id="website" label="Your website (if you have one)" placeholder="https://"
            value={form.website} onChange={set('website')} />
          <Field id="heard" label="How did you hear about me?" placeholder="eg. LinkedIn"
            value={form.heard} onChange={set('heard')} />

          <p className="contact-field">
            <label className="contact-field__label" htmlFor="engagement">
              What kind of engagement?
            </label>
            <select
              id="engagement"
              name="engagement"
              className="contact-field__input contact-field__select"
              value={form.engagement}
              onChange={(e) => set('engagement')(e.target.value)}
            >
              {ENGAGEMENTS.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
            </select>
          </p>

          <Field id="message" label="What can I help with?" placeholder="Tell me about the problem" required textarea
            value={form.message} onChange={set('message')} />

          <button type="submit" className="contact-submit">
            Send
            <span aria-hidden="true">⟶</span>
          </button>
        </motion.form>
      </div>

      {/* ── Easy way out ── */}
      <motion.div
        className="contact-exit"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.9, ease }}
      >
        <button type="button" className="contact-exit__btn" onClick={onClose}>
          <span aria-hidden="true">↑</span>
          Back to the top
        </button>
        <span className="contact-exit__hint">or press Esc</span>
      </motion.div>
    </section>
  );
}
