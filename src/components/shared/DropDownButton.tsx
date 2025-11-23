import { forwardRef } from 'react';

export const DropDownButton = forwardRef<HTMLButtonElement>(
  (props: any, ref: any) => (
    <button
      ref={ref}
      {...props}
      className="group relative flex w-full flex-row items-center justify-center gap-2 rounded-lg border border-gray-400 bg-gray-300 p-2 disabled:cursor-not-allowed data-[open]:border-gray-400 data-[open]:bg-gray-300 data-[open]:outline data-[open]:outline-1 data-[open]:outline-gray-600 dark:border-yieldz-dark-300 dark:bg-yieldz-dark-400 dark:text-yieldz-light-500/80 dark:hover:border-yieldz-200/20 dark:hover:bg-yieldz-200/20 dark:data-[open]:border-yieldz-200/20 dark:data-[open]:bg-yieldz-200/20"
    />
  ),
);

DropDownButton.displayName = 'DropDownButton';
