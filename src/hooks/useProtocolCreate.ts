import factoryAbi from './../abis/staking-factory.abi.json';
import { bumpProtocol } from './../helpers/api/protocols';
import { useCreateStateContext } from './../state/create/CreateStateProvider';
import { useQuery } from '@tanstack/react-query';
import { isNumber, isUndefined } from 'lodash';
import { useEffect, useState } from 'react';
import { Abi, Address, isHash, zeroAddress } from 'viem';
import { useAccount } from './useAccount';
import { useExecuteFunction } from './useExecuteFunction';

export const useProtocolCreate = () => {
  const { address } = useAccount();
  const { state } = useCreateStateContext();
  const [protocolAddress, setProtocolAddress] = useState<Address>(zeroAddress);
  const [protocol, setProtocol] = useState<Address | null>(null);

  useEffect(() => {
    if (state.types && state.chainId && state.draft)
      setProtocolAddress(
        (state.types || []).find((t) => t.type === state.draft!.type)
          ?.address ?? zeroAddress,
      );
  }, [state.types, state.chainId, state.draft]);

  const execFunc = useExecuteFunction({
    abi: factoryAbi as Abi,
    address: protocolAddress,
    account: address,
    args: [
      {
        stakingToken: state.draft?.stakingToken,
        deployer: import.meta.env.VITE_REFERRAL_ADDRESS,
        owner: address,
        args: state.draftData || '',
      },
    ],
    chainId: state.chainId!,
    eventNames: ['Created'],
    functionName: 'createStaking',
    onEventMatch: (data) => setProtocol(data.args.protocol),
    enabled: Boolean(
      protocolAddress &&
        !isUndefined(state.draftData) &&
        state.chainId &&
        state.draft?.stakingToken,
    ),
  });

  const bump = useQuery({
    queryKey: [`bump`, Number(state.chainId), execFunc.execution.data!],
    queryFn: () =>
      bumpProtocol(Number(state.chainId), execFunc.execution.data!),
    enabled: Boolean(
      state.chainId &&
        isNumber(state.chainId) &&
        execFunc.execution.data &&
        isHash(execFunc.execution.data) &&
        execFunc.execution.isSuccess,
    ),
  });

  return { ...execFunc, bump, protocol };
};
