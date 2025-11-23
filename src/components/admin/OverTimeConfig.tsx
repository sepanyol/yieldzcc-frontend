import { isBoolean, isEmpty } from 'lodash';
import { useCallback, useEffect } from 'react';
import { toast } from 'react-toastify';
import { Address } from 'viem';
import { Tile } from '../layout/tile';
import { AmountInput } from '../web3/AmountInput';
import { TokenAddressInputIntel } from '../web3/TokenAddressInputIntel';
import { WeiAmountInput } from '../web3/WeiAmountInput';
import { toReadableNumber } from './../../helpers/numbers';
import { calculateAPR, calculateAPY } from './../../helpers/staking';
import { useAccount } from './../../hooks/useAccount';
import { useAnnounceProtocolOverTime } from './../../hooks/useAnnounceProtocolOverTime';
import { useOpenProtocolOverTime } from './../../hooks/useOpenProtocolOverTime';
import { useProtocolOverTimeConfig } from './../../hooks/useProtocolOverTimeConfig';
import { usePurgeProtocolOverTime } from './../../hooks/usePurgeProtocolOverTime';
import { useStartProtocolOverTime } from './../../hooks/useStartProtocolOverTime';
import { useUpdateProtocolOverTime } from './../../hooks/useUpdateProtocolOverTime';
import { useDetailsStateContext } from './../../state/details/DetailsStateProvider';
import {
  ActionTypes,
  useOverTimeConfigFormStateContext,
} from './OverTimeConfigProvider';

export const OverTimeConfig = () => {
  const { address: addressAccount } = useAccount();
  const {
    state: { protocol, staked },
  } = useDetailsStateContext();

  const { state, dispatch } = useOverTimeConfigFormStateContext();

  const {
    data,
    refetch: refetchOverTimeConfig,
    isLoading: isLoadingOverTimeConfig,
  } = useProtocolOverTimeConfig({
    address: protocol?.address!,
    chainId: protocol?.chainId!,
  });

  const { write, execution, reset, isEnabled, isReady } =
    useUpdateProtocolOverTime({
      address: protocol?.address!,
      chainId: protocol?.chainId!,
      lockPeriod: state.lockPeriodDraft!,
      rewardToken: state.rewardTokenDraft!,
      totalRewards: state.totalRewardsDraft!,
      enabled: state.hasChanges,
    });

  // deposit & announce
  const announce = useAnnounceProtocolOverTime({
    address: protocol?.address!,
    chainId: protocol?.chainId!,
    transferAmount: data?.totalRewards!,
    transferToken: data?.rewardToken!,
    account: addressAccount!,
    enabled: !data?.getStatus.isAnnounced,
  });

  const handleAnnounce = useCallback(() => {
    announce.initiate && announce.initiate();
  }, [announce.initiate]);

  // open
  const open = useOpenProtocolOverTime({
    address: protocol?.address!,
    chainId: protocol?.chainId!,
    account: addressAccount!,
    enabled: data?.getStatus.isAnnounced && !data?.getStatus.isOpened,
  });

  const handleOpen = useCallback(() => {
    open.isEnabled && open.isReady && open.write();
  }, [open.isEnabled, open.isReady, open.write]);

  // start
  const start = useStartProtocolOverTime({
    address: protocol?.address!,
    chainId: protocol?.chainId!,
    account: addressAccount!,
    enabled: Boolean(data?.getStatus.isOpened && protocol && !!staked),
  });

  const handleStart = useCallback(() => {
    start.isEnabled && start.isReady && start.write();
  }, [start.isEnabled, start.isReady, start.write]);

  // purge
  const purge = usePurgeProtocolOverTime({
    address: protocol?.address!,
    chainId: protocol?.chainId!,
    account: addressAccount!,
    enabled: data?.getStatus.isPurgePossible,
  });

  const handlePurge = useCallback(() => {
    purge.isEnabled && purge.isReady && purge.write();
  }, [purge.isEnabled, purge.isReady, purge.write]);

  useEffect(() => {
    if (data) dispatch({ type: ActionTypes.SetOverTimeConfig, payload: data });
  }, [data]);

  useEffect(() => {
    if (!execution.isPending && execution.isSuccess) {
      dispatch({ type: ActionTypes.ApplyDraft });
      refetchOverTimeConfig && refetchOverTimeConfig();
      toast.success('👍 config updated');
      reset && reset();
    }
  }, [reset, refetchOverTimeConfig, execution.isPending, execution.isSuccess]);

  useEffect(() => {
    if (isBoolean(isLoadingOverTimeConfig))
      dispatch({
        type: isLoadingOverTimeConfig
          ? ActionTypes.EnableLoading
          : ActionTypes.DisableLoading,
      });
  }, [isLoadingOverTimeConfig]);

  // announce confirm
  useEffect(() => {
    if (announce.execute.execution.isSuccess) {
      refetchOverTimeConfig && refetchOverTimeConfig();
      toast.success('👍 announced successfully');
      announce.reset && announce.reset();
    }
  }, [
    refetchOverTimeConfig,
    announce.reset,
    announce.execute.execution.isSuccess,
  ]);

  // open confirm
  useEffect(() => {
    if (open.execution.isSuccess) {
      refetchOverTimeConfig && refetchOverTimeConfig();
      toast.success('👍 opened successfully');
      open.reset && open.reset();
    }
  }, [refetchOverTimeConfig, open.reset, open.execution.isSuccess]);

  // started onfirm
  useEffect(() => {
    if (start.execution.isSuccess) {
      refetchOverTimeConfig && refetchOverTimeConfig();
      toast.success('👍 started successfully');
      start.reset && start.reset();
    }
  }, [refetchOverTimeConfig, start.reset, start.execution.isSuccess]);

  // purged confirm
  useEffect(() => {
    if (purge.execution.isSuccess) {
      refetchOverTimeConfig && refetchOverTimeConfig();
      toast.success('👍 opened successfully');
      purge.reset && purge.reset();
    }
  }, [refetchOverTimeConfig, purge.reset, purge.execution.isSuccess]);

  // show errors
  useEffect(() => {
    if (
      purge.execution.error ||
      open.execution.error ||
      announce.approval.execution.error ||
      announce.execute.execution.error ||
      start.execution.error
    ) {
      const error = [
        purge.execution.error,
        open.execution.error,
        announce.approval.execution.error,
        announce.execute.execution.error,
        start.execution.error,
      ].find((a) => Boolean(a));

      if (error) toast.error((error as any).details);
    }
  }, [
    purge.execution.error,
    open.execution.error,
    announce.approval.execution.error,
    announce.execute.execution.error,
    start.execution.error,
  ]);

  useEffect(() => {
    return () => dispatch({ type: ActionTypes.Reset });
  }, []);
  return (
    <>
      <Tile className="flex flex-col gap-4">
        <span className="text-2xl font-bold">Metrics</span>
        <div className="flex flex-col rounded-lg bg-[#242424] p-4">
          <span className="text-sm opacity-50">
            Total {protocol?.rewardToken.symbol} rewards over time
          </span>
          <span className="font-mono text-2xl">
            {toReadableNumber(
              data?.totalRewards,
              protocol?.rewardToken.decimals,
              {
                compact: true,
              },
            )}
          </span>
        </div>
        <div className="flex flex-col rounded-lg bg-[#242424] p-4">
          <span className="text-sm opacity-50">
            Total staked {protocol?.stakingToken.symbol}
          </span>
          <span className="font-mono text-2xl">
            {toReadableNumber(staked, protocol?.stakingToken.decimals, {
              compact: true,
            })}
          </span>
        </div>
        <div className="flex flex-col rounded-lg bg-[#242424] p-4">
          <span className="text-sm opacity-50">APR / APY</span>
          <span className="font-mono text-2xl">
            {`${toReadableNumber(
              calculateAPR(data?.totalRewards!, data?.lockPeriod!, staked),
              -2,
              {
                compact: true,
              },
            )}% / ${toReadableNumber(
              calculateAPY(data?.totalRewards!, data?.lockPeriod!, staked),
              -2,
              {
                compact: true,
              },
            )}%`}
            {}
          </span>
        </div>
      </Tile>
      <Tile className="flex flex-col gap-4">
        <span className="text-2xl font-bold">Publishing Process</span>
        <div className="flex flex-row gap-4">
          <span className="pt-2 text-2xl font-bold">1.</span>
          <div className="flex w-full flex-col gap-1">
            <button
              disabled={data?.getStatus.isAnnounced}
              className="h-auto rounded-lg border border-green-500/70 bg-green-500/40 px-4 py-2 text-lg hover:bg-green-500/50 disabled:cursor-not-allowed disabled:opacity-50"
              onClick={() => handleAnnounce()}
            >
              {announce.approval.execution.isPending && (
                <span>Open wallet to confirm approval...</span>
              )}
              {announce.approval.execution.isSuccess &&
                (announce.allowance.isPending ||
                  announce.allowance.isFetching) && (
                  <span>Wait for transaction...</span>
                )}
              {announce.execute.execution.isPending && (
                <span>Open wallet to confirm deposit...</span>
              )}
              {!announce.allowance.isPending &&
                !announce.approval.execution.isPending &&
                !announce.approval.execution.isSuccess &&
                !announce.execute.execution.isPending &&
                !announce.execute.execution.isSuccess && (
                  <span>Deposit Rewards & Announce</span>
                )}
            </button>
            <span className="px-2 text-sm">
              This function transfers the desired token amount to the protocol.
              Once this is done, your protocol will be available to the public.
            </span>
          </div>
        </div>
        <div className="flex flex-row gap-4">
          <span className="pt-2 text-2xl font-bold">2.</span>
          <div className="flex w-full flex-col gap-1">
            <button
              disabled={
                open.execution.isPending ||
                data?.getStatus.isOpened ||
                !data?.getStatus.isAnnounced
              }
              className="h-auto rounded-lg border border-green-500/70 bg-green-500/40 px-4 py-2 text-lg hover:bg-green-500/50 disabled:cursor-not-allowed disabled:opacity-50"
              onClick={() => handleOpen()}
            >
              {open.execution.isPending ? (
                <span>Open wallet to confirm...</span>
              ) : (
                <span>Open For Deposit</span>
              )}
            </button>
            <span className="px-2 text-sm">
              This function opens up the protocol for stakers. If you execute
              this, stakers are allowed to deposit their tokens into the staking
              protocol.
            </span>
          </div>
        </div>
        <div className="flex flex-row gap-4">
          <span className="pt-2 text-2xl font-bold">3.</span>
          <div className="flex w-full flex-col gap-1">
            <button
              disabled={
                data?.getStatus.isStarted ||
                !data?.getStatus.isOpened ||
                !staked
              }
              className="h-auto rounded-lg border border-green-500/70 bg-green-500/40 px-4 py-2 text-lg hover:bg-green-500/50 disabled:cursor-not-allowed disabled:opacity-50"
              onClick={() => handleStart()}
            >
              {start.execution.isPending ? (
                <span>Open wallet to confirm...</span>
              ) : data?.getStatus.isOpened && !staked ? (
                <span className="flex flex-row justify-center gap-2">
                  <span className="loading loading-spinner loading-xs"></span>
                  <span>waiting for stakers</span>
                </span>
              ) : (
                <span>Start Reward Distribution</span>
              )}
            </button>
            <span className="flex flex-col gap-2 px-2 text-sm">
              <span>
                This function starts the reward distribution to the stakers. It
                can only be started when at least one staker has staked one
                token.
              </span>
            </span>
          </div>
        </div>
        <span className="text-2xl font-bold">Recovering Process</span>
        <div className="flex w-full flex-col gap-1">
          <button
            disabled={
              !data?.getStatus.isPurgePossible || purge.execution.isPending
            }
            className="h-auto rounded-lg border border-green-500/70 bg-green-500/40 px-4 py-2 text-lg hover:bg-green-500/50 disabled:cursor-not-allowed disabled:opacity-50"
            onClick={() => handlePurge()}
          >
            {purge.execution.isPending ? (
              <span>Open wallet to confirm...</span>
            ) : (
              <span>Purge protocol</span>
            )}
          </button>
          <span className="px-2 text-sm">
            This function cleans up protocol. It recovers the reward token on
            the protocol. Only possible to execute when there are no stakers
            left.
          </span>
        </div>
      </Tile>

      <Tile className="flex flex-col gap-4">
        <span className="text-2xl font-bold">Config</span>
        <div className="flex flex-col gap-2">
          <span className="px-2 text-xl">Reward Token</span>
          <TokenAddressInputIntel
            disabled={data?.getStatus.isAnnounced}
            chainId={protocol?.chainId!}
            onChangeAddress={(value) => {
              dispatch({
                type: ActionTypes.SetRewardTokenDraft,
                payload: value as Address,
              });
            }}
            tokenAddress={
              state.rewardTokenDraft && !isEmpty(state.rewardTokenDraft)
                ? state.rewardTokenDraft
                : ''
            }
          />
        </div>
        <div className="flex flex-col gap-2">
          <span className="px-2 text-xl">Reward Amount</span>
          <WeiAmountInput
            disabled={data?.getStatus.isAnnounced}
            amount={
              state.totalRewardsDraft && state.totalRewardsDraft > 0n
                ? '' + state.totalRewardsDraft
                : ''
            }
            onChangeAmount={(amount) =>
              dispatch({
                type: ActionTypes.SetTotalRewardsDraft,
                payload: BigInt(amount),
              })
            }
          />
        </div>
        <div className="flex flex-col gap-2">
          <span className="px-2 text-xl">Lock Period (in days)</span>
          <AmountInput
            disabled={data?.getStatus.isAnnounced}
            amount={
              state.lockPeriodDraft && state.lockPeriodDraft > 0n
                ? '' + Number(state.lockPeriodDraft) / 86400
                : ''
            }
            onChangeAmount={(amount) =>
              dispatch({
                type: ActionTypes.SetLockPeriodDraft,
                payload: BigInt(Number(amount) * 86400),
              })
            }
          />
        </div>
        {!data?.getStatus.isAnnounced && (
          <div className="flex flex-row justify-end gap-4">
            <button
              disabled={
                !state.hasChanges ||
                !isEnabled ||
                !isReady ||
                execution.isPending
              }
              className="h-auto rounded-lg border border-green-500/70 bg-green-500/40 px-4 py-2 text-lg hover:bg-green-500/50 disabled:cursor-not-allowed disabled:opacity-50"
              onClick={() => {
                write && write();
              }}
            >
              {execution.isPending && (
                <span>Open wallet to confirm update...</span>
              )}
              {!execution.isPending && !execution.isSuccess && (
                <span>Update</span>
              )}
            </button>
            <button
              disabled={!state.hasChanges || execution.isPending}
              className="h-auto rounded-lg border border-red-500/70 bg-red-500/40 px-4 py-2 text-lg hover:bg-red-500/50 disabled:cursor-not-allowed disabled:opacity-50"
              onClick={() => dispatch({ type: ActionTypes.ResetDraft })}
            >
              Cancel
            </button>
          </div>
        )}
      </Tile>
    </>
  );
};
