import { get, isUndefined } from 'lodash';
import { useEffect, useState } from 'react';
import { Address, erc20Abi as abi } from 'viem';
import { useAccount, useReadContracts } from 'wagmi';
import { DefaultChainId } from './../helpers/networks';
import { ActionTypes, useRootStateContext } from './../state/RootStateProvider';
import { Token } from './../types/token';

export type useTokenProps = {
  address: Address;
  chainId?: number;
};

export const useToken = ({
  address,
  chainId: chainIdProp,
}: useTokenProps): Token | null => {
  const { chainId: chainIdAccount } = useAccount();
  const { state, dispatch } = useRootStateContext();
  const [isNewToken, setIsNewToken] = useState(false);

  const chainId = chainIdProp || chainIdAccount || DefaultChainId;

  useEffect(() => {
    setIsNewToken(
      isUndefined(state.tokens[chainId]) ||
        isUndefined(state.tokens[chainId][address]),
    );
  }, [state.tokens, address, chainId]);

  useEffect(() => {
    isNewToken &&
      dispatch({
        type: ActionTypes.AddTokenStart,
        payload: { chainId, address },
      });
  }, [isNewToken]);

  const { data, isSuccess } = useReadContracts({
    contracts: [
      {
        address,
        chainId,
        abi,
        functionName: 'name',
      },
      {
        address,
        chainId,
        abi,
        functionName: 'symbol',
      },
      {
        address,
        chainId,
        abi,
        functionName: 'decimals',
      },
      {
        address,
        chainId,
        abi,
        functionName: 'totalSupply',
      },
    ],
    query: {
      enabled: isNewToken,
    },
  });

  useEffect(() => {
    if (data && isSuccess) {
      dispatch({
        type: ActionTypes.AddTokenFinish,
        payload: {
          chainId,
          address,
          name: get(data[0], 'result', ''),
          symbol: get(data[1], 'result', ''),
          decimals: get(data[2], 'result', 0),
          totalSupply: get(data[3], 'result', 0n),
        },
      });
    }
  }, [data, isSuccess]);

  return get(state.tokens, [chainId, address], null);
};
