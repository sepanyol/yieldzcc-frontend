import { fetchTokenData } from './../helpers/api/coingecko';
import { useQuery } from '@tanstack/react-query';
import { isUndefined } from 'lodash';
import { useEffect, useState } from 'react';
import { Address, isAddress } from 'viem';

export type useTokenQueryProps = {
  chainId?: number;
  address?: Address;
};

export const useTokenQuery = ({ chainId, address }: useTokenQueryProps) => {
  const [data, setData] = useState<any>(null);

  const {
    data: queryData,
    isSuccess,
    isLoading,
    ...rest
  } = useQuery({
    queryKey: ['cg-token', chainId, address],
    queryFn: async () => fetchTokenData(chainId!, address!),
    enabled: Boolean(chainId && !isUndefined(address) && isAddress(address!)),
  });

  useEffect(() => {
    if (!isLoading && isSuccess) {
      if (queryData && queryData.status === 200)
        queryData.clone().json().then(setData);
      else setData(null);
    }
    return () => setData(null);
  }, [queryData, isSuccess, isLoading]);

  return { data, ...rest };
};
