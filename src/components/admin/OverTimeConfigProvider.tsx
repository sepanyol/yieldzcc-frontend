import { PropsWithChildren, useContext, useReducer } from 'react';
import { Address, zeroAddress } from 'viem';
import { ActionMap, createContext } from './../../state/helpers';

export type OverTimeConfigFormStateType = {
  isLoading: boolean;
  lockPeriod: bigint;
  rewardToken: Address;
  totalRewards: bigint;
  lockPeriodDraft: bigint | null;
  rewardTokenDraft: Address | null;
  totalRewardsDraft: bigint | null;
  hasChanges: boolean;
};

export const initialState: OverTimeConfigFormStateType = {
  isLoading: true,
  lockPeriod: 0n,
  rewardToken: zeroAddress,
  totalRewards: 0n,
  lockPeriodDraft: null,
  rewardTokenDraft: null,
  totalRewardsDraft: null,
  hasChanges: false,
};

export enum ActionTypes {
  // loader
  EnableLoading = 'ENABLE_LOADING',
  DisableLoading = 'DISABLE_LOADING',
  SetOverTimeConfig = 'SET_OVER_TIME_CONFIG',
  SetLockPeriodDraft = 'SET_LOCK_PERIOD_DRAFT',
  SetRewardTokenDraft = 'SET_REWARD_TOKEN_DRAFT',
  SetTotalRewardsDraft = 'SET_TOTAL_REWARDS_DRAFT',
  ApplyDraft = 'APPLY_DRAFT',
  ResetDraft = 'RESET_DRAFT',
  Reset = 'RESET',
}

type OverTimeConfigFormStateActionPayloads = {
  [ActionTypes.EnableLoading]: undefined;
  [ActionTypes.DisableLoading]: undefined;
  [ActionTypes.SetOverTimeConfig]: {
    lockPeriod: bigint;
    rewardToken: Address;
    totalRewards: bigint;
  };
  [ActionTypes.SetLockPeriodDraft]: bigint;
  [ActionTypes.SetRewardTokenDraft]: Address;
  [ActionTypes.SetTotalRewardsDraft]: bigint;
  [ActionTypes.ApplyDraft]: undefined;
  [ActionTypes.ResetDraft]: undefined;
  [ActionTypes.Reset]: undefined;
};

export type OverTimeConfigFormStateActions =
  ActionMap<OverTimeConfigFormStateActionPayloads>[keyof ActionMap<OverTimeConfigFormStateActionPayloads>];

const reducer = (
  state: OverTimeConfigFormStateType,
  action: OverTimeConfigFormStateActions,
): OverTimeConfigFormStateType => {
  switch (action.type) {
    case ActionTypes.EnableLoading:
      return {
        ...state,
        isLoading: true,
      };

    case ActionTypes.DisableLoading:
      return {
        ...state,
        isLoading: false,
      };

    case ActionTypes.SetLockPeriodDraft: {
      const _state = {
        ...state,
        lockPeriodDraft: action.payload,
      };
      return { ..._state, hasChanges: hasChanges(_state) };
    }

    case ActionTypes.SetRewardTokenDraft: {
      const _state = {
        ...state,
        rewardTokenDraft: action.payload,
      };
      return { ..._state, hasChanges: hasChanges(_state) };
    }

    case ActionTypes.SetTotalRewardsDraft: {
      const _state = {
        ...state,
        totalRewardsDraft: action.payload,
      };
      return { ..._state, hasChanges: hasChanges(_state) };
    }

    case ActionTypes.SetOverTimeConfig:
      return {
        ...state,
        ...action.payload,
        lockPeriodDraft: action.payload.lockPeriod,
        rewardTokenDraft: action.payload.rewardToken,
        totalRewardsDraft: action.payload.totalRewards,
      };

    case ActionTypes.ApplyDraft:
      return {
        ...state,
        lockPeriod: state.lockPeriodDraft!,
        rewardToken: state.rewardTokenDraft!,
        totalRewards: state.totalRewardsDraft!,
        hasChanges: false,
      };

    case ActionTypes.ResetDraft:
      return {
        ...state,
        lockPeriodDraft: state.lockPeriod,
        rewardTokenDraft: state.rewardToken,
        totalRewardsDraft: state.totalRewards,
        hasChanges: false,
      };

    case ActionTypes.Reset:
      return {
        ...initialState,
      };

    default:
      return state;
  }
};

export const OverTimeConfigFormStateContext = createContext<
  OverTimeConfigFormStateType,
  OverTimeConfigFormStateActions
>(initialState);

export const useOverTimeConfigFormStateContext = () => {
  const context = useContext(OverTimeConfigFormStateContext);

  if (context === undefined)
    throw new Error(
      'useOverTimeConfigFormStateContext was used outside of its Provider',
    );

  return context;
};
const OverTimeConfigProvider = function ({ children }: PropsWithChildren) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <OverTimeConfigFormStateContext.Provider value={{ state, dispatch }}>
      {children}
    </OverTimeConfigFormStateContext.Provider>
  );
};

export default OverTimeConfigProvider;

const hasChanges = (state: OverTimeConfigFormStateType) =>
  state.lockPeriod !== state.lockPeriodDraft ||
  state.rewardToken !== state.rewardTokenDraft ||
  state.totalRewards !== state.totalRewardsDraft;
