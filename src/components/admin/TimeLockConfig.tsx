import { Address } from 'viem';
import { useProtocolTimeLock } from './../../hooks/useProtocolTimeLock';
import { Tile } from './../layout/tile';
import { AmountInput } from './../web3/AmountInput';

type TimeLockConfigProps = {
  address: Address;
  chainId: number;
};
export const TimeLockConfig = ({ address, chainId }: TimeLockConfigProps) => {
  const { data } = useProtocolTimeLock({ address, chainId });
  return (
    <Tile className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <span className="px-2 text-xl">Lock Period (in days)</span>
        <AmountInput
          disabled={true}
          amount={'' + Number(data) / 86400}
          onChangeAmount={() => {}}
        />
      </div>
    </Tile>
  );
};
