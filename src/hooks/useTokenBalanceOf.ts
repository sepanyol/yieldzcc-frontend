import { isAddress } from './../helpers/addresses';
import { Address, erc20Abi as abi } from 'viem';
import { useReadContract } from 'wagmi';

export type useTokenBalanceOfProps = {
  address: Address;
  chainId: number;
  owner: Address;
};

export const useTokenBalanceOf = ({
  address,
  chainId,
  owner,
}: useTokenBalanceOfProps) =>
  useReadContract({
    address,
    chainId,
    abi,
    functionName: 'balanceOf',
    args: [owner],
    query: {
      enabled: Boolean(isAddress(address) && chainId && isAddress(owner)),
    },
  });
