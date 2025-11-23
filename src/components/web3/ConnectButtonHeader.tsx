import { Popover, PopoverButton, PopoverPanel } from '@headlessui/react';
import { ConnectKitButton } from 'connectkit';
import { FaAngleDown, FaPen, FaWallet } from 'react-icons/fa';
import { MdOutlineExitToApp } from 'react-icons/md';
import { useDisconnect } from 'wagmi';
import { Button } from '../shared/Button';
import { CustomChainIcon } from './CustomChainIcon';

type ConnectButtonProps = {
  label?: string;
};
export const ConnectButtonHeader = ({
  label = 'Connect Wallet',
}: ConnectButtonProps) => {
  const { disconnect } = useDisconnect();
  return (
    <ConnectKitButton.Custom>
      {({ isConnected, isConnecting, show, chain, truncatedAddress }) => {
        return !isConnected ? (
          <Button
            type="button"
            className="flex flex-row items-center gap-2 !py-3 sm:!py-2"
            onClick={show}
          >
            {isConnecting ? (
              <>
                <span className="loading loading-spinner loading-xs"></span>
              </>
            ) : (
              <>
                <FaWallet />
                <span className="hidden sm:inline-block">{label}</span>
              </>
            )}
          </Button>
        ) : (
          <Popover>
            <PopoverButton
              as={Button}
              className="group flex flex-row items-center gap-2 !py-3 focus:outline-none data-[open]:bg-yieldz-600 dark:data-[open]:bg-yieldz-dark-300"
            >
              <FaWallet />
              <FaAngleDown className="group-data-[open]:rotate-180" />
            </PopoverButton>
            <PopoverPanel
              transition
              anchor="bottom"
              className="z-10 divide-y divide-yieldz-400 rounded-lg bg-yieldz-500 text-sm/6 transition duration-200 ease-in-out [--anchor-gap:4px] [--anchor-padding:16px] data-[closed]:-translate-y-1 data-[closed]:opacity-0 dark:divide-yieldz-dark-400 dark:bg-yieldz-dark-300"
            >
              <div className="p-3 pr-16">
                <div className="block rounded-lg px-3 py-2 transition">
                  <p className="font-semibold text-yieldz-0">Wallet address</p>
                  <p className="font-mono text-base text-yieldz-0/70">
                    {truncatedAddress}
                  </p>
                </div>
                <div className="block rounded-lg px-3 py-2 transition">
                  <p className="flex flex-row items-center gap-4 font-semibold text-yieldz-0">
                    <span>Current Network</span>
                    <FaPen
                      className="cursor-pointer text-yieldz-0"
                      onClick={show}
                    />
                  </p>
                  <p className="flex w-full flex-row items-center gap-2 pt-2 text-yieldz-0/70">
                    {chain && <CustomChainIcon chain={chain} />}
                    {chain && chain.name}
                  </p>
                </div>
              </div>
              <div className="p-3">
                <div className="block w-full rounded-lg px-3 py-2 transition hover:bg-yieldz-400/50 dark:hover:bg-yieldz-dark-600/50">
                  <span
                    className="flex cursor-pointer flex-row items-center justify-end gap-2 font-semibold text-yieldz-0"
                    onClick={() => disconnect()}
                  >
                    Disconnect <MdOutlineExitToApp className="size-5" />
                  </span>
                </div>
              </div>
            </PopoverPanel>
          </Popover>
        );
      }}
    </ConnectKitButton.Custom>
  );
};
