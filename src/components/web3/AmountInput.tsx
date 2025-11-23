import { Input } from '@headlessui/react';
import clsx from 'clsx';

type AmountInputProps = {
  amount: string;
  disabled?: boolean;
  max?: number;
  min?: number;
  onChangeAmount: (amount: string) => void;
};

export const AmountInput = ({
  amount,
  onChangeAmount,
  max,
  min,
  disabled = false,
}: AmountInputProps) => {
  return (
    <div className="flex flex-col gap-2">
      <div
        className={clsx([
          'yieldzcc-input-wrapper flex w-full flex-row dark:border-yieldz-dark-300 dark:bg-yieldz-dark-400 dark:text-yieldz-light-500/80 dark:focus-within:border-yieldz-dark-300 dark:focus-within:outline-yieldz-dark-300',
          disabled && 'opacity-30',
        ])}
      >
        <Input
          placeholder="Enter amount"
          disabled={disabled}
          type="number"
          value={amount}
          {...(max ? { max } : {})}
          {...(min ? { min } : {})}
          onKeyDown={(event) => {
            if (event && ['ArrowUp', 'ArrowDown'].includes(event.key))
              event.preventDefault();
          }}
          onWheel={(event) => event.currentTarget.blur()}
          onChange={(event) => {
            event.stopPropagation();
            onChangeAmount(event.target.value);
          }}
          className="yieldzcc-input w-full px-2 py-1 text-left text-xl leading-10 dark:placeholder:text-yieldz-light-500/40"
        />
      </div>
    </div>
  );
};
