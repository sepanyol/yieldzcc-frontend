import { isEmpty } from 'lodash';
import { useEffect } from 'react';
import { Address } from 'viem';
import { AmountInput } from './../../../components/web3/AmountInput';
import { TokenAddressInputIntel } from './../../../components/web3/TokenAddressInputIntel';
import {
  ActionTypes,
  useCreateCustomizationTimeLockFormStateContext,
} from './TimeLockProvider';

type CreateCustomizationTimeLockProps = {
  chainId: number;
  onReadyEvent: (data: string | null) => void;
};

export const CreateCustomizationTimeLock = ({
  chainId,
  onReadyEvent,
}: CreateCustomizationTimeLockProps) => {
  const { state, dispatch } = useCreateCustomizationTimeLockFormStateContext();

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
