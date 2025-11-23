import { Address } from 'viem';

export type Token = {
  address: Address;
  chainId: number;
  name: string;
  symbol: string;
  decimals: number;
  totalSupply: bigint;
};

export type FullProtocolToken = {
  imageUrl: string | null;
} & Token;

export type ProtocolToken = Omit<FullProtocolToken, 'chainId' | 'totalSupply'>;
