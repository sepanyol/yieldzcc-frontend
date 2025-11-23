import { ConnectKitButton } from 'connectkit';
import { Button } from '../shared/Button';
import { FaWallet } from 'react-icons/fa';

type ConnectButtonProps = {
  label?: string;
};
export const ConnectButton = ({
  label = 'Connect Wallet',
}: ConnectButtonProps) => {
  return (
    <ConnectKitButton.Custom>
      {({ isConnected, show, truncatedAddress }) => {
        return (
          <Button type="button" className="!py-2" onClick={show}>
            <span className="inline-block sm:hidden">
              <FaWallet />
            </span>
            <span className="hidden sm:inline-block">
              {isConnected ? truncatedAddress : label}
            </span>
          </Button>
        );
      }}
    </ConnectKitButton.Custom>
  );
};
