import stakingAbi from './../abis/staking-simple.abi.json';
import { isAddress } from './../helpers/addresses';
import { fetchProtocol } from './../helpers/api/protocols';
import {
  ActionTypes,
  useDetailsStateContext,
} from './../state/details/DetailsStateProvider';
import { ProtocolResponse } from './../types/protocol';
import { useQuery } from '@tanstack/react-query';
import { useEffect } from 'react';
import { Address, zeroAddress } from 'viem';
import { useReadContracts } from 'wagmi';

export const useProtocolDetails = () => {
  const { state, dispatch } = useDetailsStateContext();

  const {
    isLoading: isLoadingOnChain,
    isSuccess: isSuccessOnChain,
    data: dataOnChain,
    refetch: refetchOnChain,
    isError,
    isLoadingError,
    status,
    error,
    ...restOnChain
  } = useReadContracts({
    scopeKey: `useProtocolDetails-${state.chainId}-${state.protocolAddress}`,
    contracts: [
      {
        chainId: state.chainId!,
        address: state.protocolAddress!,
        abi: stakingAbi,
        functionName: 'staked',
      },

      {
        chainId: state.chainId!,
        address: state.protocolAddress!,
        abi: stakingAbi,
        functionName: 'rewarded',
        args: [state.protocol?.stakingToken.address!],
      },

      {
        chainId: state.chainId!,
        address: state.protocolAddress!,
        abi: stakingAbi,
        functionName: 'owner',
      },

      {
        chainId: state.chainId!,
        address: state.protocolAddress!,
        abi: stakingAbi,
        functionName: 'paused',
      },
    ],
    query: {
      enabled: Boolean(
        state.protocolAddress &&
          state.chainId &&
          state.protocol?.stakingToken.address,
      ),
      select: ([bi1, bi2, addr1, bool1]) => {
        return [
          bi1.status === 'success' ? (bi1.result as bigint) : 0n,
          bi2.status === 'success' ? (bi2.result as bigint) : 0n,
          addr1.status === 'success' ? (addr1.result as Address) : zeroAddress,
          bool1.status === 'success' ? (bool1.result as boolean) : false,
        ];
      },
    },
  });

  useEffect(() => {
    if (!dataOnChain) return;
    const [staked, rewarded, owner, paused] = dataOnChain as [
      bigint,
      bigint,
      Address,
      boolean,
    ];
    dispatch({
      type: ActionTypes.SetTotalStakedAmount,
      payload: staked,
    });
    dispatch({
      type: ActionTypes.SetTotalRewardedAmount,
      payload: rewarded,
    });
    dispatch({
      type: ActionTypes.SetIsEnabled,
      payload: !paused,
    });
    dispatch({ type: ActionTypes.SetOwnerAddress, payload: owner });
  }, [dataOnChain]);

  const {
    isLoading: isLoadingApi,
    isSuccess: isSuccessApi,
    data: dataApi,
    ...restApi
  } = useQuery({
    queryKey: ['protocol', state.protocolAddress],
    queryFn: () => fetchProtocol(state.protocolAddress!),
    enabled: Boolean(isAddress(state.protocolAddress)),
  });

  useEffect(() => {
    if (isLoadingApi && !dataApi) dispatch({ type: ActionTypes.EnableLoading });
    if (!isLoadingApi && isSuccessApi && dataApi) {
      dataApi
        .clone()
        .json()
        .then((payload: ProtocolResponse) => {
          dispatch({ type: ActionTypes.LoadProtocolFinish, payload });
          dispatch({ type: ActionTypes.DisableLoading });
        });
    }
  }, [isLoadingApi, isSuccessApi, dataApi]);

  return {
    api: {
      isLoading: isLoadingApi,
      isSuccess: isSuccessApi,
      data: dataApi,
      ...restApi,
    },
    onchain: {
      isLoading: isLoadingOnChain,
      isSuccess: isSuccessOnChain,
      data: dataOnChain,
      refetch: refetchOnChain,
      isError,
      isLoadingError,
      status,
      error,
      ...restOnChain,
    },
  };
};
