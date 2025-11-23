import { useQueries } from "@tanstack/react-query";
import { useEffect } from "react";
import { isAddress } from "./../helpers/addresses";
import {
  fetchChartAPY,
  fetchChartStaked,
  fetchChartStakers,
} from "./../helpers/api/charts";
import {
  ActionTypes,
  useDetailsStateContext,
} from "./../state/details/DetailsStateProvider";
import { ChartDataItemCollection } from "./../types/chart";

export const useProtocolDetailsChartData = () => {
  const { state, dispatch } = useDetailsStateContext();

  const [apy, staked, stakers] = useQueries({
    queries: [
      {
        queryKey: ["chart-apy", state.protocolAddress],
        queryFn: () => fetchChartAPY(state.protocolAddress!),
        enabled: Boolean(isAddress(state.protocolAddress)),
      },
      {
        queryKey: ["chart-staked", state.protocolAddress],
        queryFn: () => fetchChartStaked(state.protocolAddress!),
        enabled: Boolean(isAddress(state.protocolAddress)),
      },
      {
        queryKey: ["chart-stakers", state.protocolAddress],
        queryFn: () => fetchChartStakers(state.protocolAddress!),
        enabled: Boolean(isAddress(state.protocolAddress)),
      },
    ],
  });

  useEffect(() => {
    if (apy.isLoading && !apy.data)
      dispatch({ type: ActionTypes.LoadChartDataApy });
    if (!apy.isLoading && apy.isSuccess && apy.data) {
      apy.data
        .clone()
        .json()
        .then((payload: ChartDataItemCollection) => {
          dispatch({ type: ActionTypes.LoadChartDataApyFinish, payload });
        });
    }
  }, [apy.isLoading, apy.isSuccess, apy.data]);

  useEffect(() => {
    if (staked.isLoading && !staked.data)
      dispatch({ type: ActionTypes.LoadChartDataStaked });
    if (!staked.isLoading && staked.isSuccess && staked.data) {
      staked.data
        .clone()
        .json()
        .then((payload: ChartDataItemCollection) => {
          dispatch({ type: ActionTypes.LoadChartDataStakedFinish, payload });
        });
    }
  }, [staked.isLoading, staked.isSuccess, staked.data]);

  useEffect(() => {
    if (stakers.isLoading && !stakers.data)
      dispatch({ type: ActionTypes.LoadChartDataStakers });
    if (!stakers.isLoading && stakers.isSuccess && stakers.data) {
      stakers.data
        .clone()
        .json()
        .then((payload: ChartDataItemCollection) => {
          dispatch({ type: ActionTypes.LoadChartDataStakersFinish, payload });
        });
    }
  }, [stakers.isLoading, stakers.isSuccess, stakers.data]);

  return;
};
