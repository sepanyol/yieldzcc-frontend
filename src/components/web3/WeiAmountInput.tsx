import { Input } from '@headlessui/react';
import clsx from 'clsx';
import { useState } from 'react';
import { MdCheckBox, MdOutlineCheckBoxOutlineBlank } from 'react-icons/md';

type WeiAmountInputProps = {
  amount: string;
  disabled?: boolean;
  onChangeAmount: (amount: string) => void;
};
export const WeiAmountInput = ({
  amount,
  onChangeAmount,
  disabled = false,
}: WeiAmountInputProps) => {
  const formatting = [
    {
      label: 'Wei',
      decimals: 18,
    },
    {
      label: 'Gwei',
      decimals: 9,
    },
    {
      label: 'Normal',
      decimals: 0,
    },
  ];

  const [formatKey, setFormatKey] = useState(0);

  return (
    <div className="-mt-6 flex flex-col gap-2">
      <div className="flex flex-row justify-end px-2">
        <ul className="flex flex-row gap-3 dark:text-yieldz-light-500/40">
          {formatting.map(({ label }, i) => (
            <li
              key={i}
              className="flex cursor-pointer flex-row gap-1 text-xs"
              onClick={() => setFormatKey(i)}
            >
              {formatKey === i ? (
                <MdCheckBox className="size-4" />
              ) : (
                <MdOutlineCheckBoxOutlineBlank className="size-4" />
              )}{' '}
              {label}
            </li>
          ))}
        </ul>
      </div>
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
      <div className="px-2 text-sm opacity-70 dark:opacity-50">
        Amount
        {formatting[formatKey].decimals > 0
          ? ` in ${formatting[formatKey].label}`
          : ``}
        :{' '}
        {formatting[formatKey].decimals
          ? (
              Number(amount) /
              10 ** formatting[formatKey].decimals
            ).toLocaleString('en', {
              maximumFractionDigits: formatting[formatKey].decimals,
            })
          : amount
            ? amount
            : 0}
      </div>
    </div>
  );
};
