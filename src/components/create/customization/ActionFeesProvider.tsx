import { isEmpty, isNull } from 'lodash';
import { PropsWithChildren, useContext, useReducer } from 'react';
import { encodeAbiParameters, parseAbiParameters } from 'viem';
import { ActionMap, createContext } from './../../../state/helpers';

export type CreateCustomizationActionFeesFormStateType = {
  depositFee: number | null;
  withdrawFee: number | null;
  restakeFee: number | null;
  isReady: boolean;
  byteData: string;
};

export const initialState: CreateCustomizationActionFeesFormStateType = {
  depositFee: null,
  withdrawFee: null,
  restakeFee: null,
  isReady: false,
  byteData: '',
};

export enum ActionTypes {
  SetDepositFee = 'SET_DEPOSIT_FEE',
  SetWithdrawtFee = 'SET_WITHDRAW_FEE',
  SetRestakeFee = 'SET_RESTAKE_FEE',
  Reset = 'RESET',
}

type CreateCustomizationActionFeesFormStateActionPayloads = {
  [ActionTypes.SetDepositFee]: number | null;
  [ActionTypes.SetWithdrawtFee]: number | null;
  [ActionTypes.SetRestakeFee]: number | null;
  [ActionTypes.Reset]: undefined;
};

export type CreateCustomizationActionFeesFormStateActions =
  ActionMap<CreateCustomizationActionFeesFormStateActionPayloads>[keyof ActionMap<CreateCustomizationActionFeesFormStateActionPayloads>];

const reducer = (
  state: CreateCustomizationActionFeesFormStateType,
  action: CreateCustomizationActionFeesFormStateActions,
): CreateCustomizationActionFeesFormStateType => {
  const _state = { ...state };
  switch (action.type) {
    case ActionTypes.SetDepositFee:
      _state.depositFee = action.payload;
      _state.byteData = computeData(_state);
      _state.isReady = !isEmpty(_state.byteData);
      return { ..._state };
    case ActionTypes.SetWithdrawtFee:
      _state.withdrawFee = action.payload;
      _state.byteData = computeData(_state);
      _state.isReady = !isEmpty(_state.byteData);
      return { ..._state };
    case ActionTypes.SetRestakeFee:
      _state.restakeFee = action.payload;
      _state.byteData = computeData(_state);
      _state.isReady = !isEmpty(_state.byteData);
      return { ..._state };

    case ActionTypes.Reset:
      return { ...initialState };

    default:
      return state;
  }
};

export const CreateCustomizationActionFeesFormStateContext = createContext<
  CreateCustomizationActionFeesFormStateType,
  CreateCustomizationActionFeesFormStateActions
>(initialState);

export const useCreateCustomizationActionFeesFormStateContext = () => {
  const context = useContext(CreateCustomizationActionFeesFormStateContext);

  if (context === undefined)
    throw new Error(
      'useActionFeesFormStateContext was used outside of its Provider',
    );

  return context;
};

const ActionFeesProvider = function ({ children }: PropsWithChildren) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <CreateCustomizationActionFeesFormStateContext.Provider
      value={{ state, dispatch }}
    >
      {children}
    </CreateCustomizationActionFeesFormStateContext.Provider>
  );
};

export default ActionFeesProvider;

const computeData = (state: CreateCustomizationActionFeesFormStateType) => {
  const { depositFee, withdrawFee, restakeFee } = state;

  if (isNull(depositFee) || isNull(withdrawFee) || isNull(restakeFee))
    return '';

  return encodeAbiParameters(parseAbiParameters('uint16,uint16,uint16'), [
    depositFee,
    withdrawFee,
    restakeFee,
  ]);
};
