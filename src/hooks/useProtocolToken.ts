import { cloneDeep, isUndefined } from 'lodash';
import { useEffect, useState } from 'react';
import { Address } from 'viem';
import { FullProtocolToken } from './../types/token';
import { useToken } from './useToken';
import { useTokenIcon } from './useTokenIcon';

type useProtocolTokenProps = {
  address: Address;
  chainId?: number;
};

type useProtocolTokenReturnType = {
  data: FullProtocolToken | null;
  isFetching: boolean;
  isInvalid: boolean;
};

export const useProtocolToken = ({
  address,
  chainId,
}: useProtocolTokenProps): useProtocolTokenReturnType => {
  const [data, setData] = useState<Partial<FullProtocolToken> | null>(null);
  const token = useToken({ address, chainId });
  const { data: tokenIcon, isFetching } = useTokenIcon({
    address,
    chainId,
  });

  useEffect(() => {
    let _prevData = { ...cloneDeep(data), chainId };
    if (tokenIcon) _prevData = { ..._prevData, imageUrl: tokenIcon };
    if (token) _prevData = { ..._prevData, ...token };
    setData(_prevData);
  }, [token, tokenIcon]);

  return {
    data: data as FullProtocolToken | null,
    isFetching,
    isInvalid: !isFetching && isUndefined(tokenIcon) && !Boolean(data?.name),
  };
};
