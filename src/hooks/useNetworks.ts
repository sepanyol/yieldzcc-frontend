import { useQuery } from '@tanstack/react-query';
import { useEffect } from 'react';
import { fetchProtocolNetworks } from './../helpers/api/protocols';
import {
  ActionTypes,
  useOverviewStateContext,
} from './../state/overview/OverviewStateProvider';
import { ProtocolNetworksResponse } from './../types/protocol';

export const useNetworks = () => {
  const { dispatch } = useOverviewStateContext();

  const { isLoading, isSuccess, data, ...rest } = useQuery({
    queryKey: ['networks'],
    queryFn: () => fetchProtocolNetworks(),
  });

  useEffect(() => {
    if (isLoading && !data)
      dispatch({ type: ActionTypes.EnableLoadingNetworks });
    if (!isLoading && isSuccess && data) {
      data
        .clone()
        .json()
        .then((payload: ProtocolNetworksResponse) => {
          dispatch({
            type: ActionTypes.UpdateNetworks,
            payload: payload.items.map((item) => item.id),
          });
          dispatch({ type: ActionTypes.DisableLoadingNetworks });
        });
    }
  }, [isLoading, isSuccess, data]);

  return { isLoading, isSuccess, data, ...rest };
};
