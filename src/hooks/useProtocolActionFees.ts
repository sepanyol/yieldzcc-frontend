import abi from './../abis/staking-action-fees.abi.json';
import { Abi, Address } from 'viem';
import { useReadContracts } from 'wagmi';

type useProtocolActionFeesProps = {
  chainId: number;
  address: Address;
};
export const useProtocolActionFees = ({
  address,
  chainId,
}: useProtocolActionFeesProps) =>
  useReadContracts({
    contracts: [
      { address, chainId, abi: [...abi] as Abi, functionName: 'depositFee' },
      { address, chainId, abi: [...abi] as Abi, functionName: 'withdrawFee' },
      { address, chainId, abi: [...abi] as Abi, functionName: 'restakeFee' },
    ],
    query: {
      enabled: Boolean(address && chainId),
      select: ([depositFee, withdrawFee, restakeFee]) => ({
        depositFee: (depositFee.status === 'success'
          ? depositFee.result
          : 0) as number,
        withdrawFee: (withdrawFee.status === 'success'
          ? withdrawFee.result
          : 0) as number,
        restakeFee: (restakeFee.status === 'success'
          ? restakeFee.result
          : 0) as number,
      }),
    },
  });
