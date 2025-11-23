import { useContext, useEffect } from 'react';
import { useNetworks } from './../../hooks/useNetworks';
import { useProtocols } from './../../hooks/useProtocols';
import {
  ActionTypes,
  OverviewStateContext,
} from './../../state/overview/OverviewStateProvider';
import { OverviewTile } from './tile';

export const OverviewList = () => {
  useProtocols();
  useNetworks();

  const { state, dispatch } = useContext(OverviewStateContext);

  useEffect(() => {
    dispatch({ type: ActionTypes.LoadProtocols });
  }, []);

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:gap-6">
      {state.isLoading && (
        <div className="mt-10 flex flex-row justify-center gap-4 sm:col-span-2 md:col-span-3 lg:col-span-4">
          <span className="loading loading-spinner loading-md"></span> Loading
          yieldz
        </div>
      )}
      {!state.isLoading &&
        state.protocols.map((protocol, i) => (
          <OverviewTile key={i} protocol={protocol} />
        ))}
      {!state.isLoading && state.protocols.length == 0 && (
        <div className="mt-10 flex flex-col justify-center gap-2 text-center sm:col-span-2 md:col-span-3 lg:col-span-4">
          <span>No data for applied filter</span>
          <span>Please optimize your filter</span>
        </div>
      )}
    </div>
  );
};
