import stakingAbi from './../abis/staking-simple.abi.json';
import { Abi, Address } from 'viem';
import { useExecuteFunctionWithTokenTransfer } from './useExecuteFunctionWithTokenTransfer';

type useInjectRewardsProps = {
  address: Address;
  chainId: number;
  token: Address;
  amount: bigint;
  seeder: Address;
};

export const useInjectRewards = ({
  address,
  chainId,
  token,
  amount,
  seeder,
}: useInjectRewardsProps) =>
  useExecuteFunctionWithTokenTransfer({
    address,
    chainId,
    abi: [...stakingAbi] as Abi,
    functionName: 'injectRewards',
    args: [amount, amount, []],
    eventNames: ['InjectRewards'],
    transferAmount: amount,
    transferToken: token,
    account: seeder,
  });
