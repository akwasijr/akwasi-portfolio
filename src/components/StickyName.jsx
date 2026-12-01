import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1];

/**
 * Persistent wordmark pinned to the top-left.
 *
 * On the home scroll it stays hidden while the oversized hero name is on
 * screen, then fades in once that name scrolls away — so the name is always
 * present, never duplicated. Inside a page overlay it is shown immediately
 * and doubles as the way back home.
 */
export default function StickyName({ pinned = false, onHome }) {
  const [scrolledPast, setScrolledPast] = useState(false);

  useEffect(() => {
    if (pinned) return undefined;

    const scroller = document.querySelector('.scroll-container');
    if (!scroller) return undefined;

    const onScroll = () => {
      setScrolledPast(scroller.scrollTop > window.innerHeight * 0.6);
    };
    onScroll();
    scroller.addEventListener('scroll', onScroll, { passive: true });
    return () => scroller.removeEventListener('scroll', onScroll);
  }, [pinned]);

  const visible = pinned || scrolledPast;

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          className="sticky-name"
          onClick={onHome}
          aria-label="Akwasi Fosuhene — back to top"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.45, ease }}
        >
          Akwasi Fosuhene
        </motion.button>
      )}
    </AnimatePresence>
  );
}
