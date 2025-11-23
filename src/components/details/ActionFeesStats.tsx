import { Address } from 'viem';
import { Tile } from '../layout/tile';
import { toReadableNumber } from './../../helpers/numbers';
import { useProtocolActionFees } from './../../hooks/useProtocolActionFees';

type ActionFeesStatsProps = {
  address: Address;
  chainId: number;
};
export const ActionFeesStats = ({ address, chainId }: ActionFeesStatsProps) => {
  const { data, isLoading } = useProtocolActionFees({ address, chainId });
  return (
    <Tile className="grid grid-cols-9 gap-4">
      <span className="col-span-9 text-2xl font-bold">Action Fees</span>
      <div className="col-span-3 flex flex-col rounded-lg bg-[#242424] p-4">
        <span className="text-xs opacity-50">Deposit</span>
        {!data || isLoading ? (
          <span className="loading loading-spinner loading-xs"></span>
        ) : (
          <span className="font-mono text-2xl">
            {toReadableNumber(data.depositFee, 2)}%
          </span>
        )}
      </div>
      <div className="col-span-3 flex flex-col rounded-lg bg-[#242424] p-4">
        <span className="text-xs opacity-50">Withdraw</span>
        {!data || isLoading ? (
          <span className="loading loading-spinner loading-xs"></span>
        ) : (
          <span className="font-mono text-2xl">
            {toReadableNumber(data?.withdrawFee, 2)}%
          </span>
        )}
      </div>
      <div className="col-span-3 flex flex-col rounded-lg bg-[#242424] p-4">
        <span className="text-xs opacity-50">Restake</span>
        {!data || isLoading ? (
          <span className="loading loading-spinner loading-xs"></span>
        ) : (
          <span className="font-mono text-2xl">
            {toReadableNumber(data?.restakeFee, 2)}%
          </span>
        )}
      </div>
    </Tile>
  );
};
