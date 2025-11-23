import abi from './../abis/staking-simple.abi.json';
import { Abi, Address } from 'viem';
import { useExecuteFunction } from './useExecuteFunction';
import { useGetReferralFee } from './useReferralFee';

export type useClaimRewardsProps = {
  address: Address;
  chainId: number;
  receiver: Address;
  enabled?: boolean;
};

export const useClaimRewards = ({
  address,
  chainId,
  receiver,
  enabled = false,
}: useClaimRewardsProps) => {
  const fee = useGetReferralFee(chainId);
  return useExecuteFunction({
    address,
    chainId,
    abi: [...abi] as Abi,
    functionName: 'claimRewards',
    args: [
      receiver,
      fee && fee.data ? [import.meta.env.VITE_REFERRAL_ADDRESS] : [],
    ],
    eventNames: [],
    enabled:
      Boolean(address && receiver && chainId) && enabled && fee.isSuccess,
    ...(fee && fee.data ? { value: fee.data } : {}),
  });
};
