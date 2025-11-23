import { Address } from 'viem';
import { BaseListResponse, BaseResponse } from './api';
import { ProtocolToken } from './token';

export enum ProtocolType {
  null,
  SIMPLE,
  LOCKED,
  FEEABLE,
  OVERTIME,
  CUSTOM_REWARD,
}

export const protocolDataForType: {
  [type: number]: { type: string; label: string; formType: string }[];
} = {
  [ProtocolType.SIMPLE]: [],
  [ProtocolType.LOCKED]: [
    { type: 'address', label: 'Reward token address', formType: 'address' },
    { type: 'uint64', label: 'Lock period (in seconds)', formType: 'number' },
  ],
  [ProtocolType.FEEABLE]: [
    {
      formType: 'number',
      label: 'Deposit Fee (BPS => 100 = 1%, 1000 = 10%)',
      type: 'uint16',
    },
    {
      formType: 'number',
      label: 'Withdraw Fee (BPS => 100 = 1%, 1000 = 10%)',
      type: 'uint16',
    },
    {
      formType: 'number',
      label: 'Re-staking Fee (BPS => 100 = 1%, 1000 = 10%)',
      type: 'uint16',
    },
  ],
  [ProtocolType.OVERTIME]: [
    { type: 'uint256', label: 'Total reward amount', formType: 'number' },
    { type: 'address', label: 'Reward token address', formType: 'address' },
    { type: 'uint64', label: 'Duration (in seconds)', formType: 'number' },
  ],
  [ProtocolType.CUSTOM_REWARD]: [
    { type: 'address', label: 'Reward token address', formType: 'address' },
  ],
};

export type Protocol = {
  address: Address;
  type: ProtocolType;
  heroImageUrl: string;
  heroImagePending: boolean;
  logoImageUrl: string;
  logoImagePending: boolean;
  chainId: number;
  owner: Address;

  stakingToken: ProtocolToken;
  rewardToken: ProtocolToken;

  apy: number;

  staked: bigint;
  rewards: bigint;

  color: string;
  // tokenPrice?
  tvl?: number;
};

export type ProtocolNetwork = {
  name: string;
  id: number;
};

export type ProtocolTypeType = {
  name: string;
  description: string;
  type: ProtocolType;
  address: Address;
  data: string;
};

export type ProtocolResponse = BaseResponse<Protocol>;
export type ProtocolsResponse = BaseListResponse<Protocol>;
export type ProtocolNetworksResponse = BaseListResponse<ProtocolNetwork>;
export type ProtocolTypesResponse = BaseListResponse<ProtocolTypeType>;
