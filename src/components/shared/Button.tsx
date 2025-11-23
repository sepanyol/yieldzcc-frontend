import clsx from 'clsx';
import {
  ButtonHTMLAttributes,
  DetailedHTMLProps,
  PropsWithChildren,
} from 'react';

type ButtonProps = DetailedHTMLProps<
  ButtonHTMLAttributes<HTMLButtonElement>,
  HTMLButtonElement
> &
  PropsWithChildren;

export const Button = ({ children, ...props }: ButtonProps) => {
  //  border-green-500/70 bg-green-500/40
  return (
    <button
      {...props}
      className={clsx([
        'border-yieldz-600 bg-yieldz-400 hover:bg-yieldz-600 dark:bg-yieldz-dark-600 dark:border-yieldz-dark-300 dark:hover:bg-yieldz-dark-300 text-yieldz-light-500 h-auto min-h-8 rounded-lg border px-4 py-1 disabled:cursor-not-allowed disabled:opacity-50',
        props.className,
      ])}
    >
      {children}
    </button>
  );
};
