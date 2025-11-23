import { AddressZero } from '@ethersproject/constants';
import { Contract, ContractInterface } from '@ethersproject/contracts';
import { JsonRpcProvider } from '@ethersproject/providers';
import { isAddress } from './addresses';

export const getContract = (
  address: string,
  ABI: ContractInterface,
  provider: JsonRpcProvider,
  account?: string,
): Contract => {
  if (!isAddress(address) || address === AddressZero)
    throw Error(`Invalid 'address' parameter '${address}'.`);

  return new Contract(
    address,
    ABI,
    account ? provider.getSigner(account).connectUnchecked() : provider,
  );
};
