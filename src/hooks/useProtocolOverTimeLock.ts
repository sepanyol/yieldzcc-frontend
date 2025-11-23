import abi from './../abis/staking-over-time-reward.abi.json';
import { Abi, Address } from 'viem';
import { useReadContracts } from 'wagmi';

type UseProtocolOverTimeLockProps = {
  chainId: number;
  address: Address;
  enabled?: boolean;
};

export const useProtocolOverTimeLock = ({
  address,
  chainId,
  enabled = true,
}: UseProtocolOverTimeLockProps) =>
  useReadContracts({
    contracts: [
      { address, chainId, abi: [...abi] as Abi, functionName: 'timeStart' },
      { address, chainId, abi: [...abi] as Abi, functionName: 'timeEnd' },
    ],
    query: {
      enabled: enabled && Boolean(address && chainId),
      select: ([timeStart, timeEnd]) => ({
        timeStart:
          timeStart.status === 'success' ? Number(timeStart.result) : 0,
        timeEnd: timeEnd.status === 'success' ? Number(timeEnd.result) : 0,
      }),
    },
  });
