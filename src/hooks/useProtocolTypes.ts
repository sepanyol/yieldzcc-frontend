import { fetchProtocolTypes } from './../helpers/api/protocols';
import {
  ActionTypes,
  useCreateStateContext,
} from './../state/create/CreateStateProvider';
import { useQuery } from '@tanstack/react-query';
import { useEffect } from 'react';

export const useProtocolTypes = () => {
  const { state, dispatch } = useCreateStateContext();

  const {
    isLoading,
    isSuccess,
    data: queryData,
    ...rest
  } = useQuery({
    queryKey: ['staking-protocol-types', state.chainId],
    queryFn: () => fetchProtocolTypes(state.chainId!),
    enabled: !!state.chainId,
  });

  useEffect(() => {
    if (!isLoading && isSuccess && queryData)
      queryData
        .clone()
        .json()
        .then((result) => {
          dispatch({
            type: ActionTypes.UpdateTypesForChain,
            payload: result.items || [],
          });
          dispatch({ type: ActionTypes.UpdateDraft });
        });

    return () => dispatch({ type: ActionTypes.ClearTypesForChain });
  }, [isLoading, isSuccess, queryData]);

  return { isLoading, isSuccess, data: state.types, ...rest };
};
