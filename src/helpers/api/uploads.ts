import { Address } from 'viem';
import apiUrl from './api';

const endpoint = 'uploads';

export enum UploadType {
  HEADER = 'header',
  LOGO = 'logo',
}

export type UploadImageParams = {
  type: UploadType;
  chainId: number;
  address: Address;
  signature: string;
  challenge: string;
  data: string;
};

export const uploadImage = async ({
  type,
  chainId,
  address,
  signature,
  challenge,
  data,
}: UploadImageParams) =>
  fetch(`${apiUrl}/${endpoint}/${chainId}/${address}`, {
    method: 'POST',
    headers: {
      ['Content-Type']: 'application/json',
    },
    body: JSON.stringify({ type, signature, challenge, data }),
  });
