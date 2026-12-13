import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import * as React from 'react';
import * as Dialog from '@radix-ui/react-dialog';

import { cn } from '@/lib/utils';

export type GalleryPhoto = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

type Props = {
  photos: GalleryPhoto[];
  labels: { close: string; previous: string; next: string; count: string };
};

export default function GalleryViewer({ photos, labels }: Props) {
  const [index, setIndex] = React.useState<number | null>(null);
  const isOpen = index !== null;

  React.useEffect(() => {
    const onOpen = (event: Event) => {
      const detail = (event as CustomEvent<number>).detail;
      if (typeof detail === 'number') setIndex(detail);
    };
    window.addEventListener('amed:gallery-open', onOpen);
    return () => window.removeEventListener('amed:gallery-open', onOpen);
  }, []);

  const close = React.useCallback(() => setIndex(null), []);
  const step = React.useCallback(
    (delta: number) => {
      setIndex((current) => {
        if (current === null) return current;
        return (current + delta + photos.length) % photos.length;
      });
    },
    [photos.length],
  );

  const active = index === null ? null : photos[index];

  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => (!open ? close() : undefined)}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-90 bg-abyss/92 backdrop-blur-sm" />
        <Dialog.Content
          className="fixed inset-0 z-95 flex flex-col items-center justify-center gap-4 p-4 outline-none md:p-8"
          onKeyDown={(event) => {
            if (event.key === 'ArrowRight') step(1);
            if (event.key === 'ArrowLeft') step(-1);
          }}
        >
          <Dialog.Title className="sr-only">
            {labels.count
              .replace('{n}', String(index === null ? 0 : index + 1))
              .replace('{total}', String(photos.length))}
          </Dialog.Title>
          <Dialog.Description className="sr-only">{active?.alt ?? ''}</Dialog.Description>

          <button
            type="button"
            onClick={close}
            aria-label={labels.close}
            className="absolute right-4 top-4 grid size-11 place-items-center rounded-full border border-white/25 text-salt transition-colors hover:bg-white/10 md:right-6 md:top-6"
          >
            <X className="size-5" aria-hidden="true" />
          </button>

          {active && (
            <figure className="flex max-h-full w-full max-w-5xl flex-col items-center gap-4">
              <img
                key={active.src}
                src={active.src}
                alt={active.alt}
                width={active.width}
                height={active.height}
                className="max-h-[74svh] w-auto max-w-full rounded-[1rem] object-contain shadow-float"
              />
              <figcaption className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-center text-[0.9rem] text-salt/70">
                <span className="tabular-nums text-salt/50">
                  {String((index ?? 0) + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
                </span>
                <span className="max-w-xl">{active.alt}</span>
              </figcaption>
            </figure>
          )}

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label={labels.previous}
              className={cn(
                'grid size-12 place-items-center rounded-full border border-white/25 text-salt transition-colors hover:bg-white/10',
              )}
            >
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label={labels.next}
              className="grid size-12 place-items-center rounded-full border border-white/25 text-salt transition-colors hover:bg-white/10"
            >
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
