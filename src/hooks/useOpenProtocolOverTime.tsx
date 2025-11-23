import abi from './../abis/staking-over-time-reward.abi.json';
import { isAddress } from './../helpers/addresses';
import { Abi, Address } from 'viem';
import { useExecuteFunction } from './useExecuteFunction';

type useOpenProtocolOverTime = {
  address: Address;
  chainId: number;
  account: Address;
  enabled?: boolean;
};

export const useOpenProtocolOverTime = ({
  address,
  chainId,
  account,
  enabled = false,
}: useOpenProtocolOverTime) =>
  useExecuteFunction({
    abi: [...abi] as Abi,
    address,
    chainId,
    functionName: 'open',
    args: [[]],
    eventNames: ['Opened'],
    account,
    enabled: enabled && Boolean(isAddress(account)),
  });
