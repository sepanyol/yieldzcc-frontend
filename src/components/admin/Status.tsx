import { Switch } from '@headlessui/react';
import { useCallback, useEffect } from 'react';
import { toast } from 'react-toastify';
import { Tile } from '../layout/tile';
import { useEnableProtocol } from './../../hooks/useEnableProtocol';
import {
  ActionTypes,
  useDetailsStateContext,
} from './../../state/details/DetailsStateProvider';

export const AdminStatusComponent = () => {
  const { state, dispatch } = useDetailsStateContext();

  const {
    write,
    isEnabled,
    reset,
    execution: {
      isPending: isPendingEnableProtocol,
      isSuccess: isSuccessEnableProtocol,
    },
  } = useEnableProtocol({
    address: state.protocol?.address!,
    chainId: state.protocol?.chainId!,
    enable: !state.isEnabled,
  });

  const handleSwitch = useCallback(() => {
    console.log('do it', { isEnabled });
    if (isEnabled && write) write();
  }, [isEnabled, write]);

  useEffect(() => {
    if (isSuccessEnableProtocol) {
      toast.success(`👍 ${!state.isEnabled ? 'Enabled' : 'Disabled'} protocol`);
      dispatch({ type: ActionTypes.SetIsEnabled, payload: !state.isEnabled });
    }

    return () => {
      reset && reset();
    };
  }, [isSuccessEnableProtocol]);

  return (
    <Tile className="flex flex-col gap-4">
      <span className="text-2xl font-bold">Status</span>
      <div className="flex flex-row">
        <div className="flex-grow">Protocol enabled</div>
        <Switch
          checked={state.isEnabled}
          onChange={handleSwitch}
          className="group inline-flex h-6 w-11 items-center rounded-full bg-yieldz-0 transition data-[checked]:bg-yieldz-400"
        >
          {isPendingEnableProtocol ? (
            <span className="loading loading-spinner loading-xs translate-x-1 text-yieldz-300 group-data-[checked]:translate-x-6 group-data-[checked]:text-yieldz-0"></span>
          ) : (
            <span className="size-4 translate-x-1 rounded-full bg-yieldz-400 transition group-data-[checked]:translate-x-6 group-data-[checked]:bg-yieldz-0" />
          )}
        </Switch>
      </div>
    </Tile>
  );
};
