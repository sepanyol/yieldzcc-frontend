import { PropsWithChildren, useContext, useReducer } from "react";
import { ActionMap, createContext } from "../helpers";
import { Protocol, ProtocolsResponse } from "./../../types/protocol";

export type OverviewStateType = {
  // state context
  isLoading: boolean;
  protocols: Protocol[];
  protocolDetails: Protocol | null;
  count: number;
  countAll: number;
  page: number;
  limit: number;
  showTestnet: boolean;

  // network filter
  networks: number[];
  networksSelected: number[];
  networksFilter: boolean;
  networksLoading: boolean;

  // apy filter
  apySelected: number;
  apyFilter: boolean;

  // search term
  searchTerm: string | null;
};

export const initialState: OverviewStateType = {
  // overview
  isLoading: true,
  protocols: [],
  protocolDetails: null,
  count: 0,
  countAll: 0,
  page: 1,
  limit: 10,
  showTestnet: true, // maybe disable later

  // filter
  networks: [],
  networksSelected: [],
  networksFilter: false,
  networksLoading: true,

  apySelected: 0,
  apyFilter: false,
  searchTerm: null,
};

// actions
export enum ActionTypes {
  // loader
  EnableLoading = "ENABLE_LOADING",
  DisableLoading = "DISABLE_LOADING",

  EnableShowTestnet = "ENABLE_SHOW_TESTNET",
  DisableShowTestnet = "DISABLE_SHOW_TESTNET",

  // protocols list action
  LoadProtocols = "LOAD_PROTOCOLS",
  LoadProtocolsFinish = "LOAD_PROTOCOLS_FINISH",

  // filter actions
  SelectNetwork = "SELECT_NETWORK",
  DeselectNetwork = "DESELECT_NETWORK",
  SelectNetworks = "SELECT_NETWORKS",
  UpdateNetworks = "UPDATE_NETWORKS",
  EnableLoadingNetworks = "ENABLE_LOADING_NETWORKS",
  DisableLoadingNetworks = "DISABLE_LOADING_NETWORKS",
  SelectAllNetworks = "SELECT_ALL_NETWORKS",
  DeselectAllNetworks = "DESELECT_ALL_NETWORKS",
  SelectApy = "SELECT_APY",
  SetSearchTerm = "SET_SEARCH_TERM",
  ResetSearchTerm = "RESET_SEARCH_TERM",
}

type OverviewStateActionPayloads = {
  // loader
  [ActionTypes.EnableLoading]: undefined;
  [ActionTypes.DisableLoading]: undefined;

  [ActionTypes.EnableShowTestnet]: undefined;
  [ActionTypes.DisableShowTestnet]: undefined;

  // protocols list action
  [ActionTypes.LoadProtocols]: undefined;
  [ActionTypes.LoadProtocolsFinish]: ProtocolsResponse;

  [ActionTypes.SelectNetwork]: number;
  [ActionTypes.SelectNetworks]: number[];
  [ActionTypes.DeselectNetwork]: number;
  [ActionTypes.UpdateNetworks]: number[];
  [ActionTypes.EnableLoadingNetworks]: undefined;
  [ActionTypes.DisableLoadingNetworks]: undefined;
  [ActionTypes.SelectAllNetworks]: undefined;
  [ActionTypes.DeselectAllNetworks]: undefined;

  [ActionTypes.SelectApy]: number;

  [ActionTypes.SetSearchTerm]: string;
  [ActionTypes.ResetSearchTerm]: undefined;
};

export type OverviewStateActions =
  ActionMap<OverviewStateActionPayloads>[keyof ActionMap<OverviewStateActionPayloads>];

const reducer = (
  state: OverviewStateType,
  action: OverviewStateActions
): OverviewStateType => {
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

    case ActionTypes.LoadProtocolsFinish:
      const { count, countAll, items: protocols } = action.payload;
      return {
        ...state,
        count,
        countAll,
        protocols,
      };

    case ActionTypes.SelectNetwork:
      return {
        ...state,
        networksSelected: [...state.networksSelected, action.payload],
        networksFilter: true,
      };

    case ActionTypes.UpdateNetworks:
      return {
        ...state,
        networks: [...action.payload],
      };

    case ActionTypes.DeselectNetwork:
      const networksSelected = state.networksSelected.filter(
        (item) => item !== action.payload
      );
      return {
        ...state,
        networksSelected,
        networksFilter: networksSelected.length > 0,
      };

    case ActionTypes.SelectNetworks:
      return {
        ...state,
        networksSelected: [...action.payload],
        networksFilter: true,
      };

    case ActionTypes.SelectAllNetworks:
      return {
        ...state,
        networksSelected: { ...state.networks },
        networksFilter: true,
      };

    case ActionTypes.DeselectAllNetworks:
      return {
        ...state,
        networksSelected: [],
        networksFilter: false,
      };

    case ActionTypes.SelectApy:
      return {
        ...state,
        apyFilter: true,
        apySelected: action.payload,
      };

    case ActionTypes.SetSearchTerm:
      return {
        ...state,
        searchTerm: action.payload,
      };

    case ActionTypes.ResetSearchTerm:
      return {
        ...state,
        searchTerm: null,
      };

    case ActionTypes.EnableShowTestnet:
      return {
        ...state,
        showTestnet: true,
      };

    case ActionTypes.DisableShowTestnet:
      return {
        ...state,
        showTestnet: false,
      };

    default:
      return state;
  }
};

export const OverviewStateContext = createContext<
  OverviewStateType,
  OverviewStateActions
>(initialState);

export const useOverviewStateContext = () => {
  const context = useContext(OverviewStateContext);
  if (context === undefined)
    throw new Error("useOverviewStateContext was used outside of its Provider");
  return context;
};

const OverviewStateProvider = function ({ children }: PropsWithChildren) {
  // state & reducer
  const [state, dispatch] = useReducer(reducer, initialState);

  // provider
  return (
    <OverviewStateContext.Provider value={{ state, dispatch }}>
      {children}
    </OverviewStateContext.Provider>
  );
};

export default OverviewStateProvider;
