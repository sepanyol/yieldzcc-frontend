import { useEffect, useState } from 'react';
import { Address, isAddressEqual } from 'viem';
import {
  /* arbitrum, avalanche, bsc, mainnet, polygon,*/ sonic,
  sonicTestnet,
} from 'viem/chains';
import { useTokenQuery } from './useTokenQuery';

const network: { [chainId: number]: string } = {
  // [mainnet.id]: 'ethereum',
  // [avalanche.id]: 'avalanche',
  // [bsc.id]: 'binance-smart-chain',
  // [polygon.id]: 'polygon-pos',
  // [arbitrum.id]: 'arbitrum-one',
  [sonic.id]: 'sonic',
  [sonicTestnet.id]: 'sonic-testnet',
};

export type useTokenIconProps = {
  chainId?: number;
  address?: Address;
  size?: 'small' | 'thumb' | 'large';
};

export const useTokenIcon = ({
  chainId,
  address,
  size = 'thumb',
}: useTokenIconProps) => {
  const [data, setData] = useState<string | null>(null);
  const { data: dataQuery, ...rest } = useTokenQuery({ chainId, address });

  useEffect(() => {
    if (
      dataQuery &&
      dataQuery.platforms &&
      dataQuery.platforms[network[chainId!]] &&
      isAddressEqual(dataQuery.platforms[network[chainId!]], address!) &&
      dataQuery.image &&
      dataQuery.image[size]
    )
      setData(dataQuery.image[size]);

    return () => setData(null);
  }, [dataQuery]);

  useEffect(() => setData(null), [address]);

  return { data, ...rest };
};
