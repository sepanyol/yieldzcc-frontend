import { PropsWithChildren, useContext, useReducer } from 'react';
import { ActionMap, createContext } from './../../state/helpers';

export type ActionFeesConfigFormStateType = {
  isLoading: boolean;
  depositFee: number;
  restakeFee: number;
  withdrawFee: number;
  depositFeeDraft: number | null;
  restakeFeeDraft: number | null;
  withdrawFeeDraft: number | null;
  hasChanges: boolean;
};

export const initialState: ActionFeesConfigFormStateType = {
  isLoading: true,
  depositFee: 0,
  restakeFee: 0,
  withdrawFee: 0,
  depositFeeDraft: null,
  restakeFeeDraft: null,
  withdrawFeeDraft: null,
  hasChanges: false,
};

export enum ActionTypes {
  // loader
  EnableLoading = 'ENABLE_LOADING',
  DisableLoading = 'DISABLE_LOADING',
  SetFees = 'SET_FEES',
  SetDepositFeeDraft = 'SET_DEPOSIT_FEE_DRAFT',
  SetRestakeFeeDraft = 'SET_RESTAKE_FEE_DRAFT',
  SetWithdrawFeeDraft = 'SET_WITHDRAW_FEE_DRAFT',
  ApplyDraftAndReset = 'APPLY_DRAFT_AND_RESET',
  ResetDraft = 'RESET_DRAFT',
}

type ActionFeesConfigFormStateActionPayloads = {
  [ActionTypes.EnableLoading]: undefined;
  [ActionTypes.DisableLoading]: undefined;
  [ActionTypes.SetFees]: {
    depositFee: number;
    restakeFee: number;
    withdrawFee: number;
  };
  [ActionTypes.SetDepositFeeDraft]: number | null;
  [ActionTypes.SetRestakeFeeDraft]: number | null;
  [ActionTypes.SetWithdrawFeeDraft]: number | null;
  [ActionTypes.ApplyDraftAndReset]: undefined;
  [ActionTypes.ResetDraft]: undefined;
};

export type ActionFeesConfigFormStateActions =
  ActionMap<ActionFeesConfigFormStateActionPayloads>[keyof ActionMap<ActionFeesConfigFormStateActionPayloads>];

const reducer = (
  state: ActionFeesConfigFormStateType,
  action: ActionFeesConfigFormStateActions,
): ActionFeesConfigFormStateType => {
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

    case ActionTypes.SetFees:
      return {
        ...state,
        ...action.payload,
        depositFeeDraft: action.payload.depositFee,
        withdrawFeeDraft: action.payload.withdrawFee,
        restakeFeeDraft: action.payload.restakeFee,
      };

    case ActionTypes.SetDepositFeeDraft: {
      const _state = { ...state, depositFeeDraft: action.payload };

      return {
        ..._state,
        hasChanges: hasChanges(_state),
      };
    }

    case ActionTypes.SetRestakeFeeDraft: {
      const _state = { ...state, restakeFeeDraft: action.payload };

      return {
        ..._state,
        hasChanges: hasChanges(_state),
      };
    }

    case ActionTypes.SetWithdrawFeeDraft: {
      const _state = { ...state, withdrawFeeDraft: action.payload };
      return {
        ..._state,
        hasChanges: hasChanges(_state),
      };
    }

    case ActionTypes.ApplyDraftAndReset:
      return {
        ...state,
        depositFee: state.depositFeeDraft!,
        restakeFee: state.restakeFeeDraft!,
        withdrawFee: state.withdrawFeeDraft!,
        hasChanges: false,
      };

    case ActionTypes.ResetDraft:
      return {
        ...state,
        depositFeeDraft: state.depositFee,
        restakeFeeDraft: state.restakeFee,
        withdrawFeeDraft: state.withdrawFee,
        hasChanges: false,
      };

    default:
      return state;
  }
};

export const ActionFeesConfigFormStateContext = createContext<
  ActionFeesConfigFormStateType,
  ActionFeesConfigFormStateActions
>(initialState);

export const useActionFeesConfigFormStateContext = () => {
  const context = useContext(ActionFeesConfigFormStateContext);

  if (context === undefined)
    throw new Error(
      'useActionFeesConfigFormStateContext was used outside of its Provider',
    );

  return context;
};

const FeeConfigProvider = ({ children }: PropsWithChildren) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <ActionFeesConfigFormStateContext.Provider value={{ state, dispatch }}>
      {children}
    </ActionFeesConfigFormStateContext.Provider>
  );
};

export default FeeConfigProvider;

const hasChanges = (state: ActionFeesConfigFormStateType) =>
  state.depositFee !== state.depositFeeDraft ||
  state.restakeFee !== state.restakeFeeDraft ||
  state.withdrawFee !== state.withdrawFeeDraft;
