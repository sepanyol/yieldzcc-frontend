import abi from './../abis/staking-over-time-reward.abi.json';
import { isAddress } from './../helpers/addresses';
import { Abi, Address } from 'viem';
import { useExecuteFunction } from './useExecuteFunction';

type usePurgeProtocolOverTime = {
  address: Address;
  chainId: number;
  account: Address;
  enabled?: boolean;
};

export const usePurgeProtocolOverTime = ({
  address,
  chainId,
  account,
  enabled = false,
}: usePurgeProtocolOverTime) =>
  useExecuteFunction({
    abi: [...abi] as Abi,
    address,
    chainId,
    functionName: 'purge',
    args: [[]],
    eventNames: ['Purged'],
    account,
    enabled: enabled && Boolean(isAddress(account)),
  });
