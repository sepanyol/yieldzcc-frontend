import { Address } from 'viem';

export const fetchTokenData = async (chainId: number, address: Address) =>
  fetch(
    `https://api.coingecko.com/api/v3/coins/${chainId}/contract/${address}`,
  );
