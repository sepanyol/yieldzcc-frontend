import { isEmpty } from 'lodash';
import { useEffect } from 'react';
import { Address } from 'viem';
import { AmountInput } from './../../../components/web3/AmountInput';
import { TokenAddressInputIntel } from './../../../components/web3/TokenAddressInputIntel';
import { WeiAmountInput } from './../../../components/web3/WeiAmountInput';
import {
  ActionTypes,
  useCreateCustomizationOverTimeFormStateContext,
} from './OverTimeProvider';

type CreateCustomizationOverTimeProps = {
  chainId: number;
  onReadyEvent: (data: string | null) => void;
};

export const CreateCustomizationOverTime = ({
  chainId,
  onReadyEvent,
}: CreateCustomizationOverTimeProps) => {
  const { state, dispatch } = useCreateCustomizationOverTimeFormStateContext();

  useEffect(() => {
    onReadyEvent(state.isReady && state.byteData ? state.byteData : null);
  }, [state.isReady, state.byteData]);

  useEffect(() => {
    return () => dispatch({ type: ActionTypes.Reset });
  }, []);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <span className="px-2 text-xl">Reward Token</span>
        <TokenAddressInputIntel
          chainId={chainId}
          onChangeAddress={(value) => {
            dispatch({
              type: ActionTypes.SetRewardToken,
              payload: value as Address,
            });
          }}
          tokenAddress={
            state.rewardToken && !isEmpty(state.rewardToken)
              ? '' + state.rewardToken
              : ''
          }
        />
      </div>
      <div className="flex flex-col gap-2">
        <span className="px-2 text-xl">Reward Amount</span>
        <WeiAmountInput
          amount={
            state.totalRewards && state.totalRewards > 0n
              ? '' + state.totalRewards
              : ''
          }
          onChangeAmount={(amount) =>
            dispatch({
              type: ActionTypes.SetTotalRewards,
              payload: BigInt(amount),
            })
          }
        />
      </div>
      <div className="flex flex-col gap-2">
        <span className="px-2 text-xl">Lock Period (in days)</span>
        <AmountInput
          amount={
            state.lockPeriod && state.lockPeriod > 0n
              ? '' + Number(state.lockPeriod) / 86400
              : ''
          }
          onChangeAmount={(amount) =>
            dispatch({
              type: ActionTypes.SetLockPeriod,
              payload: BigInt(Number(amount) * 86400),
            })
          }
        />
      </div>
    </div>
  );
};
