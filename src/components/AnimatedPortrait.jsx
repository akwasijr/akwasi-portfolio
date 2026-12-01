import { useEffect, useId, useRef, useState } from 'react';
import { motion as Motion, useAnimationControls, useInView, useSpring, useTransform } from 'framer-motion';
import artwork from '../assets/akwasi-face.json';
import useReducedMotion from '../hooks/useReducedMotion';
import './AnimatedPortrait.css';

const eyePaths = artwork.groups.find((group) => group.name === '05 - Eyes').paths;
const lipPaths = artwork.groups.find((group) => group.name === '08 - Lips').paths;
const smileContours = {
  'Upper lip contour': 'M309 450 C324 453 337 449 346 453 C352 456 355 456 361 453 C370 449 387 453 403 451',
  'Mouth seam': 'M310 450 C335 470 377 471 401 450',
  'Lower lip': 'M317 462 C338 482 374 483 394 462',
};
const eyes = [
  { side: 'Left', opening: 'M255 336 C264 325 278 321 290 323 C301 324 307 329 313 335 L308 337 C293 344 274 344 258 337 Z' },
  { side: 'Right', opening: 'M393 334 C402 324 415 321 428 324 C440 325 448 331 453 336 L448 337 C433 343 414 343 397 336 Z' },
];
const followSpring = { stiffness: 240, damping: 30, mass: 0.45 };
const clamp = (value) => Math.max(-1, Math.min(1, value));
function Shape({ shape }) {
  return (
    <path
      d={shape.d}
      data-part={shape.name}
      fill={shape.fill === 'none' ? 'none' : `var(--portrait-${shape.fill})`}
      stroke={shape.stroke === 'none' ? 'none' : `var(--portrait-${shape.stroke})`}
      strokeWidth={shape.strokeWidth}
    />
  );
}

export default function AnimatedPortrait({ active }) {
  const svgRef = useRef(null);
  const inView = useInView(svgRef, { amount: 0.2 });
  const reducedMotion = useReducedMotion();
  const [blinking, setBlinking] = useState(false);
  const id = useId();
  const gazeX = useSpring(0, followSpring);
  const gazeY = useSpring(0, followSpring);
  const headX = useSpring(0, followSpring);
  const headY = useSpring(0, followSpring);
  const headRotate = useSpring(0, followSpring);
  const smile = useSpring(0, followSpring);
  const neutralMouth = useTransform(smile, (value) => 1 - value);
  const leftBrow = useSpring(0, followSpring);
  const rightBrow = useSpring(0, followSpring);
  const winkControls = useAnimationControls();
  const winkRunning = useRef(false);
  const enabled = active && inView && !reducedMotion;

  useEffect(() => {
    const reset = () => {
      for (const value of [gazeX, gazeY, headX, headY, headRotate, smile, leftBrow, rightBrow]) value.jump(0);
      winkControls.stop();
      winkControls.set({ scaleY: 1 });
      winkRunning.current = false;
    };
    if (!enabled) {
      reset();
      return;
    }

    let frame = 0;
    let pointer = null;
    const update = () => {
      frame = 0;
      const svg = svgRef.current;
      if (!svg || !pointer || document.hidden) return;
      const rect = svg.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = clamp((pointer.x - (rect.left + rect.width * 0.477)) / (window.innerWidth * 0.45));
      const y = clamp((pointer.y - (rect.top + rect.height * 0.442)) / (window.innerHeight * 0.45));
      const distance = Math.hypot(
        (pointer.x - (rect.left + rect.width / 2)) / rect.width,
        (pointer.y - (rect.top + rect.height / 2)) / rect.height,
      );
      gazeX.set(x * 6);
      gazeY.set(y * 3);
      headX.set(x * 4);
      headY.set(y * 3);
      headRotate.set(x * 2);
      // Separate enter/leave thresholds prevent flicker at the smile boundary.
      if (distance < 0.7) smile.set(1);
      else if (distance > 0.9) smile.set(0);
      leftBrow.set(-Math.max(0, -x) * 7);
      rightBrow.set(-Math.max(0, x) * 7);
    };
    const move = (event) => {
      if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
      pointer = { x: event.clientX, y: event.clientY };
      if (!frame) frame = requestAnimationFrame(update);
    };
    const settle = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      pointer = null;
      for (const value of [gazeX, gazeY, headX, headY, headRotate, smile, leftBrow, rightBrow]) value.set(0);
    };
    const visibility = () => {
      if (document.hidden) {
        settle();
        reset();
      }
    };
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('blur', settle);
    document.documentElement.addEventListener('pointerleave', settle);
    document.addEventListener('visibilitychange', visibility);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('blur', settle);
      document.documentElement.removeEventListener('pointerleave', settle);
      document.removeEventListener('visibilitychange', visibility);
      reset();
    };
  }, [enabled, gazeX, gazeY, headX, headY, headRotate, smile, leftBrow, rightBrow, winkControls]);

  useEffect(() => {
    if (!enabled) return;
    let nextBlink;
    let reopen;
    const stop = () => {
      clearTimeout(nextBlink);
      clearTimeout(reopen);
    };
    const schedule = () => {
      nextBlink = setTimeout(() => {
        if (winkRunning.current) {
          schedule();
          return;
        }
        setBlinking(true);
        reopen = setTimeout(() => {
          setBlinking(false);
          schedule();
        }, 180);
      }, 4200 + Math.random() * 1800);
    };
    const visibility = () => {
      stop();
      setBlinking(false);
      if (!document.hidden) schedule();
    };
    if (!document.hidden) schedule();
    document.addEventListener('visibilitychange', visibility);
    return () => {
      stop();
      document.removeEventListener('visibilitychange', visibility);
    };
  }, [enabled]);

  const wink = async () => {
    if (!enabled || document.hidden || winkRunning.current) return;
    winkRunning.current = true;
    setBlinking(false);
    try {
      await winkControls.start({
        scaleY: [1, 0.04, 0.04, 1],
        transition: { duration: 0.28, times: [0, 0.35, 0.6, 1], ease: 'easeInOut' },
      });
    } finally {
      winkRunning.current = false;
    }
  };

  return (
    <button
      type="button"
      className="portrait-interaction"
      aria-label={reducedMotion ? 'Akwasi portrait — animations disabled by reduced motion' : 'Make Akwasi wink'}
      disabled={reducedMotion}
      onClick={wink}
    >
    <Motion.svg
      ref={svgRef}
      className="animated-portrait"
      viewBox={artwork.viewBox}
      role="img"
      aria-labelledby={`${id}-title`}
      initial={reducedMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.24, ease: 'easeOut' }}
    >
      <title id={`${id}-title`}>Illustrated portrait of Akwasi Fosuhene</title>
      <defs>
        {eyes.map(({ side, opening }) => (
          <clipPath id={`${id}-${side}`} key={side}>
            <path d={opening} />
          </clipPath>
        ))}
      </defs>
      <Motion.g
        className="animated-portrait__head"
        style={{ x: headX, y: headY, rotate: headRotate }}
      >
        {artwork.groups.map((group) => (
          <g key={group.name} data-layer={group.name}>
            {group.name === '08 - Lips' ? (
              <>
                <Motion.g data-expression="neutral" style={{ opacity: neutralMouth }}>
                  {lipPaths.map((shape) => <Shape key={shape.name} shape={shape} />)}
                </Motion.g>
                <Motion.g data-expression="smile" style={{ opacity: smile }}>
                  {lipPaths.map((shape) => (
                    <Shape key={shape.name} shape={{ ...shape, name: `${shape.name} - smile`, d: smileContours[shape.name] }} />
                  ))}
                </Motion.g>
              </>
            ) : group.name !== '05 - Eyes' ? group.paths.map((shape) => (
              group.name === '04 - Brows' ? (
                <Motion.g
                  key={shape.name}
                  data-expression={shape.name === 'Left eyebrow' ? 'left-brow' : 'right-brow'}
                  style={{ y: shape.name === 'Left eyebrow' ? leftBrow : rightBrow }}
                >
                  <Shape shape={shape} />
                </Motion.g>
              ) : <Shape key={shape.name} shape={shape} />
            )) : (
              <>
                <g className={`animated-portrait__eyes${enabled && blinking ? ' animated-portrait__eyes--blink' : ''}`}>
                  {eyes.map(({ side }) => (
                    <Motion.g
                      key={side}
                      className="animated-portrait__eye"
                      data-eye={side}
                      animate={side === 'Right' ? winkControls : undefined}
                    >
                      {eyePaths.filter((shape) => shape.name.startsWith(side) && shape.name.includes('lid')).map((shape) => (
                        <Shape key={shape.name} shape={shape} />
                      ))}
                      <g clipPath={`url(#${id}-${side})`}>
                        <Motion.g className="animated-portrait__gaze" style={{ x: gazeX, y: gazeY }}>
                          {eyePaths.filter((shape) => shape.name.startsWith(side) && /iris|catchlight/.test(shape.name)).map((shape) => (
                            <Shape key={shape.name} shape={shape} />
                          ))}
                        </Motion.g>
                      </g>
                    </Motion.g>
                  ))}
                </g>
                {eyePaths.filter((shape) => shape.name.includes('under-eye')).map((shape) => (
                  <Shape key={shape.name} shape={shape} />
                ))}
              </>
            )}
          </g>
        ))}
      </Motion.g>
    </Motion.svg>
    </button>
  );
}
