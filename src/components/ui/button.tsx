import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-all duration-200 ease-[cubic-bezier(0.2,0.8,0.2,1)] disabled:pointer-events-none disabled:opacity-50 active:translate-y-px [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        signal:
          'bg-signal text-white shadow-[0_10px_24px_-14px_var(--color-signal)] hover:bg-signal-dark hover:shadow-[0_14px_30px_-14px_var(--color-signal-dark)]',
        ink: 'bg-ink text-salt hover:bg-[oklch(0.18_0.04_218)]',
        outline:
          'border border-ink/25 text-ink bg-transparent hover:border-ink/60 hover:bg-ink/[0.04]',
        ondark:
          'border border-white/30 text-salt bg-white/[0.06] backdrop-blur-md hover:bg-white/15 hover:border-white/55',
        quiet: 'text-ink hover:text-signal px-0',
      },
      size: {
        sm: 'h-10 px-4 text-[0.9rem]',
        md: 'h-12 px-6 text-[0.98rem]',
        lg: 'h-14 px-8 text-[1.05rem]',
        icon: 'size-11',
      },
    },
    defaultVariants: {
      variant: 'signal',
      size: 'md',
    },
  },
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : 'button';
  return <Comp className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}

export { Button, buttonVariants };
