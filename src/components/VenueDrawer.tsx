import { AnimatePresence, motion } from 'framer-motion';
import { MapPin, X } from 'lucide-react';
import { useEffect } from 'react';
import type { Campus } from '../data/scheduleData';
import { getVenueDirections } from '../data/venueDirections';

interface VenueDrawerProps {
  venue: string | null;
  campus: Campus;
  onClose: () => void;
}

export function VenueDrawer({ venue, campus, onClose }: VenueDrawerProps) {
  const route = venue ? getVenueDirections(venue, campus) : null;
  const isOpen = Boolean(venue && route);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && route && (
        <>
          <motion.button
            type="button"
            className="drawer-backdrop"
            aria-label="Close directions"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="venue-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="venue-drawer-title"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
          >
            <div className="drawer-handle" aria-hidden="true" />

            <div className="drawer-header">
              <div className="drawer-title-group">
                <MapPin size={20} className="drawer-icon" aria-hidden="true" />
                <div>
                  <h2 id="venue-drawer-title" className="drawer-title">
                    {route.name}
                  </h2>
                  <p className="drawer-landmark">{route.landmark}</p>
                </div>
              </div>
              <button
                type="button"
                className="drawer-close"
                onClick={onClose}
                aria-label="Close directions panel"
              >
                <X size={20} />
              </button>
            </div>

            <div className="drawer-body">
              <p className="meta-label">Walking directions</p>
              <ol className="directions-list">
                {route.steps.map((step, i) => (
                  <li key={i} className="direction-step">
                    <span className="step-number mono">{String(i + 1).padStart(2, '0')}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
