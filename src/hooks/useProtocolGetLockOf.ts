import { Abi, Address } from 'viem';
import { useReadContract } from 'wagmi';
import abi from './../abis/staking-time-lock.abi.json';

export type UseProtocolGetLockOfProps = {
  staker: Address;
  address: Address;
  chainId: number;
  enabled: boolean;
};

export const useProtocolGetLockOf = ({
  chainId,
  address,
  staker,
  enabled = false,
}: UseProtocolGetLockOfProps) =>
  useReadContract({
    address,
    chainId,
    abi: [...abi] as Abi,
    functionName: 'getLockOf',
    args: [staker],
    query: {
      enabled,
      select: (data: any) =>
        data
          ? { tsRelease: Number(data[1]), tsCurrent: Number(data[0]) }
          : null,
    },
  });
