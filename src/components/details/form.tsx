import clsx from 'clsx';
import { useCallback, useEffect } from 'react';
import { toast } from 'react-toastify';
import { useAccount } from 'wagmi';
import { Tile } from '../layout/tile';
import { Button } from '../shared/Button';
import { Countdown } from '../shared/Countdown';
import { TokenAmountInput } from '../web3/TokenAmountInput';
import { toReadableNumber } from './../../helpers/numbers';
import { useDepositTokens } from './../../hooks/useDepositTokens';
import { useProtocolGetLockOf } from './../../hooks/useProtocolGetLockOf';
import { useWithdrawTokens } from './../../hooks/useWithdrawTokens';
import {
  ActionTypes as ActionTypesDetails,
  useDetailsStateContext,
} from './../../state/details/DetailsStateProvider';
import {
  ActionTypes,
  ProtocolDetailsMode,
  useStakingFormStateContext,
} from './../../state/details/StakingFormStateProvider';
import { ProtocolType } from './../../types/protocol';
import { useSearchParams } from 'react-router';

export const StakingForm = () => {
  const [searchParams] = useSearchParams();
  const { isConnected, address } = useAccount();

  //
  // states
  //

  const { state: stateDetails, dispatch: dispatchDetails } =
    useDetailsStateContext();

  const { state: stateForm, dispatch: dispatchForm } =
    useStakingFormStateContext();

  //
  // hooks
  //

  const deposit = useDepositTokens({
    address: stateDetails.protocol?.address!,
    chainId: stateDetails.protocol?.chainId!,
    amount: stateForm.depositAmountEnteredAsBigInt,
    staker: address!,
    token: stateDetails.protocol?.stakingToken.address!,
  });

  const withdraw = useWithdrawTokens({
    address: stateDetails.protocol?.address!,
    chainId: stateDetails.protocol?.chainId!,
    amount: stateForm.withdrawAmountEnteredAsBigInt,
    staker: address!,
  });

  //
  // locks
  //
  const { data: dataGetLockOf } = useProtocolGetLockOf({
    address: stateDetails.protocol?.address!,
    chainId: stateDetails.protocol?.chainId!,
    staker: address!,
    enabled: stateDetails.protocol?.type === ProtocolType.LOCKED,
  });

  //
  // handlers
  //

  const handleDeposit = useCallback(() => {
    deposit.initiate && deposit.initiate();
  }, [deposit.initiate]);

  const handleWithdraw = useCallback(() => {
    withdraw.write && withdraw.write();
  }, [withdraw.write]);

  //
  // effects
  //

  useEffect(() => {
    searchParams &&
      searchParams.has('withdraw') &&
      dispatchForm({ type: ActionTypes.ChangeModeToWithdraw });
  }, [searchParams]);

  useEffect(() => {
    if (stateDetails.protocol)
      dispatchForm({ type: ActionTypes.DisableLoading });
  }, [stateDetails.protocol]);

  useEffect(() => {
    dispatchForm({
      type: ActionTypes.SetMaxDepositAmount,
      payload: stateDetails.walletBalanceStakingToken,
    });
  }, [stateDetails.walletBalanceStakingToken]);

  useEffect(() => {
    dispatchForm({
      type: ActionTypes.SetMaxWithdrawAmount,
      payload: stateDetails.walletStaked,
    });
  }, [stateDetails.walletStaked]);

  useEffect(() => {
    if (deposit.execute.execution.isSuccess) {
      toast.success('🤘 Deposit successful');
    }

    if (withdraw.execution.isSuccess) {
      toast.success('💸 Withdraw successful');
    }

    if (deposit.execute.execution.isSuccess || withdraw.execution.isSuccess) {
      dispatchDetails({ type: ActionTypesDetails.ReloadWalletData });
      dispatchForm({ type: ActionTypes.ResetAmountsEntered });
      deposit.reset();
      withdraw.reset();
    }
  }, [deposit.execute.execution.isSuccess, withdraw.execution.isSuccess]);

  return (
    <Tile
      data-form-type={
        stateForm.mode === ProtocolDetailsMode.WITHDRAW ? 'withdraw' : 'deposit'
      }
      className="group flex flex-col gap-4"
    >
      {stateDetails.isLoading || stateForm.isLoading ? (
        <div className="flex h-[200px] w-full flex-row items-center justify-center gap-4 py-2">
          <span className="loading loading-spinner loading-sm"></span> Loading
          Form
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 rounded-lg bg-yieldz-300 group-data-[form-type=withdraw]:bg-red-600 dark:bg-yieldz-dark-300">
            <button
              className={clsx([
                'relative flex w-full flex-row items-center justify-center gap-2 rounded-bl-lg rounded-tl-lg border border-r-0 border-yieldz-600 bg-yieldz-500 p-2 text-yieldz-light-500 dark:border-yieldz-dark-300 dark:bg-yieldz-dark-600',
                'group-data-[form-type=withdraw]:border-red-700 group-data-[form-type=withdraw]:bg-red-400',
              ])}
              onClick={() =>
                dispatchForm({ type: ActionTypes.ChangeModeToDeposit })
              }
            >
              Deposit
            </button>
            <button
              disabled={
                // no stake
                stateDetails.staked < 1n ||
                // withdraw lock
                Boolean(
                  stateDetails.protocol?.type === ProtocolType.LOCKED &&
                    dataGetLockOf &&
                    dataGetLockOf.tsRelease > dataGetLockOf.tsCurrent,
                )
              }
              className={clsx([
                'relative flex w-full flex-row items-center justify-center gap-2 rounded-br-lg rounded-tr-lg border border-l-0 border-yieldz-600 p-2 text-yieldz-light-500 dark:border-yieldz-dark-300 dark:bg-yieldz-dark-400',
                'group-data-[form-type=withdraw]:border-red-700 group-data-[form-type=withdraw]:bg-red-600',
                Boolean(
                  stateDetails.protocol?.type === ProtocolType.LOCKED &&
                    dataGetLockOf &&
                    dataGetLockOf.tsRelease > dataGetLockOf.tsCurrent,
                ) && 'cursor-not-allowed opacity-30',
              ])}
              onClick={() =>
                dispatchForm({ type: ActionTypes.ChangeModeToWithdraw })
              }
            >
              <span>
                Withdraw{' '}
                {
                  // withdraw lock
                  dataGetLockOf &&
                    dataGetLockOf.tsRelease > dataGetLockOf.tsCurrent && (
                      <Countdown
                        tsNow={dataGetLockOf.tsCurrent * 1000}
                        tsEnd={dataGetLockOf.tsRelease * 1000}
                      />
                    )
                }
              </span>
            </button>
          </div>
          {stateForm.mode == ProtocolDetailsMode.STAKE && (
            <div className="flex flex-col gap-4">
              <div>
                <TokenAmountInput
                  amount={stateForm.depositAmountEntered}
                  amountAvailable={toReadableNumber(
                    stateDetails.walletBalanceStakingToken,
                    stateDetails.protocol
                      ? stateDetails.protocol.stakingToken.decimals
                      : 18,
                  )}
                  tokenSymbol={stateDetails.protocol?.stakingToken.symbol || ''}
                  disabled={stateDetails.walletBalanceStakingToken == 0n}
                  onChangeAmount={(amount) => {
                    dispatchForm({
                      type: ActionTypes.SetDepositAmountEntered,
                      payload: {
                        value: amount,
                        decimals:
                          stateDetails.protocol?.stakingToken.decimals || 0,
                      },
                    });
                  }}
                  onClickMaxAmount={() => {
                    if (stateDetails.protocol)
                      dispatchForm({
                        type: ActionTypes.UseMaxDepositAmount,
                        payload:
                          stateDetails.protocol?.stakingToken.decimals || 0,
                      });
                  }}
                  hasError={stateForm.errorAmountEnteredSucceedsBalance}
                />
                {stateForm.errorAmountEnteredSucceedsBalance && (
                  <span className="px-2 text-sm text-red-500">
                    Insufficient balance
                  </span>
                )}
              </div>
              <Button
                className="w-full !p-2 text-lg"
                disabled={
                  stateForm.errorAmountEnteredSucceedsBalance ||
                  !Boolean(stateForm.depositAmountEntered)
                }
                onClick={() => handleDeposit()}
              >
                {isConnected ? (
                  <>
                    {stateDetails.walletBalanceStakingToken == 0n ? (
                      <span>
                        Buy{' '}
                        {stateDetails.walletStaked > 0n &&
                          stateDetails.walletBalanceStakingToken == 0n &&
                          'more '}
                        {stateDetails.protocol?.stakingToken.symbol}
                      </span>
                    ) : (
                      <>
                        {deposit.approval.execution.isPending && (
                          <span>Open wallet to confirm approval...</span>
                        )}
                        {deposit.approval.execution.isSuccess &&
                          (deposit.allowance.isPending ||
                            deposit.allowance.isFetching) && (
                            <span>Wait for transaction...</span>
                          )}
                        {deposit.execute.execution.isPending && (
                          <span>Open wallet to confirm deposit...</span>
                        )}
                        {!deposit.allowance.isPending &&
                          !deposit.approval.execution.isPending &&
                          !deposit.approval.execution.isSuccess &&
                          !deposit.execute.execution.isPending &&
                          !deposit.execute.execution.isSuccess && (
                            <span>Deposit Tokens</span>
                          )}
                      </>
                    )}
                  </>
                ) : (
                  <span>Connect wallet for deposit</span>
                )}
              </Button>
            </div>
          )}
          {stateForm.mode == ProtocolDetailsMode.WITHDRAW && (
            <div className="flex flex-col gap-4">
              <div>
                <TokenAmountInput
                  amount={stateForm.withdrawAmountEntered}
                  amountAvailable={toReadableNumber(
                    stateDetails.walletStaked,
                    stateDetails.protocol
                      ? stateDetails.protocol.stakingToken.decimals
                      : 18,
                  )}
                  tokenSymbol={stateDetails.protocol?.stakingToken.symbol || ''}
                  disabled={stateDetails.walletStaked == 0n}
                  onChangeAmount={(amount) => {
                    dispatchForm({
                      type: ActionTypes.SetWithdrawAmountEntered,
                      payload: {
                        value: amount,
                        decimals:
                          stateDetails.protocol?.stakingToken.decimals || 0,
                      },
                    });
                  }}
                  onClickMaxAmount={() => {
                    if (stateDetails.protocol)
                      dispatchForm({
                        type: ActionTypes.UseMaxWithdrawAmount,
                        payload:
                          stateDetails.protocol?.stakingToken.decimals || 0,
                      });
                  }}
                  hasError={stateForm.errorAmountEnteredSucceedsBalance}
                  balanceLabel="Available:"
                />
                {stateForm.errorAmountEnteredSucceedsBalance && (
                  <span className="px-2 text-sm text-red-500">
                    Insufficient amount of withdrawable tokens
                  </span>
                )}
              </div>
              <Button
                className="w-full !border-red-700 !bg-red-600 !p-2 text-lg hover:!bg-red-700 disabled:cursor-no-drop disabled:opacity-50 disabled:hover:bg-red-300"
                disabled={
                  stateDetails.walletStaked === 0n ||
                  !Boolean(stateForm.withdrawAmountEntered)
                }
                onClick={() => handleWithdraw()}
              >
                {isConnected ? (
                  withdraw.execution.isPending ? (
                    <span>Open wallet to confirm withdraw...</span>
                  ) : (
                    <span>Withdraw Tokens</span>
                  )
                ) : (
                  <span>Connect wallet for withdraw</span>
                )}
              </Button>
            </div>
          )}
        </>
      )}
    </Tile>
  );
};
