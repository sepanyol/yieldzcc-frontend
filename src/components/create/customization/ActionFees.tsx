import { isEmpty, isNull } from 'lodash';
import { useEffect } from 'react';
import { AmountInput } from './../../web3/AmountInput';
import {
  ActionTypes,
  useCreateCustomizationActionFeesFormStateContext,
} from './ActionFeesProvider';

type CreateCustomizationActionFeesProps = {
  onReadyEvent: (data: string | null) => void;
};

export const CreateCustomizationActionFees = ({
  onReadyEvent,
}: CreateCustomizationActionFeesProps) => {
  const { state, dispatch } =
    useCreateCustomizationActionFeesFormStateContext();

  useEffect(() => {
    onReadyEvent(state.isReady && state.byteData ? state.byteData : null);
  }, [state.isReady, state.byteData]);

  useEffect(() => {
    return () => dispatch({ type: ActionTypes.Reset });
  }, []);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <span className="px-2 text-xl">
          Deposit fee (in bps, max. 1000 = 10%)
        </span>
        <AmountInput
          amount={
            !isNull(state.depositFee) && state.depositFee >= 0
              ? '' + Number(state.depositFee)
              : ''
          }
          onChangeAmount={(amount) =>
            dispatch({
              type: ActionTypes.SetDepositFee,
              payload: !isEmpty(amount) ? Number(amount) : null,
            })
          }
        />
      </div>
      <div className="flex flex-col gap-2">
        <span className="px-2 text-xl">
          Withdraw fee (in bps, max. 1000 = 10%)
        </span>
        <AmountInput
          amount={
            !isNull(state.withdrawFee) && state.withdrawFee >= 0
              ? '' + Number(state.withdrawFee)
              : ''
          }
          onChangeAmount={(amount) =>
            dispatch({
              type: ActionTypes.SetWithdrawtFee,
              payload: !isEmpty(amount) ? Number(amount) : null,
            })
          }
        />
      </div>
      <div className="flex flex-col gap-2">
        <span className="px-2 text-xl">
          Restake fee (in bps, max. 1000 = 10%)
        </span>
        <AmountInput
          amount={
            !isNull(state.restakeFee) && state.restakeFee >= 0
              ? '' + Number(state.restakeFee)
              : ''
          }
          onChangeAmount={(amount) =>
            dispatch({
              type: ActionTypes.SetRestakeFee,
              payload: !isEmpty(amount) ? Number(amount) : null,
            })
          }
        />
      </div>
    </div>
  );
};
