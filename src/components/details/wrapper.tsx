import { random } from 'lodash';
import { useEffect } from 'react';
import { FaCircleInfo } from 'react-icons/fa6';
import { useParams } from 'react-router';
import { toast } from 'react-toastify';
import { Tooltip } from 'react-tooltip';
import { Address } from 'viem';
import { useSwitchChain } from 'wagmi';
import { getChainById } from './../../helpers/networks';
import { useAccount } from './../../hooks/useAccount';
import { useProtocolDetails } from './../../hooks/useProtocolDetails';
import { useProtocolDetailsChartData } from './../../hooks/useProtocolDetailsChartData';
import { useProtocolDetailsWalletData } from './../../hooks/useProtocolDetailsWalletData';
import { useProtocolOverTimeConfig } from './../../hooks/useProtocolOverTimeConfig';
import {
  ActionTypes,
  useDetailsStateContext,
} from './../../state/details/DetailsStateProvider';
import StakingFormStateProvider from './../../state/details/StakingFormStateProvider';
import { ProtocolType } from './../../types/protocol';
import { ActionFeesStats } from './ActionFeesStats';
import { StakingForm } from './form';
import { DetailsHeader } from './header';
import { DetailsOverTimeStats } from './overtime-stats';
import { DetailsStats } from './stats';
import { TimeLockStats } from './TimeLockStats';

export const DetailsWrapper = () => {
  const { switchChainAsync } = useSwitchChain();
  const { chainId, isConnected } = useAccount();
  const { state, dispatch } = useDetailsStateContext();
  const { address } = useParams<{ address: Address }>();

  useProtocolDetails();
  useProtocolDetailsWalletData();
  useProtocolDetailsChartData();

  // get overtime specific stats
  // TODO refactor to compose the details differently
  const stats = useProtocolOverTimeConfig({
    address: state.protocol?.address!,
    chainId: state.protocol?.chainId!,
    enabled: Boolean(
      state.protocol && state.protocol?.type === ProtocolType.OVERTIME,
    ),
  });

  useEffect(() => {
    address &&
      dispatch({ type: ActionTypes.SetProtocolAddress, payload: address });
    return () => dispatch({ type: ActionTypes.Reset });
  }, [address]);

  const handleSwitchNetwork = (chainId: number) => {
    switchChainAsync({ chainId }).then((chain) => {
      toast.success(`Switched to ${chain.name} network (ID: ${chain.id})`);
    });
  };

  // useEffect(() => {
  //   // load account data, when protocol is loaded and wallet is connected
  //   if (isConnected && !isNull(state.protocol))
  //     dispatch({ type: ActionTypes.LoadWalletData });
  // }, [isConnected, state.protocol]);

  return state.protocol === null ? (
    <div className="flex w-full flex-row justify-center gap-4 py-2 sm:col-span-2 md:col-span-3 lg:col-span-4">
      <span className="loading loading-spinner loading-sm"></span> Loading
      Protocol Details
    </div>
  ) : (
    <>
      <div className="flex w-full flex-col gap-4 lg:gap-6">
        <DetailsHeader />
      </div>
      {isConnected && chainId !== state.protocol.chainId && (
        <div className="flex w-full flex-row items-start gap-4 rounded-lg border border-blue-400 bg-blue-600 p-4 text-blue-200/80">
          <span className="flex-shrink-0">
            <FaCircleInfo className="h-6 w-6" />
          </span>
          <span className="flex-grow">
            Your wallet is not connected to the network of this staking
            protocol.{' '}
            <span
              onClick={() =>
                state.protocol && handleSwitchNetwork(state.protocol.chainId)
              }
              className="cursor-pointer underline hover:no-underline"
            >
              Switch to {getChainById(state.protocol.chainId).name} now
            </span>
          </span>
        </div>
      )}
      {state.isEnabled ? (
        <div className="grid w-full grid-cols-12 gap-8">
          {state.protocol.type === ProtocolType.LOCKED && (
            <div className="col-span-12">
              <TimeLockStats
                address={state.protocol.address}
                chainId={state.protocol.chainId}
              />
            </div>
          )}

          {state.protocol.type === ProtocolType.FEEABLE && (
            <div className="col-span-12">
              <ActionFeesStats
                address={state.protocol.address}
                chainId={state.protocol.chainId}
              />
            </div>
          )}
          {state.protocol.type === ProtocolType.OVERTIME && (
            <div className="col-span-12">
              <DetailsOverTimeStats />
            </div>
          )}

          <div className="col-span-12 flex flex-col gap-8 md:order-1 md:col-span-6">
            {((ProtocolType.OVERTIME === state.protocol.type &&
              stats.data?.getStatus.isOpened &&
              !stats.data?.getStatus.isStarted) ||
              ProtocolType.OVERTIME !== state.protocol.type) && (
              <StakingFormStateProvider>
                <StakingForm />
              </StakingFormStateProvider>
            )}
            {/* <div className="hidden md:block">
              <OwnershipDetails />
            </div> */}
          </div>

          {state.protocol.type !== ProtocolType.OVERTIME && (
            <div className="col-span-12 md:col-span-6">
              <DetailsStats />
            </div>
          )}

          {/* <div className="col-span-12 md:hidden">
            <OwnershipDetails />
          </div> */}
        </div>
      ) : (
        <div className="flex w-full flex-col items-center justify-center gap-8 p-8">
          <img
            className="w-auto min-w-48 max-w-80 rounded-lg border border-yieldz-600 dark:border-yieldz-dark-300"
            src={`/soon-memes/soon${random(1, 6, false)}.png`}
            alt="wen? soon!"
          />
          <span className="w-2/3 max-w-96 text-center text-sm opacity-60 dark:opacity-40">
            If you see this image, you&apos;re too early. The project has not
            enabled the staking protocol yet. You can stay here or enjoy some
            fresh air, and come back later.
          </span>
        </div>
      )}
      <Tooltip id="tt-right" place="right" className="z-20" />
    </>
  );
};
