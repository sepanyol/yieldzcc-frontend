import abi from './../abis/staking-simple.abi.json';
import { Abi, Address } from 'viem';
import { useExecuteFunction } from './useExecuteFunction';
import { useGetReferralFee } from './useReferralFee';

export type useRestakeRewardsProps = {
  address: Address;
  chainId: number;
  enabled: boolean;
};

export const useRestakeRewards = ({
  address,
  chainId,
  enabled = false,
}: useRestakeRewardsProps) => {
  const fee = useGetReferralFee(chainId);
  return useExecuteFunction({
    address,
    chainId,
    abi: [...abi] as Abi,
    functionName: 'restake',
    args: [fee && fee.data ? [import.meta.env.VITE_REFERRAL_ADDRESS] : []],
    eventNames: [],
    enabled: Boolean(address && enabled && chainId) && fee.isSuccess,
    ...(fee && fee.data ? { value: fee.data } : {}),
  });
};
