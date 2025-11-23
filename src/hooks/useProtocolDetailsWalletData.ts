import stakingAbi from './../abis/staking-simple.abi.json';
import {
  ActionTypes,
  LoadWalletDataFinishType,
  useDetailsStateContext,
} from './../state/details/DetailsStateProvider';
import { useEffect } from 'react';
import { erc20Abi } from 'viem';
import { useReadContracts } from 'wagmi';
import { useAccount } from './useAccount';

export const useProtocolDetailsWalletData = () => {
  const { address, chainId, isConnected } = useAccount();
  const { state, dispatch } = useDetailsStateContext();

  const { data, isLoading, refetch, isRefetching } = useReadContracts({
    scopeKey: `useProtocolDetailsWalletData-${chainId}-${address}`,
    contracts: [
      {
        chainId,
        address: state.protocol?.stakingToken.address,
        abi: erc20Abi,
        functionName: 'balanceOf',
        args: [address!],
      },

      {
        chainId,
        address: state.protocol?.rewardToken.address,
        abi: erc20Abi,
        functionName: 'balanceOf',
        args: [address!],
      },

      {
        chainId,
        address: state.protocol?.address,
        abi: stakingAbi,
        functionName: 'getStakeOf',
        args: [address!],
      },

      {
        chainId,
        address: state.protocol?.address,
        abi: stakingAbi,
        functionName: 'getRewardsOf',
        args: [address!],
      },

      {
        chainId,
        address: state.protocol?.address,
        abi: stakingAbi,
        functionName: 'getPendingRewards',
        args: [address!],
      },
    ],
    query: {
      enabled: isConnected,
      select: ([bi1, bi2, obj1, bi3, bi4]) => {
        return [
          bi1.status === 'success' ? (bi1.result as bigint) : 0n,
          bi2.status === 'success' ? (bi2.result as bigint) : 0n,
          obj1.status === 'success'
            ? ((obj1.result as any).amount as bigint)
            : 0n,
          bi3.status === 'success' ? (bi3.result as bigint) : 0n,
          bi4.status === 'success' ? (bi4.result as bigint) : 0n,
        ];
      },
    },
  });

  useEffect(() => {
    if (isLoading) dispatch({ type: ActionTypes.EnableWalletLoading });
  }, [isLoading]);

  useEffect(() => {
    if (!data) return;

    const [
      walletBalanceStakingToken,
      walletBalanceRewardToken,
      walletStaked,
      walletEarned,
      walletRewards,
    ] = data;

    const payload: LoadWalletDataFinishType = {
      walletBalanceStakingToken,
      walletBalanceRewardToken,
      walletStaked,
      walletEarned,
      walletRewards,
    };

    dispatch({ type: ActionTypes.LoadWalletDataFinish, payload });
  }, [data]);

  // refetch trigger
  useEffect(() => {
    state.refetchWalletData && data && !isRefetching && !isLoading && refetch();
  }, [state.refetchWalletData, data, refetch, isRefetching, isLoading]);
};
