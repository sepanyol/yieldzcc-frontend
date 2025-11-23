import { PropsWithChildren, useContext, useReducer } from 'react';
import { Address, zeroAddress } from 'viem';
import { ActionMap, createContext } from '../helpers';
import { generateColorScheme } from './../../helpers/colors';
import { ChartDataItemCollection } from './../../types/chart';
import { Protocol } from './../../types/protocol';

export type LoadWalletDataFinishType = {
  walletStaked: bigint;
  walletEarned: bigint;
  walletRewards: bigint;
  walletBalanceStakingToken: bigint;
  walletBalanceRewardToken: bigint;
};

export type DetailsStateType = {
  isLoading: boolean;

  // general
  chainId: number | null;
  protocolAddress: Address | null;
  protocol: Protocol | null;

  scheme: ReturnType<typeof generateColorScheme>;

  // wallet information
  refetchWalletData: boolean;
  walletStaked: bigint;
  walletEarned: bigint;
  walletRewards: bigint;
  walletBalanceStakingToken: bigint;
  walletBalanceRewardToken: bigint;
  isLoadingWallet: boolean;

  // off chain data
  chartDataAPY: ChartDataItemCollection | null;
  isLoadingChartDataAPY: boolean;
  chartDataStaked: ChartDataItemCollection | null;
  isLoadingChartDataStaked: boolean;
  chartDataStakers: ChartDataItemCollection | null;
  isLoadingChartDataStakers: boolean;

  // on chain data
  staked: bigint;
  rewards: bigint;
  owner: Address;
  isEnabled: boolean;
};

export const initialState: DetailsStateType = {
  isLoading: false,

  chainId: null,
  protocolAddress: null,
  protocol: null,

  scheme: null,

  // account specific data
  refetchWalletData: false,
  walletStaked: 0n,
  walletEarned: 0n,
  walletRewards: 0n,
  walletBalanceStakingToken: 0n,
  walletBalanceRewardToken: 0n,
  isLoadingWallet: true,

  // graphs specific data
  chartDataAPY: null,
  isLoadingChartDataAPY: true,
  chartDataStaked: null,
  isLoadingChartDataStaked: true,
  chartDataStakers: null,
  isLoadingChartDataStakers: true,

  staked: 0n,
  rewards: 0n,
  owner: zeroAddress,
  isEnabled: false,
};

// actions
export enum ActionTypes {
  // loader
  EnableLoading = 'ENABLE_LOADING',
  DisableLoading = 'DISABLE_LOADING',

  // protocols list action
  SetScheme = 'SET_SCHEME',
  SetProtocolAddress = 'SET_PROTOCOL_ADDRESS',
  UnsetProtocolAddress = 'UNSET_PROTOCOL_ADDRESS',
  LoadProtocol = 'LOAD_PROTOCOL',
  LoadProtocolFinish = 'LOAD_PROTOCOL_FINISH',

  EnableWalletLoading = 'ENABLE_WALLET_LOADING',
  DisableWalletLoading = 'DISABLE_WALLET_LOADING',

  LoadWalletData = 'LOAD_WALLET_DATA',
  ReloadWalletData = 'RELOAD_WALLET_DATA',
  LoadWalletDataFinish = 'LOAD_WALLET_DATA_FINISH',

  // wallet specific data
  // SetWalletStaked = 'SET_WALLET_STAKED',
  // SetWalletEarned = 'SET_WALLET_EARNED',

  // graph specific data
  LoadChartDataApy = 'LOAD_CHART_DATA_APY',
  LoadChartDataApyFinish = 'LOAD_CHART_DATA_APY_FINISH',
  LoadChartDataStaked = 'LOAD_CHART_DATA_STAKED',
  LoadChartDataStakedFinish = 'LOAD_CHART_DATA_STAKED_FINISH',
  LoadChartDataStakers = 'LOAD_CHART_DATA_STAKERS',
  LoadChartDataStakersFinish = 'LOAD_CHART_DATA_STAKERS_FINISH',

  // set protocol data
  SetTotalStakedAmount = 'SET_TOTAL_STAKED_AMOUNT',
  SetTotalRewardedAmount = 'SET_TOTAL_REWARDED_AMOUNT',
  SetOwnerAddress = 'SET_OWNER_ADDRESS',

  SetIsEnabled = 'SET_IS_ENABLED',

  // reset
  Reset = 'RESET',
}

type DetailsStateActionPayloads = {
  // loader
  [ActionTypes.EnableLoading]: undefined;
  [ActionTypes.DisableLoading]: undefined;

  // protocols list action
  [ActionTypes.SetProtocolAddress]: Address;
  [ActionTypes.LoadProtocol]: Address;
  [ActionTypes.LoadProtocolFinish]: Protocol;
  [ActionTypes.SetScheme]: ReturnType<typeof generateColorScheme>;

  // graph data
  [ActionTypes.LoadChartDataApy]: undefined;
  [ActionTypes.LoadChartDataApyFinish]: ChartDataItemCollection;
  [ActionTypes.LoadChartDataStaked]: undefined;
  [ActionTypes.LoadChartDataStakedFinish]: ChartDataItemCollection;
  [ActionTypes.LoadChartDataStakers]: undefined;
  [ActionTypes.LoadChartDataStakersFinish]: ChartDataItemCollection;

  [ActionTypes.EnableWalletLoading]: undefined;
  [ActionTypes.DisableWalletLoading]: undefined;
  [ActionTypes.LoadWalletData]: undefined;
  [ActionTypes.ReloadWalletData]: undefined;
  [ActionTypes.LoadWalletDataFinish]: LoadWalletDataFinishType;

  [ActionTypes.SetTotalStakedAmount]: bigint;
  [ActionTypes.SetTotalRewardedAmount]: bigint;
  [ActionTypes.SetOwnerAddress]: Address;

  [ActionTypes.SetIsEnabled]: boolean;

  [ActionTypes.Reset]: undefined;
};

export type DetailsStateActions =
  ActionMap<DetailsStateActionPayloads>[keyof ActionMap<DetailsStateActionPayloads>];

const reducer = (
  state: DetailsStateType,
  action: DetailsStateActions,
): DetailsStateType => {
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

    case ActionTypes.LoadProtocol:
    case ActionTypes.SetProtocolAddress:
      return {
        ...state,
        protocolAddress: action.payload,
      };

    case ActionTypes.LoadProtocolFinish:
      return {
        ...state,
        protocol: {
          ...state.protocol,
          ...action.payload,
        },
        chainId: action.payload.chainId,
        scheme: generateColorScheme(action.payload.color || '#7c45eb'),
      };

    case ActionTypes.LoadChartDataApy:
      return {
        ...state,
        isLoadingChartDataAPY: true,
      };

    case ActionTypes.LoadChartDataApyFinish:
      return {
        ...state,
        isLoadingChartDataAPY: false,
        chartDataAPY: action.payload,
      };

    case ActionTypes.LoadChartDataStaked:
      return {
        ...state,
        isLoadingChartDataStaked: true,
      };

    case ActionTypes.LoadChartDataStakedFinish:
      return {
        ...state,
        isLoadingChartDataStaked: false,
        chartDataStaked: action.payload,
      };

    case ActionTypes.LoadChartDataStakers:
      return {
        ...state,
        isLoadingChartDataStakers: true,
      };

    case ActionTypes.LoadChartDataStakersFinish:
      return {
        ...state,
        isLoadingChartDataStakers: false,
        chartDataStakers: action.payload,
      };

    case ActionTypes.EnableWalletLoading:
      return {
        ...state,
        isLoadingWallet: true,
      };

    case ActionTypes.DisableWalletLoading:
      return {
        ...state,
        isLoadingWallet: false,
      };

    case ActionTypes.ReloadWalletData:
      return {
        ...state,
        isLoadingWallet: true,
        refetchWalletData: true,
      };
    case ActionTypes.LoadWalletDataFinish:
      return {
        ...state,
        ...action.payload,
        isLoadingWallet: false,
        refetchWalletData: false,
      };

    case ActionTypes.SetScheme:
      return {
        ...state,
        scheme: action.payload,
      };

    case ActionTypes.SetTotalStakedAmount:
      return {
        ...state,
        staked: action.payload,
      };

    case ActionTypes.SetTotalRewardedAmount:
      return {
        ...state,
        rewards: action.payload,
      };

    case ActionTypes.SetOwnerAddress:
      return {
        ...state,
        owner: action.payload,
      };

    case ActionTypes.SetIsEnabled:
      return {
        ...state,
        isEnabled: action.payload,
      };

    case ActionTypes.Reset:
      return { ...initialState };
    default:
      return state;
  }
};

export const DetailsStateContext = createContext<
  DetailsStateType,
  DetailsStateActions
>(initialState);

export const useDetailsStateContext = () => {
  const context = useContext(DetailsStateContext);
  if (context === undefined)
    throw new Error('useDetailsStateContext was used outside of its Provider');
  return context;
};

const DetailsStateProvider = function ({ children }: PropsWithChildren) {
  // state & reducer
  const [state, dispatch] = useReducer(reducer, initialState);

  // provider
  return (
    <DetailsStateContext.Provider value={{ state, dispatch }}>
      {children}
    </DetailsStateContext.Provider>
  );
};

export default DetailsStateProvider;
