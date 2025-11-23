import { isEmpty } from 'lodash';
import { PropsWithChildren, useContext, useReducer } from 'react';
import { Address, encodeAbiParameters, parseAbiParameters } from 'viem';
import { ActionMap, createContext } from './../../../state/helpers';

export type CreateCustomizationCustomRewardFormStateType = {
  rewardToken: Address | null;
  isReady: boolean;
  byteData: string;
};

export const initialState: CreateCustomizationCustomRewardFormStateType = {
  rewardToken: null,
  isReady: false,
  byteData: '',
};

export enum ActionTypes {
  SetRewardToken = 'SET_REWARD_TOKEN',
  Reset = 'RESET',
}

type CreateCustomizationCustomRewardFormStateActionPayloads = {
  [ActionTypes.SetRewardToken]: Address;
  [ActionTypes.Reset]: undefined;
};

export type CreateCustomizationCustomRewardFormStateActions =
  ActionMap<CreateCustomizationCustomRewardFormStateActionPayloads>[keyof ActionMap<CreateCustomizationCustomRewardFormStateActionPayloads>];

const reducer = (
  state: CreateCustomizationCustomRewardFormStateType,
  action: CreateCustomizationCustomRewardFormStateActions,
): CreateCustomizationCustomRewardFormStateType => {
  const _state = { ...state };
  switch (action.type) {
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

export const CreateCustomizationCustomRewardFormStateContext = createContext<
  CreateCustomizationCustomRewardFormStateType,
  CreateCustomizationCustomRewardFormStateActions
>(initialState);

export const useCreateCustomizationCustomRewardFormStateContext = () => {
  const context = useContext(CreateCustomizationCustomRewardFormStateContext);

  if (context === undefined)
    throw new Error(
      'useCustomRewardFormStateContext was used outside of its Provider',
    );

  return context;
};

const CustomRewardProvider = function ({ children }: PropsWithChildren) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <CreateCustomizationCustomRewardFormStateContext.Provider
      value={{ state, dispatch }}
    >
      {children}
    </CreateCustomizationCustomRewardFormStateContext.Provider>
  );
};

export default CustomRewardProvider;

const computeData = (state: CreateCustomizationCustomRewardFormStateType) => {
  const { rewardToken } = state;

  if (!rewardToken || isEmpty(rewardToken)) return '';

  return encodeAbiParameters(parseAbiParameters('address'), [rewardToken]);
};
