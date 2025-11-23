import abi from './../abis/staking-action-fees.abi.json';
import { isNumber } from 'lodash';
import { Abi, Address } from 'viem';
import { useExecuteFunction } from './useExecuteFunction';

type useUpdateProtocolActionFeesProps = {
  address: Address;
  chainId: number;
  depositFee: number;
  withdrawFee: number;
  restakeFee: number;
};

export const useUpdateProtocolActionFees = ({
  address,
  chainId,
  depositFee,
  withdrawFee,
  restakeFee,
}: useUpdateProtocolActionFeesProps) =>
  useExecuteFunction({
    abi: [...abi] as Abi,
    address,
    args: [depositFee, withdrawFee, restakeFee, []],
    chainId,
    eventNames: ['UpdateFees'],
    functionName: 'updateFees',
    enabled:
      isNumber(depositFee) && isNumber(withdrawFee) && isNumber(restakeFee),
  });
