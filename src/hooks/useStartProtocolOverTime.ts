import abi from './../abis/staking-over-time-reward.abi.json';
import { isAddress } from './../helpers/addresses';
import { Abi, Address } from 'viem';
import { useExecuteFunction } from './useExecuteFunction';

type useStartProtocolOverTime = {
  address: Address;
  chainId: number;
  account: Address;
  enabled?: boolean;
};

export const useStartProtocolOverTime = ({
  address,
  chainId,
  account,
  enabled = false,
}: useStartProtocolOverTime) =>
  useExecuteFunction({
    abi: [...abi] as Abi,
    address,
    chainId,
    functionName: 'start',
    args: [[]],
    eventNames: ['Started'],
    account,
    enabled: enabled && Boolean(isAddress(account)),
  });
