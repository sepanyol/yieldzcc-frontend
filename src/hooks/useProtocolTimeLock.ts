import abi from './../abis/staking-time-lock.abi.json';
import { Abi, Address } from 'viem';
import { useReadContract } from 'wagmi';

type useProtocolTimeLockProps = {
  chainId: number;
  address: Address;
};

export const useProtocolTimeLock = ({
  address,
  chainId,
}: useProtocolTimeLockProps) =>
  useReadContract({
    address,
    chainId,
    abi: [...abi] as Abi,
    functionName: 'lockPeriod',
    query: { select: (data) => data as bigint },
  });
