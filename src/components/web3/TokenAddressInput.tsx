import { Input } from '@headlessui/react';
import clsx from 'clsx';
import { Address } from 'viem';
import { isAddress } from './../../helpers/addresses';
import { ProtocolToken } from './../../types/token';

type TokenAddressInputProps = {
  token: ProtocolToken | null;
  tokenAddress: string;
  showLoader: boolean;
  showNotFound: boolean;
  disabled?: boolean;
  name?: string;
  onChangeAddress: (value: string | Address) => void;
};
export const TokenAddressInput = ({
  token,
  tokenAddress,
  showLoader,
  showNotFound,
  name,
  disabled = false,
  onChangeAddress,
}: TokenAddressInputProps) => {
  return (
    <div className="flex w-full flex-col gap-4">
      <div
        className={clsx([
          'yieldzcc-input-wrapper flex w-full flex-row dark:border-yieldz-dark-300 dark:bg-yieldz-dark-400 dark:text-yieldz-light-500/80 dark:focus-within:border-yieldz-dark-300 dark:focus-within:outline-yieldz-dark-300',
          disabled && 'opacity-30',
          // hasError &&
          //   'outline outline-1 outline-red-700 focus-within:outline-red-700 focus:outline-red-700',
        ])}
      >
        <Input
          {...(name ? { name } : {})}
          placeholder="0x..."
          disabled={disabled}
          type="text"
          autoComplete="off"
          value={tokenAddress}
          onKeyDown={(event) => {
            if (event && ['ArrowUp', 'ArrowDown'].includes(event.key))
              event.preventDefault();
          }}
          onChange={(event) => {
            event.stopPropagation();
            onChangeAddress(event.target.value);
          }}
          className="yieldzcc-input w-full px-2 py-1 text-left text-xl leading-10 dark:placeholder:text-yieldz-light-500/40"
        />
      </div>
      {tokenAddress && isAddress(tokenAddress) ? (
        <div>
          {showLoader || !token ? (
            <div className="flex flex-row justify-start gap-4 px-4 py-2">
              <span className="loading loading-spinner loading-sm"></span>{' '}
              Loading infos
            </div>
          ) : showNotFound ? (
            <span className="flex flex-row items-center gap-4 px-4 py-2">
              Token not found
            </span>
          ) : (
            <span className="flex flex-row items-center gap-4 px-4 py-2">
              {token.imageUrl ? (
                <img
                  alt="yada"
                  src={token.imageUrl}
                  width={36}
                  height={36}
                  className="rounded-full"
                />
              ) : (
                <span className="flex size-9 flex-row items-center justify-center rounded-full bg-yieldz-500 text-yieldz-light-500 dark:bg-yieldz-contrast-500 dark:text-yieldz-500">
                  {token.symbol && token.symbol[0]}
                </span>
              )}
              <span className="text-lg font-bold">
                {token.symbol} (Name: {token.name})
              </span>
            </span>
          )}
        </div>
      ) : (
        tokenAddress &&
        tokenAddress.length > 30 &&
        !isAddress(tokenAddress) && (
          <span className="flex flex-row items-center gap-4 px-4 py-2">
            Address is invalid
          </span>
        )
      )}
    </div>
  );
};
