import stakingAbi from './../abis/staking-simple.abi.json';
import { Abi, Address } from 'viem';
import { useExecuteFunction } from './useExecuteFunction';

export type useEnableProtocolProps = {
  address: Address;
  chainId: number;
  enable: boolean;
};

export const useEnableProtocol = ({
  address,
  chainId,
  enable,
}: useEnableProtocolProps) =>
  useExecuteFunction({
    address,
    chainId,
    abi: [...stakingAbi] as Abi,
    functionName: 'enable',
    args: [enable, []],
    eventNames: [],
    enabled: Boolean(address && chainId),
  });
