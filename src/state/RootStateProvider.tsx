import { Token } from './../types/token';
import { PropsWithChildren, useContext, useReducer } from 'react';
import { Address } from 'viem';
import { ActionMap, createContext } from './helpers';

type RootStateType = {
  isLoading: boolean;
  tokens: {
    [key: Token['chainId']]: {
      [key: Token['address']]: Token | null;
    };
  };
};

const initialState: RootStateType = {
  isLoading: true,
  tokens: {},
};

// actions
export enum ActionTypes {
  EnableLoading = 'ENABLE_LOADING',
  DisableLoading = 'DISABLE_LOADING',

  AddTokenStart = 'ADD_TOKEN_START',
  AddTokenFinish = 'ADD_TOKEN_FINISH',
}

type RootStateActionPayloads = {
  [ActionTypes.EnableLoading]: undefined;
  [ActionTypes.DisableLoading]: undefined;

  [ActionTypes.AddTokenStart]: { address: Address; chainId: number };
  [ActionTypes.AddTokenFinish]: Token;
};

export type RootStateActions =
  ActionMap<RootStateActionPayloads>[keyof ActionMap<RootStateActionPayloads>];

const reducer = (
  state: RootStateType,
  action: RootStateActions,
): RootStateType => {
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

    case ActionTypes.AddTokenStart:
      return {
        ...state,
        tokens: {
          [action.payload.chainId]: {
            ...(state.tokens[action.payload.chainId] || {}),
            [action.payload.address]: null,
          },
        },
      };

    case ActionTypes.AddTokenFinish:
      return {
        ...state,
        tokens: {
          [action.payload.chainId]: {
            ...state.tokens[action.payload.chainId],
            [action.payload.address]: action.payload,
          },
        },
      };

    default:
      return state;
  }
};

export const useRootStateContext = () => {
  const context = useContext(RootStateContext);
  if (context === undefined)
    throw new Error('useRootStateContext was used outside of its Provider');
  return context;
};

export const RootStateContext = createContext<RootStateType, RootStateActions>(
  initialState,
);

const RootStateProvider = function ({ children }: PropsWithChildren) {
  // state & reducer
  const [state, dispatch] = useReducer(reducer, initialState);

  // provider
  return (
    <RootStateContext.Provider value={{ state, dispatch }}>
      {children}
    </RootStateContext.Provider>
  );
};

export default RootStateProvider;
