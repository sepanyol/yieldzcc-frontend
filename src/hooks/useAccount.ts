/* eslint-disable rulesdir/no-undefined-or */
import {
  UseAccountReturnType as UseAccountReturnTypeWagmi,
  useAccount as useAccountWagmi,
} from 'wagmi';
import { SupportedChainIds } from '../helpers/networks';

type ReplaceChainId<T> = T extends { chainId: number }
  ? Omit<T, 'chainId'> & { chainId: SupportedChainIds | undefined }
  : T extends { chainId: number | undefined }
    ? Omit<T, 'chainId'> & { chainId: SupportedChainIds | undefined }
    : T;

type UseAccountReturnType = ReplaceChainId<UseAccountReturnTypeWagmi>;

export const useAccount = (): UseAccountReturnType => useAccountWagmi();
