import { isEmpty } from 'lodash';
import { PropsWithChildren, useContext, useReducer } from 'react';
import {
  Address,
  encodeAbiParameters,
  isAddress,
  parseAbiParameters,
} from 'viem';
import { ActionMap, createContext } from './../../../state/helpers';

export type CreateCustomizationTimeLockFormStateType = {
  lockPeriod: bigint;
  rewardToken: Address | null;
  isReady: boolean;
  byteData: string;
};

export const initialState: CreateCustomizationTimeLockFormStateType = {
  lockPeriod: BigInt(86400 * 30), // 30 days
  rewardToken: null,
  isReady: false,
  byteData: '',
};

export enum ActionTypes {
  SetLockPeriod = 'SET_LOCK_PERIOD',
  SetRewardToken = 'SET_REWARD_TOKEN',
  Reset = 'RESET',
}

type CreateCustomizationTimeLockFormStateActionPayloads = {
  [ActionTypes.SetLockPeriod]: bigint;
  [ActionTypes.SetRewardToken]: Address;
  [ActionTypes.Reset]: undefined;
};

export type CreateCustomizationTimeLockFormStateActions =
  ActionMap<CreateCustomizationTimeLockFormStateActionPayloads>[keyof ActionMap<CreateCustomizationTimeLockFormStateActionPayloads>];

const reducer = (
  state: CreateCustomizationTimeLockFormStateType,
  action: CreateCustomizationTimeLockFormStateActions,
): CreateCustomizationTimeLockFormStateType => {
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

    case ActionTypes.Reset:
      return { ...initialState };

    default:
      return state;
  }
};

export const CreateCustomizationTimeLockFormStateContext = createContext<
  CreateCustomizationTimeLockFormStateType,
  CreateCustomizationTimeLockFormStateActions
>(initialState);

export const useCreateCustomizationTimeLockFormStateContext = () => {
  const context = useContext(CreateCustomizationTimeLockFormStateContext);

  if (context === undefined)
    throw new Error(
      'useTimeLockFormStateContext was used outside of its Provider',
    );

  return context;
};

const TimeLockProvider = function ({ children }: PropsWithChildren) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <CreateCustomizationTimeLockFormStateContext.Provider
      value={{ state, dispatch }}
    >
      {children}
    </CreateCustomizationTimeLockFormStateContext.Provider>
  );
};

export default TimeLockProvider;

const computeData = (state: CreateCustomizationTimeLockFormStateType) => {
  const { lockPeriod, rewardToken } = state;

  if (
    typeof lockPeriod != 'bigint' ||
    lockPeriod == 0n ||
    !rewardToken ||
    !isAddress(rewardToken) ||
    isEmpty(rewardToken)
  )
    return '';

  return encodeAbiParameters(parseAbiParameters('address,uint64'), [
    rewardToken,
    lockPeriod,
  ]);
};
