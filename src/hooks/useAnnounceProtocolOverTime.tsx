import { Abi, Address } from 'viem';
import abi from './../abis/staking-over-time-reward.abi.json';
import { useExecuteFunctionWithTokenTransfer } from './useExecuteFunctionWithTokenTransfer';

type useAnnounceProtocolOverTimeProps = {
  chainId: number;
  address: Address;
  transferAmount: bigint;
  transferToken: Address;
  account: Address;
  enabled?: boolean;
};

export const useAnnounceProtocolOverTime = ({
  chainId,
  address,
  transferAmount,
  transferToken,
  account,
  enabled = false,
}: useAnnounceProtocolOverTimeProps) =>
  useExecuteFunctionWithTokenTransfer({
    address,
    chainId,
    abi: [...abi] as Abi,
    functionName: 'announce',
    args: [[]],
    eventNames: ['Announced'],
    transferAmount,
    transferToken,
    account,
    enabled,
  });
