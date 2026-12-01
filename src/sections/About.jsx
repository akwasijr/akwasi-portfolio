import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Starfield from '../components/Starfield';
import AnimatedPortrait from '../components/AnimatedPortrait';

const disciplines = [
  { abbr: 'AI', name: 'AI Experience Design', color: '#ffffff',
    details: 'Designing copilot interfaces, agent UX patterns and AI-powered dashboards for enterprise clients. Created the Agent Experience Design Framework covering trust building, delegation models and approval flows. Facilitating AI design workshops using delegation ladders, trust batteries and blast radius mapping.' },
  { abbr: 'UX', name: 'Product Design', color: '#c7c7c7',
    details: 'End-to-end product design from research to high-fidelity UI. Data dashboards, SaaS platforms, design systems and component libraries. Built 20+ industry-specific templates for rapid prototyping across banking, healthcare, energy and government. Strong in information architecture, interaction design and design-to-dev handoff.' },
  { abbr: 'DEV', name: 'Product Strategy', color: '#8a8a8a',
    details: 'Bridging design and engineering through prototyping in code, building design frameworks and defining product vision. Leading cross-functional teams translating business goals into shipped product. Defined the AI-first methodology reshaping how design teams integrate AI across the full project lifecycle.' },
];

const ease = [0.22, 1, 0.36, 1];

function useScrollVisible(ref, threshold = 0.2) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const overlay = el.closest('.overlay');
    const obs = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { root: overlay || null, threshold, rootMargin: '-8% 0px -8% 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref, threshold]);
  return visible;
}

function BigStatement({ inView }) {
  const lines = [
    { text: 'I work at the intersection of ' },
    { text: '', em: 'AI, design and product', after: '.' },
    { text: 'Turning complex AI capabilities' },
    { text: 'into things people can actually use.' },
    { text: 'Copilot experiences, agent interfaces,' },
    { text: 'data dashboards, design frameworks.' },
    { text: 'From concept to production.' },
  ];

  return (
    <p className="editorial-statement__text">
      {lines.map((line, i) => (
        <span key={i} style={{ overflow: 'hidden', display: 'block' }}>
          <motion.span
            style={{ display: 'block' }}
            animate={inView ? { y: 0, opacity: 1 } : { y: '110%', opacity: 0 }}
            transition={{ duration: 0.8, delay: 0.3 + i * 0.1, ease }}
          >
            {line.text}{line.em && <em>{line.em}</em>}{line.after}
          </motion.span>
        </span>
      ))}
    </p>
  );
}

function TeamSection() {
  const ref = useRef(null);
  const isInView = useScrollVisible(ref, 0.3);
  const [open, setOpen] = useState(null);

  return (
    <div ref={ref} className="editorial-team-section">
      <div className="editorial-team-section__divider" />
      <div className="editorial-team-section__header">
        <motion.h2
          className="editorial-team-section__title"
          animate={isInView
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: 40 }
          }
          transition={{ duration: 0.7, ease }}
        >
         Experience
        </motion.h2>
      </div>

      <div className="editorial-team-grid">
        {disciplines.map((d, i) => (
          <div key={d.abbr} className="discipline-card-wrap">
            <motion.div
              className="discipline-card"
              animate={isInView
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 30 }
              }
              transition={{ duration: 0.6, delay: 0.1 + i * 0.07, ease }}
              onClick={() => setOpen(open === i ? null : i)}
            >
              <div className="discipline-card__top">
                <div className="editorial-team-card__badge" style={{ borderColor: d.color }}>
                  {d.abbr}
                </div>
                <span className="editorial-team-card__name">{d.name}</span>
              </div>
            </motion.div>
            <motion.div
              className="discipline-card__details"
              initial={false}
              animate={{ height: open === i ? 'auto' : 0, opacity: open === i ? 1 : 0 }}
              transition={{ duration: 0.35, ease }}
            >
              <p>{d.details}</p>
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  );
}

import TeamMap from '../components/TeamMap';

export default function AboutSection() {
  const heroRef = useRef(null);
  const heroVisible = useScrollVisible(heroRef, 0.2);

  return (
    <div className="editorial-page">
      <Starfield count={25} />

      <section ref={heroRef} className="about-hero-side">
        <div className="about-hero-side__text">
          <BigStatement inView={heroVisible} />
        </div>
        <figure className="about-hero-side__portrait">
          <AnimatedPortrait active={heroVisible} />
        </figure>
      </section>

      <TeamSection />
    </div>
  );
}
