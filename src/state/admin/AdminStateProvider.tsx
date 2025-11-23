import { PropsWithChildren, useContext, useReducer } from 'react';
import { formatUnits, parseUnits } from 'viem';
import { ActionMap, createContext } from '../helpers';

export type IpfsMetadata = {
  imageHeader: string;
  imageLogo: string;
  colorBase: string;
};

export type AdminStateType = {
  isLoading: boolean;
  ipfsMetadata: IpfsMetadata | null;
  ipfsMetadataDraft: IpfsMetadata | null;

  amountEntered: string;
  amountEnteredAsBigInt: bigint;
  maxAmount: bigint;
  useMaxAmount: boolean;
  errorAmountEnteredSucceedsBalance: boolean;
};

export const initialState: AdminStateType = {
  isLoading: true,
  ipfsMetadata: null,
  ipfsMetadataDraft: null,

  amountEntered: '',
  amountEnteredAsBigInt: 0n,
  maxAmount: 0n,
  useMaxAmount: false,
  errorAmountEnteredSucceedsBalance: false,
};

export enum ActionTypes {
  // loader
  EnableLoading = 'ENABLE_LOADING',
  DisableLoading = 'DISABLE_LOADING',

  UpdateDraft = 'UPDATE_DRAFT',
  ClearDraft = 'CLEAR_DRAFT',

  // inject
  UpdateAmount = 'UPDATE_AMOUNT',
  UpdateMaxAmount = 'UPDATE_MAX_AMOUNT',
  UseMaxAmount = 'USE_MAX_AMOUNT',
  ResetAmount = 'RESET_AMOUNT',
}

type AdminStateActionPayloads = {
  // loader
  [ActionTypes.EnableLoading]: undefined;
  [ActionTypes.DisableLoading]: undefined;

  [ActionTypes.UpdateAmount]: { value: string; decimals: number };
  [ActionTypes.ResetAmount]: undefined;
  [ActionTypes.UpdateMaxAmount]: bigint;
  [ActionTypes.UseMaxAmount]: number; // decimals
};

export type AdminStateActions =
  ActionMap<AdminStateActionPayloads>[keyof ActionMap<AdminStateActionPayloads>];

const reducer = (
  state: AdminStateType,
  action: AdminStateActions,
): AdminStateType => {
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

    case ActionTypes.UpdateAmount:
      const amountEnteredAsBigInt = parseUnits(
        action.payload.value,
        action.payload.decimals,
      );
      return {
        ...state,
        useMaxAmount: false,
        amountEntered: action.payload.value,
        amountEnteredAsBigInt,
        errorAmountEnteredSucceedsBalance:
          amountEnteredAsBigInt > state.maxAmount,
      };

    case ActionTypes.UpdateMaxAmount:
      return {
        ...state,
        maxAmount: action.payload,
      };

    case ActionTypes.UseMaxAmount:
      return {
        ...state,
        useMaxAmount: true,
        amountEntered: formatUnits(state.maxAmount, action.payload),
        amountEnteredAsBigInt: state.maxAmount,
      };

    case ActionTypes.ResetAmount:
      return {
        ...state,
        amountEntered: '',
        amountEnteredAsBigInt: 0n,
        useMaxAmount: false,
      };

    default:
      return state;
  }
};

export const AdminStateContext = createContext<
  AdminStateType,
  AdminStateActions
>(initialState);

export const useAdminStateContext = () => {
  const context = useContext(AdminStateContext);
  if (context === undefined)
    throw new Error('useAdminStateContext was used outside of its Provider');
  return context;
};

const AdminStateProvider = function ({ children }: PropsWithChildren) {
  // state & reducer
  const [state, dispatch] = useReducer(reducer, initialState);

  // provider
  return (
    <AdminStateContext.Provider value={{ state, dispatch }}>
      {children}
    </AdminStateContext.Provider>
  );
};

export default AdminStateProvider;
