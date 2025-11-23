import { PropsWithChildren, useContext, useReducer } from 'react';
import { Address } from 'viem';
import { ActionMap, createContext } from '../helpers';
import { ProtocolType, ProtocolTypeType } from './../../types/protocol';

export type CreateStakingType = {
  type: ProtocolType;
  stakingToken: Address;
};

export type CreateSimpleStakingType = CreateStakingType & {
  type: ProtocolType.SIMPLE;
};

export type CreateCustomRewardStakingType = CreateStakingType & {
  type: ProtocolType.CUSTOM_REWARD;
  rewardToken: Address;
};

export type CreateTimeLockStakingType = CreateStakingType & {
  type: ProtocolType.LOCKED;
  rewardToken: Address;
  lockPeriod: number; // lock period in seconds
};

export type CreateOverTimeStakingType = CreateStakingType & {
  type: ProtocolType.OVERTIME;
  totalRewards: bigint;
  rewardToken: Address;
  lockPeriod: number;
};

export type CreateActionFeesStakingType = CreateStakingType & {
  type: ProtocolType.FEEABLE;
  // BPS: 100 = 1%, 1000 = 10%
  depositFee: number;
  withdrawFee: number;
  restakeFee: number;
};

export type CreationType =
  | CreateSimpleStakingType
  | CreateCustomRewardStakingType
  | CreateTimeLockStakingType
  | CreateOverTimeStakingType
  | CreateActionFeesStakingType;

export type CreateStateType = {
  enableCreateButton: boolean;

  isLoading: boolean;
  isCreating: boolean;
  isSuccess: boolean;
  isError: boolean;
  error: string | null;

  chainId: number | null;
  stakingToken: Address | null;
  type: ProtocolType | null;

  draft: CreationType | null;
  draftData: string | null;

  types: ProtocolTypeType[] | null;
};

const initialState: CreateStateType = {
  enableCreateButton: false,

  isLoading: true,
  isCreating: false,
  isSuccess: false,
  isError: false,
  error: null,
  chainId: null,
  stakingToken: null,
  type: null,

  draft: null,
  draftData: null,

  types: null,
};

export enum ActionTypes {
  // loader
  EnableLoading = 'ENABLE_LOADING',
  DisableLoading = 'DISABLE_LOADING',

  Reset = 'RESET',

  UpdateChainId = 'UPDATE_CHAIN_ID',
  ClearChainId = 'CLEAR_CHAIN_ID',
  UpdateTokenAddress = 'UPDATE_TOKEN_ADDRESS',
  ClearTokenAddress = 'CLEAR_TOKEN_ADDRESS',
  UpdateType = 'UPDATE_TYPE',
  ClearType = 'CLEAR_TYPE',

  UpdateTypesForChain = 'UPDATE_TYPES_FOR_CHAIN',
  ClearTypesForChain = 'CLEAR_TYPES_FOR_CHAIN',

  UpdateDraft = 'UPDATE_DRAFT',
  UpdateDraftData = 'UPDATE_DRAFT_DATA',
  ClearDraft = 'CLEAR_DRAFT',
}

type CreateStateActionPayloads = {
  // loader
  [ActionTypes.EnableLoading]: undefined;
  [ActionTypes.DisableLoading]: undefined;

  [ActionTypes.Reset]: undefined;

  [ActionTypes.UpdateTokenAddress]: {
    stakingToken: Address;
    chainId: number;
  };
  [ActionTypes.ClearTokenAddress]: undefined;
  [ActionTypes.UpdateChainId]: number;
  [ActionTypes.ClearChainId]: undefined;
  [ActionTypes.UpdateType]: ProtocolType;
  [ActionTypes.ClearType]: undefined;

  [ActionTypes.UpdateTypesForChain]: ProtocolTypeType[];
  [ActionTypes.ClearTypesForChain]: undefined;

  [ActionTypes.UpdateDraft]: undefined;
  [ActionTypes.UpdateDraftData]: string | null;
  [ActionTypes.ClearDraft]: undefined;
};

export type CreateStateActions =
  ActionMap<CreateStateActionPayloads>[keyof ActionMap<CreateStateActionPayloads>];

const reducer = (
  state: CreateStateType,
  action: CreateStateActions,
): CreateStateType => {
  switch (action.type) {
    case ActionTypes.EnableLoading:
      return { ...state, isLoading: true };

    case ActionTypes.DisableLoading:
      return { ...state, isLoading: false };

    case ActionTypes.UpdateTokenAddress:
      return {
        ...state,
        stakingToken: action.payload.stakingToken,
        draft: null,
      };

    case ActionTypes.ClearTokenAddress:
      return {
        ...state,
        stakingToken: null,
        draft: null,
      };

    case ActionTypes.UpdateChainId:
      return {
        ...state,
        chainId: action.payload,
        type:
          (state.types || []).filter(
            (_) => state.type && _.type === state.type,
          )[0]?.type || null,
        draft: null,
        draftData: null,
      };

    case ActionTypes.ClearChainId:
      return {
        ...state,
        chainId: null,
        draft: null,
        draftData: null,
      };

    case ActionTypes.UpdateType:
      return {
        ...state,
        type: action.payload,
        draft: null,
        draftData: null,
      };

    case ActionTypes.ClearType:
      return {
        ...state,
        type: null,
        draft: null,
        draftData: null,
      };

    case ActionTypes.UpdateTypesForChain:
      return {
        ...state,
        types: action.payload,
        type:
          action.payload.filter((_) => state.type && _.type === state.type)[0]
            ?.type || null,
        draft: null,
        draftData: null,
      };

    case ActionTypes.UpdateDraftData:
      return {
        ...state,
        draftData: action.payload,
      };

    case ActionTypes.UpdateDraft:
      const draft =
        state.chainId && state.type && state.stakingToken
          ? ({
              type: state.type,
              stakingToken: state.stakingToken,
            } as CreationType)
          : null;

      return {
        ...state,
        draft,
        enableCreateButton: state.type
          ? state.type === ProtocolType.SIMPLE
            ? Boolean(draft)
            : Boolean(state.draft && state.draftData)
          : false,
      };

    case ActionTypes.Reset:
      return { ...initialState };

    default:
      return state;
  }
};

export const CreateStateContext = createContext<
  CreateStateType,
  CreateStateActions
>(initialState);

export const useCreateStateContext = () => {
  const context = useContext(CreateStateContext);
  if (context === undefined)
    throw new Error('useCreateStateContext was used outside of its Provider');
  return context;
};

const CreateStateProvider = function ({ children }: PropsWithChildren) {
  // state & reducer
  const [state, dispatch] = useReducer(reducer, initialState);

  // provider
  return (
    <CreateStateContext.Provider value={{ state, dispatch }}>
      {children}
    </CreateStateContext.Provider>
  );
};

export default CreateStateProvider;
