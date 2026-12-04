import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '../data/storeConfig';

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="divide-y divide-linen border-y border-linen">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="py-1">
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              aria-controls={`${item.id}-panel`}
              className="w-full py-5 flex items-center justify-between gap-6 text-left group cursor-pointer"
            >
              <span className="font-display text-xl sm:text-2xl font-medium text-forest group-hover:text-sage transition-colors">
                {item.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-forest shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div id={`${item.id}-panel`} className="pb-5 pr-8 text-sm sm:text-base text-muted leading-relaxed">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
