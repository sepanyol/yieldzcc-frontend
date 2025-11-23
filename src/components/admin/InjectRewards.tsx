import { useCallback, useEffect } from 'react';
import { FaCircleInfo } from 'react-icons/fa6';
import { toast } from 'react-toastify';
import { Tile } from '../layout/tile';
import { Button } from '../shared/Button';
import { TokenAmountInput } from '../web3/TokenAmountInput';
import { toReadableNumber } from './../../helpers/numbers';
import { useAccount } from './../../hooks/useAccount';
import { useInjectRewards } from './../../hooks/useInjectRewards';
import { useProtocolDetailsWalletData } from './../../hooks/useProtocolDetailsWalletData';
import {
  ActionTypes,
  useAdminStateContext,
} from './../../state/admin/AdminStateProvider';
import {
  ActionTypes as ActionTypesDetails,
  useDetailsStateContext,
} from './../../state/details/DetailsStateProvider';

export const AdminInjectRewardsComponent = () => {
  const { address, chainId } = useAccount();

  const {
    state: { isEnabled, protocol, staked, walletBalanceRewardToken },
    dispatch: dispatchDetails,
  } = useDetailsStateContext();

  useProtocolDetailsWalletData();

  const {
    state: {
      amountEntered,
      amountEnteredAsBigInt,
      errorAmountEnteredSucceedsBalance,
    },
    dispatch,
  } = useAdminStateContext();

  const inject = useInjectRewards({
    address: protocol?.address!,
    amount: amountEnteredAsBigInt,
    chainId: Number(chainId),
    token: protocol?.rewardToken.address!,
    seeder: address!,
  });

  const handleInject = useCallback(() => {
    inject.initiate && inject.initiate();
  }, [inject.initiate]);

  useEffect(() => {
    dispatch({
      type: ActionTypes.UpdateMaxAmount,
      payload: walletBalanceRewardToken,
    });
  }, [walletBalanceRewardToken]);

  useEffect(() => {
    if (inject.execute.execution.isSuccess) {
      toast.success(`👍 Rewards given`);
      dispatch({ type: ActionTypes.ResetAmount });
      dispatchDetails({ type: ActionTypesDetails.ReloadWalletData });
      inject.reset();
    }
  }, [inject.execute.execution.isSuccess]);

  return (
    <Tile className="flex flex-col gap-4">
      <span className="text-2xl font-bold">Give Rewards</span>
      {!isEnabled && (
        <div className="flex w-full flex-row items-start gap-4 rounded-lg border border-blue-300/60 bg-blue-200/60 p-4 text-blue-800">
          <span className="flex-shrink-0">
            <FaCircleInfo className="h-6 w-6" />
          </span>
          <span className="flex-grow">Enable protocol to reward stakers</span>
        </div>
      )}
      {Boolean(isEnabled && staked === 0n) && (
        <div className="flex w-full flex-row items-start gap-4 rounded-lg border border-blue-300/60 bg-blue-200/60 p-4 text-blue-800">
          <span className="flex-shrink-0">
            <FaCircleInfo className="h-6 w-6" />
          </span>
          <span className="flex-grow">
            Stakers needed in order to give rewards
          </span>
        </div>
      )}
      <div className="flex flex-col">
        <TokenAmountInput
          amount={amountEntered}
          amountAvailable={toReadableNumber(
            walletBalanceRewardToken || 0,
            protocol ? protocol.rewardToken.decimals : 18,
          )}
          disabled={
            !isEnabled || walletBalanceRewardToken === 0n || staked === 0n
          }
          tokenSymbol={protocol?.rewardToken.symbol || ''}
          onChangeAmount={(amount) => {
            dispatch({
              type: ActionTypes.UpdateAmount,
              payload: {
                value: amount,
                decimals: protocol ? protocol.rewardToken.decimals : 0,
              },
            });
          }}
          onClickMaxAmount={() => {
            protocol &&
              dispatch({
                type: ActionTypes.UseMaxAmount,
                payload: protocol ? protocol.rewardToken.decimals : 0,
              });
          }}
          hasError={Boolean(errorAmountEnteredSucceedsBalance)}
          balanceLabel="Available:"
        />
        {errorAmountEnteredSucceedsBalance && (
          <span className="px-2 text-sm text-red-500">
            Insufficient amount of reward tokens
          </span>
        )}
      </div>
      <Button
        className="!p-2 text-lg"
        disabled={
          walletBalanceRewardToken === 0n ||
          errorAmountEnteredSucceedsBalance ||
          !Boolean(amountEntered)
        }
        onClick={() => handleInject()}
      >
        {inject.approval.execution.isPending && (
          <span>Open wallet to confirm approval...</span>
        )}
        {inject.approval.execution.isSuccess &&
          (inject.allowance.isPending || inject.allowance.isFetching) && (
            <span>Wait for transaction...</span>
          )}
        {inject.execute.execution.isPending && (
          <span>Open wallet to confirm inject...</span>
        )}
        {!inject.allowance.isPending &&
          !inject.approval.execution.isPending &&
          !inject.approval.execution.isSuccess &&
          !inject.execute.execution.isPending &&
          !inject.execute.execution.isSuccess && <span>Give Rewards</span>}
      </Button>
    </Tile>
  );
};
