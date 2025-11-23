import { Input } from '@headlessui/react';
import clsx from 'clsx';
import { ReactNode } from 'react';

type TokenAmountInputProps = {
  amount: string;
  amountAvailable: string;
  tokenSymbol: string;
  disabled: boolean;
  onChangeAmount: (amount: string) => void;
  onClickMaxAmount: () => void;
  hasError: ReactNode;
  balanceLabel?: string;
};
export const TokenAmountInput = ({
  amount,
  amountAvailable,
  tokenSymbol,
  onChangeAmount,
  onClickMaxAmount,
  disabled,
  hasError,
  balanceLabel = 'Your balance:',
}: TokenAmountInputProps) => {
  return (
    <div className="flex w-full flex-col gap-1">
      <div
        className={clsx([
          'yieldzcc-input-wrapper flex w-full flex-row dark:border-yieldz-dark-300 dark:bg-yieldz-dark-400 dark:text-yieldz-light-500/80 dark:focus-within:border-yieldz-dark-300 dark:focus-within:outline-yieldz-dark-300',
          disabled && 'opacity-30',
          hasError &&
            'outline outline-red-700 focus-within:outline-red-700 focus:outline-red-700',
        ])}
      >
        <Input
          autoFocus
          placeholder="Enter amount"
          disabled={disabled}
          type="number"
          value={amount}
          onKeyDown={(event) => {
            if (event && ['ArrowUp', 'ArrowDown'].includes(event.key))
              event.preventDefault();
          }}
          onWheel={(event) => event.currentTarget.blur()}
          onChange={(event) => {
            event.stopPropagation();
            onChangeAmount(event.target.value);
          }}
          className="yieldzcc-input flex-grow px-4 py-2 text-left text-2xl leading-10 dark:placeholder:text-yieldz-light-500/40"
        />
        <button
          onClick={() => !disabled && onClickMaxAmount()}
          disabled={disabled}
          className="flex-shrink rounded-br-lg rounded-tr-lg bg-gray-400 px-4 py-2 hover:bg-gray-500 hover:text-yieldz-light-500 disabled:opacity-50 dark:bg-yieldz-dark-300 dark:hover:bg-yieldz-dark-500"
        >
          MAX
        </button>
      </div>
      <div className="px-2 text-sm opacity-70">
        {balanceLabel} {amountAvailable} {tokenSymbol}
      </div>
    </div>
  );
};
