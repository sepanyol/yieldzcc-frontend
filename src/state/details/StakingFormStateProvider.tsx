import { Dispatch, PropsWithChildren, useContext, useReducer } from 'react';
import { formatUnits, parseUnits } from 'viem';
import { ActionMap, createContext } from '../helpers';

export enum ProtocolDetailsMode {
  STAKE,
  WITHDRAW,
}

export type StakingFormStateType = {
  isLoading: boolean;
  mode: ProtocolDetailsMode;

  depositAmountEntered: string;
  depositAmountEnteredAsBigInt: bigint;
  maxDepositAmount: bigint;
  useMaxDepositAmount: boolean;
  withdrawAmountEntered: string;
  withdrawAmountEnteredAsBigInt: bigint;
  maxWithdrawAmount: bigint;
  useMaxWithdrawAmount: boolean;

  errorAmountEnteredSucceedsBalance: boolean;
};

export const initialState: StakingFormStateType = {
  isLoading: true,
  mode: ProtocolDetailsMode.STAKE,

  // deposit
  depositAmountEntered: '',
  depositAmountEnteredAsBigInt: 0n,
  maxDepositAmount: 0n,
  useMaxDepositAmount: false,

  // withdraw
  withdrawAmountEntered: '',
  withdrawAmountEnteredAsBigInt: 0n,
  maxWithdrawAmount: 0n,
  useMaxWithdrawAmount: false,

  // errors
  errorAmountEnteredSucceedsBalance: false,
};

// actions
export enum ActionTypes {
  // loader
  EnableLoading = 'ENABLE_LOADING',
  DisableLoading = 'DISABLE_LOADING',

  ChangeModeToDeposit = 'CHANGE_MODE_TO_DEPOSIT',
  ChangeModeToWithdraw = 'CHANGE_MODE_TO_WITHDRAW',

  ResetAmountsEntered = 'RESET_AMOUNTS_ENTERED',
  SetDepositAmountEntered = 'SET_DEPOSIT_AMOUNT_ENTERED',
  SetWithdrawAmountEntered = 'SET_WITHDRAW_AMOUNT_ENTERED',
  SetMaxDepositAmount = 'SET_MAX_DEPOSIT_AMOUNT',
  UseMaxDepositAmount = 'USE_MAX_DEPOSIT_AMOUNT',
  SetMaxWithdrawAmount = 'SET_MAX_WITHDRAW_AMOUNT',
  UseMaxWithdrawAmount = 'USE_MAX_WITHDRAW_AMOUNT',

  Reset = 'RESET',
}

type StakingFormStateActionPayloads = {
  // loader
  [ActionTypes.EnableLoading]: undefined;
  [ActionTypes.DisableLoading]: undefined;

  // change mode
  [ActionTypes.ChangeModeToDeposit]: undefined;
  [ActionTypes.ChangeModeToWithdraw]: undefined;

  // amounts
  [ActionTypes.ResetAmountsEntered]: undefined;
  [ActionTypes.SetDepositAmountEntered]: { value: string; decimals: number };
  [ActionTypes.SetWithdrawAmountEntered]: { value: string; decimals: number };
  [ActionTypes.SetMaxDepositAmount]: bigint;
  [ActionTypes.SetMaxWithdrawAmount]: bigint;
  [ActionTypes.UseMaxDepositAmount]: number; // decimals
  [ActionTypes.UseMaxWithdrawAmount]: number; // decimals

  [ActionTypes.Reset]: undefined;
};

export type StakingFormStateActions =
  ActionMap<StakingFormStateActionPayloads>[keyof ActionMap<StakingFormStateActionPayloads>];

const reducer = (
  state: StakingFormStateType,
  action: StakingFormStateActions,
): StakingFormStateType => {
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

    case ActionTypes.ChangeModeToDeposit:
      return {
        ...state,
        mode: ProtocolDetailsMode.STAKE,
        withdrawAmountEntered: '',
        withdrawAmountEnteredAsBigInt: 0n,
        useMaxWithdrawAmount: false,
        errorAmountEnteredSucceedsBalance: false,
      };

    case ActionTypes.ChangeModeToWithdraw:
      return {
        ...state,
        mode: ProtocolDetailsMode.WITHDRAW,
        depositAmountEntered: '',
        depositAmountEnteredAsBigInt: 0n,
        useMaxDepositAmount: false,
        errorAmountEnteredSucceedsBalance: false,
      };

    case ActionTypes.SetDepositAmountEntered:
      const depositAmountEnteredAsBigInt = parseUnits(
        action.payload.value,
        action.payload.decimals,
      );
      return {
        ...state,
        useMaxDepositAmount: false,
        depositAmountEntered: action.payload.value,
        depositAmountEnteredAsBigInt,
        errorAmountEnteredSucceedsBalance:
          depositAmountEnteredAsBigInt > state.maxDepositAmount,
      };

    case ActionTypes.SetWithdrawAmountEntered:
      const withdrawAmountEnteredAsBigInt = parseUnits(
        action.payload.value,
        action.payload.decimals,
      );
      return {
        ...state,
        useMaxWithdrawAmount: false,
        withdrawAmountEntered: action.payload.value,
        withdrawAmountEnteredAsBigInt,
        errorAmountEnteredSucceedsBalance:
          withdrawAmountEnteredAsBigInt > state.maxWithdrawAmount,
      };

    case ActionTypes.SetMaxDepositAmount:
      return {
        ...state,
        maxDepositAmount: action.payload,
      };

    case ActionTypes.SetMaxWithdrawAmount:
      return {
        ...state,
        maxWithdrawAmount: action.payload,
      };

    case ActionTypes.UseMaxDepositAmount:
      return {
        ...state,
        useMaxDepositAmount: true,
        depositAmountEntered: formatUnits(
          state.maxDepositAmount,
          action.payload,
        ),
        depositAmountEnteredAsBigInt: state.maxDepositAmount,
      };

    case ActionTypes.UseMaxWithdrawAmount:
      return {
        ...state,
        useMaxWithdrawAmount: true,
        withdrawAmountEntered: formatUnits(
          state.maxWithdrawAmount,
          action.payload,
        ),
        withdrawAmountEnteredAsBigInt: state.maxWithdrawAmount,
      };

    case ActionTypes.ResetAmountsEntered:
      return {
        ...state,
        depositAmountEntered: '',
        depositAmountEnteredAsBigInt: 0n,
        withdrawAmountEntered: '',
        withdrawAmountEnteredAsBigInt: 0n,
        useMaxDepositAmount: false,
        useMaxWithdrawAmount: false,
      };
    default:
      return state;
  }
};

const sideEffects =
  (dispatch: Dispatch<any>) => (action: StakingFormStateActions) => {
    switch (action.type) {
      default:
        dispatch(action);
    }
  };

export const StakingFormStateContext = createContext<
  StakingFormStateType,
  StakingFormStateActions
>(initialState);

export const useStakingFormStateContext = () => {
  const context = useContext(StakingFormStateContext);
  if (context === undefined)
    throw new Error(
      'useStakingFormStateContext was used outside of its Provider',
    );
  return context;
};

const StakingFormStateProvider = function ({ children }: PropsWithChildren) {
  // state & reducer
  const [state, dispatch] = useReducer(reducer, initialState);

  // provider
  return (
    <StakingFormStateContext.Provider
      value={{ state, dispatch: sideEffects(dispatch) }}
    >
      {children}
    </StakingFormStateContext.Provider>
  );
};

export default StakingFormStateProvider;
