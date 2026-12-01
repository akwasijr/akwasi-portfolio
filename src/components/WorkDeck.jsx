import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion as Motion, useIsPresent } from 'framer-motion';
import useReducedMotion from '../hooks/useReducedMotion';
import './WorkDeck.css';

function Arrow({ previous = false }) {
  return (
    <svg className="work-arrow-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d={previous ? 'M20 12H4m7-7-7 7 7 7' : 'M4 12h16m-7-7 7 7-7 7'} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ProjectCard({ project, index, depth, direction, reducedMotion, onOpen, disabled }) {
  const present = useIsPresent();
  const front = depth === 0;
  const cardRef = useRef(null);
  const position = { x: depth * 8, y: -depth * 12, scale: 1 - depth * 0.04, rotate: 0, opacity: 1 };
  const cover = `/assets/projects/deck/${project.id}`;

  return (
    <Motion.article
      ref={cardRef}
      className="work-card"
      data-depth={depth}
      data-project-id={project.id}
      aria-roledescription="slide"
      aria-label={`${index + 1}. ${project.title}`}
      aria-hidden={!front || !present || undefined}
      inert={!front || !present || disabled || undefined}
      initial={reducedMotion ? false : { ...position, x: front ? `${direction * 8}%` : position.x, y: front ? 16 : position.y, opacity: 0 }}
      animate={position}
      variants={{
        leave: (exitDirection) => reducedMotion || !front
          ? { opacity: 0 }
          : { x: `${exitDirection * -12}%`, y: 16, rotate: exitDirection * -2, scale: 0.98, opacity: 0 },
      }}
      exit="leave"
      transition={{ duration: reducedMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
      style={{ zIndex: !present && front ? 5 : 4 - depth }}
    >
      <header className="work-card__meta">
        <span className="work-card__number">({String(index + 1).padStart(2, '0')})</span>
        <p>{project.client}</p>
      </header>
      <section className="work-card__copy" aria-labelledby={`work-title-${project.id}`}>
        <h3 id={`work-title-${project.id}`} className="work-card__title">{project.title}</h3>
        <div className="work-card__summary">
          <p>{project.summary}</p>
          <button
            className="work-card__open"
            type="button"
            onClick={(event) => onOpen(index, cardRef.current.getBoundingClientRect(), event.currentTarget)}
            aria-label={`View case study: ${project.title}`}
            disabled={disabled}
          >
            View case study <Arrow />
          </button>
        </div>
      </section>
      <figure className="work-card__media">
        <picture>
          <source
            type="image/webp"
            srcSet={`${cover}-480.webp 480w, ${cover}-960.webp 960w`}
            sizes="(min-width: 1280px) 560px, (min-width: 900px) 44vw, calc(100vw - 48px)"
          />
          <img
            src={project.image}
            width={project.imageSize[0]}
            height={project.imageSize[1]}
            alt={`${project.title} product preview`}
            loading={front ? 'eager' : 'lazy'}
            decoding="async"
            draggable="false"
          />
        </picture>
      </figure>
    </Motion.article>
  );
}

export default function WorkDeck({ projects, onOpen, disabled = false }) {
  const [{ active, direction }, setSelection] = useState({ active: 0, direction: 1 });
  const reducedMotion = useReducedMotion();
  const deckRef = useRef(null);
  const touchRef = useRef(null);
  const suppressClick = useRef(false);
  const focusCard = useRef(false);

  const go = (step) => {
    if (disabled) return;
    setSelection((current) => ({
      active: (current.active + step + projects.length) % projects.length,
      direction: step < 0 ? -1 : 1,
    }));
  };

  useEffect(() => {
    if (focusCard.current) {
      deckRef.current.querySelector(`[data-project-id="${projects[active].id}"] .work-card__open`)?.focus({ preventScroll: true });
      focusCard.current = false;
    }
  }, [active, projects]);

  const onKeyDown = (event) => {
    if (disabled || event.altKey || event.ctrlKey || event.metaKey) return;
    let step;
    if (event.key === 'ArrowRight') step = 1;
    else if (event.key === 'ArrowLeft') step = -1;
    else if (event.key === 'Home') step = -active;
    else if (event.key === 'End') step = projects.length - 1 - active;
    else return;
    event.preventDefault();
    if (step === 0) return;
    focusCard.current = !!event.target.closest('.work-card');
    go(step);
  };

  const onTouchEnd = (event) => {
    const start = touchRef.current;
    touchRef.current = null;
    if (!start || disabled) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.x;
    const dy = end.clientY - start.y;
    if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy)) {
      suppressClick.current = true;
      go(dx < 0 ? 1 : -1);
    }
  };

  const visible = Array.from({ length: Math.min(projects.length, 4) }, (_, depth) => ({
    depth,
    index: (active + depth) % projects.length,
  }));

  return (
    <section
      className="work-deck"
      ref={deckRef}
      aria-label="Selected projects"
      aria-roledescription="carousel"
      onKeyDown={onKeyDown}
      inert={disabled || undefined}
    >
      <div
        className="work-deck__stack"
        onPointerDown={(event) => {
          if (event.pointerType !== 'touch') suppressClick.current = false;
        }}
        onTouchStart={(event) => {
          suppressClick.current = false;
          touchRef.current = event.touches.length === 1
            ? { x: event.touches[0].clientX, y: event.touches[0].clientY }
            : null;
        }}
        onTouchEnd={onTouchEnd}
        onTouchCancel={() => { touchRef.current = null; }}
        onClickCapture={(event) => {
          if (suppressClick.current && event.detail !== 0) {
            event.preventDefault();
            event.stopPropagation();
            suppressClick.current = false;
          }
        }}
      >
        <AnimatePresence initial={false} custom={direction}>
          {visible.map(({ depth, index }) => (
            <ProjectCard
              key={projects[index].id}
              project={projects[index]}
              index={index}
              depth={depth}
              direction={direction}
              reducedMotion={reducedMotion}
              onOpen={onOpen}
              disabled={disabled}
            />
          ))}
        </AnimatePresence>
      </div>
      <nav className="work-deck__nav" aria-label="Project navigation">
        <button type="button" className="work-deck__arrow" aria-label="Previous project" onClick={() => go(-1)} disabled={disabled || projects.length < 2}>
          <Arrow previous />
        </button>
        <p className="work-deck__progress" aria-live="polite" aria-atomic="true">
          <span>{String(active + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span>
          <span className="work-deck__announcement">{projects[active].title}</span>
        </p>
        <button type="button" className="work-deck__arrow" aria-label="Next project" onClick={() => go(1)} disabled={disabled || projects.length < 2}>
          <Arrow />
        </button>
      </nav>
    </section>
  );
}
