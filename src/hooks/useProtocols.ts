import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { fetchProtocols } from "./../helpers/api/protocols";
import {
  ActionTypes,
  useOverviewStateContext,
} from "./../state/overview/OverviewStateProvider";
import { ProtocolsResponse } from "./../types/protocol";

export const useProtocols = () => {
  const { state, dispatch } = useOverviewStateContext();

  const { isLoading, isSuccess, data, ...rest } = useQuery({
    queryKey: [
      "protocols",
      state.page,
      state.networksSelected,
      state.apySelected,
      state.searchTerm,
      state.showTestnet,
    ],
    queryFn: async () =>
      fetchProtocols({
        page: state.page,
        apy: state.apySelected > 0 ? state.apySelected : null,
        networks: state.networksSelected,
        searchTerm: state.searchTerm,
        ...(state.showTestnet ? { testnet: true } : {}),
      }),
  });

  useEffect(() => {
    if (isLoading && !data) dispatch({ type: ActionTypes.EnableLoading });
    if (!isLoading && isSuccess && data) {
      data
        .clone()
        .json()
        .then((payload: ProtocolsResponse) => {
          dispatch({ type: ActionTypes.LoadProtocolsFinish, payload });
          dispatch({ type: ActionTypes.DisableLoading });
        });
    }
  }, [isLoading, isSuccess, data]);

  return { isLoading, isSuccess, data, ...rest };
};
