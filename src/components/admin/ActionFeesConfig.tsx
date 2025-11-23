import { isBoolean, isEmpty, isNull } from 'lodash';
import { useEffect } from 'react';
import { toast } from 'react-toastify';
import { Tile } from '../layout/tile';
import { AmountInput } from '../web3/AmountInput';
import { useProtocolActionFees } from './../../hooks/useProtocolActionFees';
import { useUpdateProtocolActionFees } from './../../hooks/useUpdateProtocolActionFees';
import { useDetailsStateContext } from './../../state/details/DetailsStateProvider';
import {
  ActionTypes,
  useActionFeesConfigFormStateContext,
} from './FeeConfigProvider';

export const ActionsFeesConfig = () => {
  const {
    state: { protocol },
  } = useDetailsStateContext();

  const { state, dispatch } = useActionFeesConfigFormStateContext();

  const { data, isLoading: isLoadingActionFees } = useProtocolActionFees({
    address: protocol?.address!,
    chainId: protocol?.chainId!,
  });

  const { write, execution, reset, isEnabled, isReady } =
    useUpdateProtocolActionFees({
      address: protocol?.address!,
      chainId: protocol?.chainId!,
      depositFee: state.depositFeeDraft!,
      restakeFee: state.restakeFeeDraft!,
      withdrawFee: state.withdrawFeeDraft!,
    });

  useEffect(() => {
    if (data) dispatch({ type: ActionTypes.SetFees, payload: data });
  }, [data]);

  useEffect(() => {
    if (!execution.isPending && execution.isSuccess) {
      dispatch({ type: ActionTypes.ApplyDraftAndReset });
      toast.success('👍 fees updated');
      reset && reset();
    }
  }, [reset, execution.isPending, execution.isSuccess]);

  useEffect(() => {
    if (isBoolean(isLoadingActionFees))
      dispatch({
        type: isLoadingActionFees
          ? ActionTypes.EnableLoading
          : ActionTypes.DisableLoading,
      });
  }, [isLoadingActionFees]);

  return (
    <Tile className="flex flex-col gap-4">
      {state.isLoading ? (
        <span>loading</span>
      ) : (
        <>
          <div className="flex flex-col gap-2">
            <span className="px-2 text-xl">Deposit Fee (e.g. 100 = 1%)</span>
            <AmountInput
              amount={
                !isNull(state.depositFeeDraft) && state.depositFeeDraft >= 0
                  ? '' + Number(state.depositFeeDraft)
                  : ''
              }
              onChangeAmount={(amount) =>
                dispatch({
                  type: ActionTypes.SetDepositFeeDraft,
                  payload: !isEmpty(amount) ? Number(amount) : null,
                })
              }
              disabled={false}
              max={1000}
              min={0}
            />
          </div>
          <div className="flex flex-col gap-2">
            <span className="px-2 text-xl">Withdraw Fee (e.g. 100 = 1%)</span>
            <AmountInput
              amount={
                !isNull(state.withdrawFeeDraft) && state.withdrawFeeDraft >= 0
                  ? '' + Number(state.withdrawFeeDraft)
                  : ''
              }
              onChangeAmount={(amount) =>
                dispatch({
                  type: ActionTypes.SetWithdrawFeeDraft,
                  payload: !isEmpty(amount) ? Number(amount) : null,
                })
              }
              disabled={false}
              max={1000}
              min={0}
            />
          </div>
          <div className="flex flex-col gap-2">
            <span className="px-2 text-xl">Re-stake Fee (e.g. 100 = 1%)</span>
            <AmountInput
              amount={
                !isNull(state.restakeFeeDraft) && state.restakeFeeDraft >= 0
                  ? '' + Number(state.restakeFeeDraft)
                  : ''
              }
              onChangeAmount={(amount) =>
                dispatch({
                  type: ActionTypes.SetRestakeFeeDraft,
                  payload: !isEmpty(amount) ? Number(amount) : null,
                })
              }
              disabled={false}
              max={1000}
              min={0}
            />
          </div>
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
        </>
      )}
    </Tile>
  );
};
