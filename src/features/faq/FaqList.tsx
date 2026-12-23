import * as React from 'react';
import * as Accordion from '@radix-ui/react-accordion';
import { Plus } from 'lucide-react';

type Item = { q: string; a: string };

export default function FaqList({ items }: { items: Item[] }) {
  return (
    <Accordion.Root type="single" collapsible className="border-t border-line">
      {items.map((item, index) => (
        <Accordion.Item key={item.q} value={`item-${index}`} className="border-b border-line">
          <Accordion.Header>
            <Accordion.Trigger className="group flex w-full items-start justify-between gap-6 py-5 text-left transition-colors hover:text-signal md:py-6">
              <span className="font-sans text-[1.02rem] font-semibold leading-snug text-current md:text-[1.1rem]">
                {item.q}
              </span>
              <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full border border-ink/20 text-ink transition-colors group-hover:border-signal group-hover:text-signal group-data-[state=open]:border-signal group-data-[state=open]:bg-signal group-data-[state=open]:text-white">
                <Plus
                  className="size-4 transition-transform duration-300 group-data-[state=open]:rotate-45"
                  aria-hidden="true"
                />
              </span>
            </Accordion.Trigger>
          </Accordion.Header>
          {/* forceMount keeps every answer in the HTML, so search engines can read it while closed. */}
          <Accordion.Content
            forceMount
            className="overflow-hidden data-[state=closed]:hidden data-[state=open]:animate-[accordion-down_260ms_cubic-bezier(0.2,0.8,0.2,1)]"
          >
            <p className="max-w-2xl pb-6 pr-10 text-[1rem] leading-relaxed text-ink-soft">{item.a}</p>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
