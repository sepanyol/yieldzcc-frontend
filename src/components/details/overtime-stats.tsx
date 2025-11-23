import { useCallback, useEffect } from 'react';
import { toast } from 'react-toastify';
import { useBlock } from 'wagmi';
import { Tile } from '../layout/tile';
import { Countdown } from '../shared/Countdown';
import { toReadableNumber } from './../../helpers/numbers';
import { useAccount } from './../../hooks/useAccount';
import { useClaimRewards } from './../../hooks/useClaimRewards';
import { useProtocolDetails } from './../../hooks/useProtocolDetails';
import { useProtocolOverTimeLock } from './../../hooks/useProtocolOverTimeLock';
import {
  ActionTypes,
  useDetailsStateContext,
} from './../../state/details/DetailsStateProvider';

export const DetailsOverTimeStats = () => {
  const { isConnected, address } = useAccount();
  const { state, dispatch } = useDetailsStateContext();

  const {
    onchain: { refetch: refetchOnChain },
  } = useProtocolDetails();

  const { data: dataOverTimeLock } = useProtocolOverTimeLock({
    address: state.protocol?.address!,
    chainId: state.protocol?.chainId!,
    enabled: true,
  });

  const { data: dataBlock } = useBlock();

  // claim
  const claim = useClaimRewards({
    address: state.protocol?.address!,
    chainId: state.protocol?.chainId!,
    receiver: address!,
    enabled: Boolean(
      state.walletRewards && state.walletRewards > 0n && state.protocol,
    ),
  });

  const handleClaim = useCallback(() => {
    claim.write && claim.write();
  }, [claim.write]);

  useEffect(() => {
    if (claim.execution.isSuccess) {
      toast.success('🚀 successfully claimed');
      refetchOnChain && refetchOnChain();
      dispatch({ type: ActionTypes.ReloadWalletData });
    }
  }, [claim.execution.isSuccess]);

  if (!state.protocol) return <></>;

  return (
    <div className="grid grid-cols-8 gap-8">
      <Tile className="col-span-8 flex flex-col gap-2 md:col-span-4">
        <span className="w-full text-xs">
          Unclaimed {state.protocol.rewardToken.symbol}
        </span>
        <span className="text-3xl">
          {toReadableNumber(
            state.walletRewards,
            state.protocol.rewardToken.decimals,
            { compact: true },
          )}
        </span>
        <button
          onClick={handleClaim}
          disabled={
            !isConnected ||
            state.walletRewards === 0n ||
            claim.execution.isPending
          }
          className="mt-2 h-auto w-full rounded-lg border border-green-500/70 bg-green-500/40 p-2 text-lg hover:bg-green-500/50 disabled:cursor-no-drop disabled:opacity-50 disabled:hover:bg-green-500/40"
        >
          {claim.execution.isPending && <span>Open wallet to confirm...</span>}

          {!claim.execution.isPending && (
            <span>Claim {state.protocol.rewardToken.symbol}</span>
          )}
        </button>
      </Tile>

      <Tile className="col-span-8 flex flex-col gap-2 md:col-span-4">
        <span className="w-full text-xs">Reward distribution ends in</span>
        <span className="text-3xl">
          {dataBlock && dataOverTimeLock && (
            <Countdown
              tsNow={Number(dataBlock?.timestamp) * 1000}
              tsEnd={dataOverTimeLock.timeEnd * 1000}
              full={true}
            />
          )}
        </span>
      </Tile>

      <Tile className="col-span-4 flex flex-col gap-2 md:col-span-2">
        <span className="w-full text-xs">
          Your staked {state.protocol.stakingToken.symbol}
        </span>
        <span className="text-3xl">
          {toReadableNumber(
            state.walletStaked,
            state.protocol.stakingToken.decimals,
            { compact: true },
          )}
        </span>
      </Tile>
      <Tile className="col-span-4 flex flex-col gap-2 md:col-span-2">
        <span className="w-full text-xs">
          Your earned {state.protocol.rewardToken.symbol}
        </span>
        <span className="text-3xl">
          {toReadableNumber(
            state.walletEarned,
            state.protocol.rewardToken.decimals,
            { compact: true },
          )}
        </span>
      </Tile>
    </div>
  );
};
