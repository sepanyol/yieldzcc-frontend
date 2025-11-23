import { isEmpty } from 'lodash';
import { useEffect } from 'react';
import { Address } from 'viem';
import { TokenAddressInputIntel } from './../../web3/TokenAddressInputIntel';
import {
  ActionTypes,
  useCreateCustomizationCustomRewardFormStateContext,
} from './CustomRewardProvider';

type CreateCustomizationCustomRewardProps = {
  chainId: number;
  onReadyEvent: (data: string | null) => void;
};

export const CreateCustomizationCustomReward = ({
  chainId,
  onReadyEvent,
}: CreateCustomizationCustomRewardProps) => {
  const { state, dispatch } =
    useCreateCustomizationCustomRewardFormStateContext();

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
    </div>
  );
};
