import { Address } from 'viem';
import { Tile } from '../layout/tile';
import { useProtocolTimeLock } from './../../hooks/useProtocolTimeLock';

type TimeLockStatsProps = {
  address: Address;
  chainId: number;
};
export const TimeLockStats = ({ address, chainId }: TimeLockStatsProps) => {
  const { data, isLoading } = useProtocolTimeLock({ address, chainId });
  return (
    <Tile className="flex flex-col gap-4">
      <span className="text-2xl font-bold">Lock Period</span>
      <div className="flex flex-col rounded-lg bg-[#242424] p-4">
        <span className="text-xs opacity-50">Days</span>
        {!data || isLoading ? (
          <span className="loading loading-spinner loading-xs"></span>
        ) : (
          <span className="font-mono text-2xl">{Number(data) / 86400}</span>
        )}
      </div>
    </Tile>
  );
};
