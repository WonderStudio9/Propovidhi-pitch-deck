'use client';

import * as Dialog from '@radix-ui/react-dialog';
import { sections } from '@/content/deck';
import { AnimatePresence, motion } from 'framer-motion';
import { easing, duration } from '@/lib/motion';

export function SectionNav({
  open,
  onClose,
  onJump,
}: {
  open: boolean;
  onClose: () => void;
  onJump: (id: string) => void;
}) {
  return (
    <Dialog.Root open={open} onOpenChange={(v) => !v && onClose()}>
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: duration.fast, ease: easing.out }}
                className="fixed inset-0 z-50 bg-protocol-black/85 backdrop-blur-xl"
              />
            </Dialog.Overlay>
            <Dialog.Content asChild>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: duration.fast, ease: easing.out }}
                className="fixed inset-0 z-50 flex items-center justify-center p-8"
              >
                <Dialog.Title className="sr-only">Table of Contents</Dialog.Title>
                <div className="w-full max-w-2xl">
                  <p className="font-mono text-xs tracking-eyebrow text-parchment-40 mb-8">
                    TABLE OF CONTENTS · PRESS T TO CLOSE
                  </p>
                  <ul className="space-y-3">
                    {sections.map((s) => (
                      <li key={s.id}>
                        <button
                          onClick={() => onJump(s.id)}
                          className="group w-full flex items-baseline gap-6 text-left py-2 border-b border-protocol-line hover:border-vidhi-gold/40 transition-colors"
                        >
                          <span className="font-mono text-xs tracking-eyebrow text-parchment-40 group-hover:text-vidhi-gold transition-colors w-8">
                            {s.n}
                          </span>
                          <span className="text-display text-2xl text-parchment-100 group-hover:text-vidhi-gold transition-colors">
                            {s.label}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
