import abi from './../abis/staking-over-time-reward.abi.json';
import { isEmpty } from 'lodash';
import { Abi, Address, encodeAbiParameters, parseAbiParameters } from 'viem';
import { useExecuteFunction } from './useExecuteFunction';

type useUpdateProtocolOverTimeProps = {
  address: Address;
  chainId: number;
  lockPeriod: bigint;
  rewardToken: Address;
  totalRewards: bigint;
  enabled?: boolean;
};

export const useUpdateProtocolOverTime = ({
  address,
  chainId,
  totalRewards,
  rewardToken,
  lockPeriod,
  enabled = false,
}: useUpdateProtocolOverTimeProps) => {
  let argsEncoded = '';
  try {
    argsEncoded = encodeAbiParameters(
      parseAbiParameters('uint256,address,uint64'),
      [totalRewards, rewardToken, lockPeriod],
    );
  } catch (e) {}

  return useExecuteFunction({
    abi: [...abi] as Abi,
    address,
    args: [argsEncoded, []],
    chainId,
    eventNames: ['UpdateConfig'],
    functionName: 'updateConfig',
    enabled:
      enabled &&
      !isEmpty(argsEncoded) &&
      Boolean(totalRewards && rewardToken && lockPeriod),
  });
};
