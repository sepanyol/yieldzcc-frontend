import {
  Listbox,
  ListboxButton,
  ListboxOption,
  ListboxOptions,
} from "@headlessui/react";
import clsx from "clsx";
import { useCallback, useEffect } from "react";
import { FaArrowLeft, FaCaretDown, FaCaretUp } from "react-icons/fa6";
import { GiCheckMark } from "react-icons/gi";
import { Link, useNavigate } from "react-router";
import { toast } from "react-toastify";
import { Address } from "viem";
import { useSwitchChain } from "wagmi";
import { Tile } from "../layout/tile";
import { DropDownButton } from "../shared/DropDownButton";
import { ProtocolTypeIcon } from "../shared/type-icon";
import { ConnectButton } from "../web3/ConnectButton";
import { CustomChainIcon } from "../web3/CustomChainIcon";
import { TokenAddressInput } from "../web3/TokenAddressInput";
import { chains, getChainById } from "./../../helpers/networks";
import { useAccount } from "./../../hooks/useAccount";
import { useProtocolCreate } from "./../../hooks/useProtocolCreate";
import { useProtocolToken } from "./../../hooks/useProtocolToken";
import { useProtocolTypes } from "./../../hooks/useProtocolTypes";
import {
  ActionTypes,
  useCreateStateContext,
} from "./../../state/create/CreateStateProvider";
import { ProtocolType } from "./../../types/protocol";
import { CreateCustomizationActionFees } from "./customization/ActionFees";
import CreateCustomizationActionFeesProvider from "./customization/ActionFeesProvider";
import { CreateCustomizationCustomReward } from "./customization/CustomReward";
import CreateCustomizationCustomRewardsProvider from "./customization/CustomRewardProvider";
import { CreateCustomizationOverTime } from "./customization/OverTime";
import CreateCustomizationOverTimeProvider from "./customization/OverTimeProvider";
import { CreateCustomizationTimeLock } from "./customization/TimeLock";
import CreateCustomizationTimeLockProvider from "./customization/TimeLockProvider";

export const CreateWrapper = () => {
  //
  // Hooks
  //

  const navigate = useNavigate();

  const { state, dispatch } = useCreateStateContext();

  const { chainId, isDisconnected, isReconnecting, isConnected } = useAccount();

  const { switchChainAsync, isPending: isPendingSwitchChain } =
    useSwitchChain();

  const { isLoading: isLoadingTypes, refetch: refetchTypes } =
    useProtocolTypes();

  const {
    data: protocolToken,
    isFetching,
    isInvalid,
  } = useProtocolToken({
    chainId: state.chainId!,
    address: state.stakingToken!,
  });

  const {
    protocol,
    write: writeCreate,
    isReady: isReadyCreate,
    isEnabled: isEnabledCreate,
    execution,
    bump,
  } = useProtocolCreate();

  //
  // Handlers
  //

  const handleStakingTokenInputChange = (address: string | Address) => {
    dispatch({
      type: ActionTypes.UpdateTokenAddress,
      payload: { chainId: chainId!, stakingToken: address as Address },
    });
  };

  const handleSelectNetwork = (chainId: number) => {
    switchChainAsync({ chainId }).then((chain) => {
      dispatch({ type: ActionTypes.UpdateChainId, payload: chain.id });
    });
  };

  const handleSelectType = (protocolType: ProtocolType) => {
    dispatch({ type: ActionTypes.UpdateType, payload: protocolType });
  };

  const handleCustomizationChange = (byteData: string | null) => {
    dispatch({ type: ActionTypes.UpdateDraftData, payload: byteData });
  };

  const handleCreateOnClick = useCallback(() => {
    if (isReadyCreate && isEnabledCreate && writeCreate) writeCreate();
  }, [isReadyCreate, isEnabledCreate, writeCreate]);

  //
  // Effects
  //

  useEffect(() => {
    dispatch({ type: ActionTypes.DisableLoading });
    return () => dispatch({ type: ActionTypes.Reset });
  }, []);

  // update draft after action
  useEffect(() => {
    dispatch({ type: ActionTypes.UpdateDraft });
  }, [state.type, state.stakingToken, state.chainId, state.draftData]);

  useEffect(() => {
    if (isReconnecting || isDisconnected || isPendingSwitchChain) {
      dispatch({ type: ActionTypes.ClearTokenAddress });
    }
    if (isDisconnected) {
      dispatch({ type: ActionTypes.ClearChainId });
    }
  }, [isReconnecting, isDisconnected, isPendingSwitchChain]);

  useEffect(() => {
    if (Boolean(isConnected && chainId)) {
      dispatch({ type: ActionTypes.UpdateChainId, payload: chainId! });
      refetchTypes();
    }
  }, [isConnected, chainId]);

  useEffect(() => {
    if (
      !execution.isPending &&
      execution.isSuccess &&
      !bump.isLoading &&
      bump.isSuccess &&
      protocol
    ) {
      toast.success("Staking Protocol Created");
      navigate(`/details/${protocol}`);
    }
  }, [
    execution.isPending,
    execution.isSuccess,
    bump.isLoading,
    bump.isSuccess,
    protocol,
  ]);

  return state.isLoading ? (
    <div className="flex w-full flex-row justify-center gap-4 py-2 sm:col-span-2 md:col-span-3 lg:col-span-4">
      <span className="loading loading-spinner loading-sm"></span> Preparing
      staking
    </div>
  ) : (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8">
      {/* {(isDisconnected || isConnecting) && <span>Not connected</span>} */}
      <div className="flex flex-row gap-8">
        <span
          onClick={() => {
            navigate("/");
          }}
          className="flex cursor-pointer flex-row items-center gap-2"
        >
          <FaArrowLeft />{" "}
          {history && history.length > 2 ? (
            <span>Back</span>
          ) : (
            <span>Go to overview</span>
          )}
        </span>
      </div>
      <div className="mx-auto w-full max-w-3xl">
        <span className="text-3xl font-bold">Deploy Staking Protocol</span>
      </div>
      <span>
        Tutorial on{" "}
        <Link
          to={`https://yieldzcc.gitbook.io/docs/tutorials/deploy-staking`}
          target="_blank"
          className="underline hover:no-underline"
        >
          How to deploy a staking protocol
        </Link>
      </span>

      {/* Step 1: Connect wallet */}
      <Tile className="flex flex-col gap-4">
        <div className="flex w-full flex-row items-center">
          <span className="flex-grow text-2xl">
            <span className="font-mono text-3xl">1.</span> Connect your wallet
          </span>
          {isConnected && (
            <span className="flex-shrink-0">
              <GiCheckMark className="size-6 text-yieldz-600 dark:text-yieldz-light-500" />
            </span>
          )}
        </div>
        {!isConnected && <ConnectButton label="Connect now" />}
      </Tile>

      {/* Step 2: Select an available network */}
      <Tile className="flex flex-col gap-4">
        <div className="flex w-full flex-row items-center">
          <span className="flex-grow text-2xl">
            <span className="font-mono text-3xl">2.</span> Choose network
          </span>
          {state.chainId && (
            <span className="flex-shrink-0">
              <GiCheckMark className="size-6 text-yieldz-600 dark:text-yieldz-light-500" />
            </span>
          )}
        </div>
        <Listbox
          disabled={!isConnected}
          value={state.chainId}
          onChange={handleSelectNetwork}
        >
          <ListboxButton disabled={chains.length < 2} as={DropDownButton}>
            <span className="flex flex-grow flex-row">
              {isPendingSwitchChain ? (
                <div className="flex flex-row justify-start gap-4">
                  <span className="loading loading-spinner loading-sm"></span>{" "}
                  changing network
                </div>
              ) : state.chainId ? (
                <span className="flex flex-row items-center gap-2">
                  <CustomChainIcon chain={getChainById(state.chainId)} />
                  {/* <NetworkIcon chainId={state.chainId} variant="mono" /> */}
                  {getChainById(state.chainId).name}
                </span>
              ) : (
                <span className="flex flex-row gap-2">No network selected</span>
              )}
            </span>
            <span className="flex-shrink-0">
              <FaCaretDown className="block group-data-[open]:hidden" />
              <FaCaretUp className="hidden group-data-[open]:block" />
            </span>
          </ListboxButton>
          <ListboxOptions
            anchor={{ to: "bottom start", gap: "-10px" }}
            className="dark z-20 mt-4 max-h-svh min-w-40 max-w-96 rounded-lg border border-gray-400 bg-gray-300 p-2 dark:border-yieldz-dark-300 dark:bg-yieldz-dark-400 dark:text-yieldz-light-500/80"
          >
            {chains.map((chain) => (
              <ListboxOption
                key={chain.id}
                value={chain.id}
                className={clsx([
                  "flex cursor-pointer flex-row items-center gap-3 whitespace-nowrap rounded p-2 hover:bg-gray-200 data-[selected]:bg-gray-200 dark:hover:bg-yieldz-200/20 dark:data-[selected]:bg-yieldz-200/20 [&:not(:first-child)]:mt-2",
                ])}
              >
                <CustomChainIcon chain={chain} /> {chain.name}
              </ListboxOption>
            ))}
          </ListboxOptions>
        </Listbox>
      </Tile>

      {/* Step 3: Enter staking token address */}
      <Tile className="flex flex-col gap-4">
        <div className="flex w-full flex-row">
          <span className="flex-grow text-2xl">
            <span className="font-mono text-3xl">3.</span> Enter staking token
            address
          </span>
          {Boolean(protocolToken && protocolToken.name) && (
            <span className="flex-shrink-0">
              <GiCheckMark className="size-6 text-yieldz-600 dark:text-yieldz-light-500" />
            </span>
          )}
        </div>
        <TokenAddressInput
          token={protocolToken}
          tokenAddress={state.stakingToken || ""}
          showLoader={isFetching}
          showNotFound={isInvalid}
          disabled={!isConnected || !state.chainId}
          onChangeAddress={handleStakingTokenInputChange}
        />
      </Tile>

      {/* Step 4: Choose staking protocol type */}
      <Tile className="flex flex-col gap-4">
        <div className="flex w-full flex-row">
          <span className="flex-grow text-2xl">
            <span className="font-mono text-3xl">4.</span> Choose staking option
          </span>
          {state.type && (
            <span className="flex-shrink-0">
              <GiCheckMark className="size-6 text-yieldz-600 dark:text-yieldz-light-500" />
            </span>
          )}
        </div>
        <Listbox
          disabled={!isConnected || isLoadingTypes}
          value={state.type}
          onChange={handleSelectType}
        >
          <ListboxButton as={DropDownButton}>
            <span className="flex flex-grow flex-row">
              {isLoadingTypes ? (
                <div className="flex flex-row justify-start gap-4">
                  <span className="loading loading-spinner loading-sm"></span>{" "}
                  loading types
                </div>
              ) : state.type ? (
                <span>
                  <span className="flex flex-row gap-3">
                    <ProtocolTypeIcon type={state.type} />{" "}
                    {state.types?.find((_) => _.type === state.type)?.name}
                  </span>
                </span>
              ) : (
                <span className="flex flex-row gap-2">Select staking type</span>
              )}
            </span>
            <span className="flex-shrink-0">
              <FaCaretDown className="block group-data-[open]:hidden" />
              <FaCaretUp className="hidden group-data-[open]:block" />
            </span>
          </ListboxButton>
          <ListboxOptions
            anchor={{ to: "bottom start", gap: "-10px" }}
            className="z-20 mt-4 max-h-svh min-w-36 max-w-2xl rounded-lg border border-gray-400 bg-gray-300 p-2 dark:border-yieldz-dark-300 dark:bg-yieldz-dark-400 dark:text-yieldz-light-500/80"
          >
            {state.types &&
              state.types.map((item) => (
                <ListboxOption
                  key={item.type}
                  value={item.type}
                  className={clsx([
                    "flex cursor-pointer flex-row items-center gap-3 rounded p-2 hover:bg-gray-200 data-[selected]:bg-gray-200 dark:hover:bg-yieldz-200/20 dark:data-[selected]:bg-yieldz-200/20 [&:not(:first-child)]:mt-2",
                  ])}
                >
                  <div className="flex flex-col gap-1">
                    <span className="flex flex-row gap-2 text-xl font-bold">
                      <ProtocolTypeIcon type={item.type} /> {item.name}
                    </span>
                    {/* <span>{item.description}</span> */}
                  </div>
                </ListboxOption>
              ))}
          </ListboxOptions>
        </Listbox>
        {state.type && (
          <div className="flex flex-col gap-4 rounded-lg p-4 text-justify dark:bg-yieldz-dark-400 dark:text-yieldz-light-500">
            <span className="text-xl font-bold">
              What&apos;s &quot;
              {state.types?.find((a) => a.type === state.type)?.name}&quot;
              Staking?
            </span>
            <span>
              {state.types?.find((a) => a.type === state.type)?.description}
            </span>
            <span className="italic">
              👀 Find out more about{" "}
              {state.types?.find((a) => a.type === state.type)?.name} Staking in
              our{" "}
              {state.type === ProtocolType.SIMPLE && (
                <Link
                  to={`https://yieldzcc.gitbook.io/docs/staking-models/simple`}
                  className="underline hover:no-underline"
                  target="_blank"
                >
                  documentation
                </Link>
              )}
              {state.type === ProtocolType.FEEABLE && (
                <Link
                  to={`https://yieldzcc.gitbook.io/docs/staking-models/action-fees`}
                  className="underline hover:no-underline"
                  target="_blank"
                >
                  documentation
                </Link>
              )}
              {state.type === ProtocolType.LOCKED && (
                <Link
                  to={`https://yieldzcc.gitbook.io/docs/staking-models/stake-locks`}
                  className="underline hover:no-underline"
                  target="_blank"
                >
                  documentation
                </Link>
              )}
              {state.type === ProtocolType.OVERTIME && (
                <Link
                  to={`https://yieldzcc.gitbook.io/docs/staking-models/time-based-distribution`}
                  className="underline hover:no-underline"
                  target="_blank"
                >
                  documentation
                </Link>
              )}
              {state.type === ProtocolType.CUSTOM_REWARD && (
                <Link
                  to={`https://yieldzcc.gitbook.io/docs/staking-models/custom-reward`}
                  className="underline hover:no-underline"
                  target="_blank"
                >
                  documentation
                </Link>
              )}
            </span>
          </div>
        )}
      </Tile>

      {/* Step 5 (optional): Set more staking protocol options depending on type */}
      {state.type && state.type > 0 && state.type !== ProtocolType.SIMPLE && (
        <Tile className="flex flex-col gap-4">
          <div className="flex w-full flex-row">
            <span className="flex-grow text-2xl">
              <span className="font-mono text-3xl">5.</span> Customize your
              staking
            </span>
            {state.enableCreateButton && isEnabledCreate && isReadyCreate && (
              <span className="flex-shrink-0">
                <GiCheckMark className="size-6 text-yieldz-600 dark:text-yieldz-light-500" />
              </span>
            )}
          </div>

          {state.chainId && state.type === ProtocolType.OVERTIME && (
            <CreateCustomizationOverTimeProvider>
              <CreateCustomizationOverTime
                chainId={state.chainId}
                onReadyEvent={handleCustomizationChange}
              />
            </CreateCustomizationOverTimeProvider>
          )}

          {state.chainId && state.type === ProtocolType.CUSTOM_REWARD && (
            <CreateCustomizationCustomRewardsProvider>
              <CreateCustomizationCustomReward
                chainId={state.chainId}
                onReadyEvent={handleCustomizationChange}
              />
            </CreateCustomizationCustomRewardsProvider>
          )}

          {state.chainId && state.type === ProtocolType.FEEABLE && (
            <CreateCustomizationActionFeesProvider>
              <CreateCustomizationActionFees
                onReadyEvent={handleCustomizationChange}
              />
            </CreateCustomizationActionFeesProvider>
          )}

          {state.chainId && state.type === ProtocolType.LOCKED && (
            <CreateCustomizationTimeLockProvider>
              <CreateCustomizationTimeLock
                chainId={state.chainId}
                onReadyEvent={handleCustomizationChange}
              />
            </CreateCustomizationTimeLockProvider>
          )}
        </Tile>
      )}

      {/* {state.type &&
        protocolDataForType &&
        protocolDataForType[state.type] &&
        protocolDataForType[state.type].length > 0 && (
          <Tile className="flex flex-col gap-4">
            <div className="flex w-full flex-row">
              <span className="flex-grow text-2xl">
                <span className="font-mono text-3xl">5.</span> Customize your
                staking
              </span>
              {state.enableCreateButton && isEnabledCreate && isReadyCreate && (
                <span className="flex-shrink-0">
                  <GiCheckMark className="size-6 text-green-500" />
                </span>
              )}
            </div>

            {protocolDataForType[state.type].map((item, key) => (
              <div key={key} className="flex flex-col gap-2">
                <span className="px-2">{item.label}</span>
                {item.formType == 'address' && (
                  <TokenAddressInputIntel
                    key={`${item.formType}${key}`}
                    chainId={state.chainId!}
                    onChangeAddress={(value) => {
                      dispatch({
                        type: ActionTypes.UpdateDraftKeyValue,
                        payload: { key, value },
                      });
                    }}
                    tokenAddress={
                      state.draftDataValues ? state.draftDataValues[key] : ''
                    }
                  />
                )}
                {item.formType == 'number' && (
                  <WeiAmountInput
                    key={`${item.formType}${key}`}
                    amount={
                      state.draftDataValues ? state.draftDataValues[key] : ''
                    }
                    onChangeAmount={(value) => {
                      dispatch({
                        type: ActionTypes.UpdateDraftKeyValue,
                        payload: { key, value },
                      });
                    }}
                  />
                )}
              </div>
            ))}
          </Tile>
        )} */}

      {/* Create Button */}

      <button
        disabled={
          !state.enableCreateButton ||
          !isEnabledCreate ||
          !isReadyCreate ||
          execution.isPending ||
          bump.isLoading
        }
        onClick={handleCreateOnClick}
        className="w-full rounded-lg border border-yieldz-600 bg-yieldz-400 p-4 text-2xl uppercase text-yieldz-light-500 hover:bg-yieldz-600 disabled:cursor-not-allowed disabled:opacity-50 dark:border-yieldz-light-500/40 dark:bg-yieldz-dark-300 dark:hover:bg-yieldz-dark-300 dark:disabled:opacity-20 dark:hover:disabled:bg-yieldz-dark-300"
      >
        {execution.isPending || bump.isLoading ? (
          <>Open wallet to confirm...</>
        ) : (
          <>Create Now</>
        )}
      </button>
    </div>
  );
};
