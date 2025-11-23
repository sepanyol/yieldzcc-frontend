import { isEmpty } from 'lodash';
import { PropsWithChildren, useContext, useReducer } from 'react';
import {
  Address,
  encodeAbiParameters,
  isAddress,
  parseAbiParameters,
} from 'viem';
import { ActionMap, createContext } from './../../../state/helpers';

export type CreateCustomizationOverTimeFormStateType = {
  lockPeriod: bigint;
  rewardToken: Address | null;
  totalRewards: bigint | null;
  isReady: boolean;
  byteData: string;
};

export const initialState: CreateCustomizationOverTimeFormStateType = {
  lockPeriod: BigInt(86400 * 30), // 30 days
  rewardToken: null,
  totalRewards: null,
  isReady: false,
  byteData: '',
};

export enum ActionTypes {
  SetLockPeriod = 'SET_LOCK_PERIOD',
  SetRewardToken = 'SET_REWARD_TOKEN',
  SetTotalRewards = 'SET_TOTAL_REWARDS',
  Reset = 'RESET',
}

type CreateCustomizationOverTimeFormStateActionPayloads = {
  [ActionTypes.SetLockPeriod]: bigint;
  [ActionTypes.SetRewardToken]: Address;
  [ActionTypes.SetTotalRewards]: bigint;
  [ActionTypes.Reset]: undefined;
};

export type CreateCustomizationOverTimeFormStateActions =
  ActionMap<CreateCustomizationOverTimeFormStateActionPayloads>[keyof ActionMap<CreateCustomizationOverTimeFormStateActionPayloads>];

const reducer = (
  state: CreateCustomizationOverTimeFormStateType,
  action: CreateCustomizationOverTimeFormStateActions,
): CreateCustomizationOverTimeFormStateType => {
  const _state = { ...state };
  switch (action.type) {
    case ActionTypes.SetLockPeriod:
      _state.lockPeriod = action.payload;
      _state.byteData = computeData(_state);
      _state.isReady = !isEmpty(_state.byteData);
      return { ..._state };

    case ActionTypes.SetRewardToken:
      _state.rewardToken = action.payload;
      _state.byteData = computeData(_state);
      _state.isReady = !isEmpty(_state.byteData);
      return { ..._state };

    case ActionTypes.SetTotalRewards:
      _state.totalRewards = action.payload;
      _state.byteData = computeData(_state);
      _state.isReady = !isEmpty(_state.byteData);
      return { ..._state };

    case ActionTypes.Reset:
      return { ...initialState };

    default:
      return state;
  }
};

export const CreateCustomizationOverTimeFormStateContext = createContext<
  CreateCustomizationOverTimeFormStateType,
  CreateCustomizationOverTimeFormStateActions
>(initialState);

export const useCreateCustomizationOverTimeFormStateContext = () => {
  const context = useContext(CreateCustomizationOverTimeFormStateContext);

  if (context === undefined)
    throw new Error(
      'useOverTimeFormStateContext was used outside of its Provider',
    );

  return context;
};

const OverTimeProvider = function ({ children }: PropsWithChildren) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <CreateCustomizationOverTimeFormStateContext.Provider
      value={{ state, dispatch }}
    >
      {children}
    </CreateCustomizationOverTimeFormStateContext.Provider>
  );
};

export default OverTimeProvider;

const computeData = (state: CreateCustomizationOverTimeFormStateType) => {
  const { lockPeriod, rewardToken, totalRewards } = state;

  if (
    typeof lockPeriod != 'bigint' ||
    lockPeriod == 0n ||
    !rewardToken ||
    !isAddress(rewardToken) ||
    isEmpty(rewardToken) ||
    !totalRewards ||
    typeof totalRewards != 'bigint' ||
    totalRewards == 0n
  )
    return '';

  return encodeAbiParameters(parseAbiParameters('uint256,address,uint64'), [
    totalRewards,
    rewardToken,
    lockPeriod,
  ]);
};
