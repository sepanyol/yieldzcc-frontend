import { FaArrowLeft, FaGear } from 'react-icons/fa6';
import { Link, useNavigate } from 'react-router';
import { ProtocolTypeIcon } from './../../components/shared/type-icon';
import { getChainById } from './../../helpers/networks';
import { toReadableNumber } from './../../helpers/numbers';
import { calculateAPY } from './../../helpers/staking';
import { useAccount } from './../../hooks/useAccount';
import { useProtocolOverTimeConfig } from './../../hooks/useProtocolOverTimeConfig';
import { useDetailsStateContext } from './../../state/details/DetailsStateProvider';
import { ProtocolType } from './../../types/protocol';

export const DetailsHeader = () => {
  const { address } = useAccount();
  const { state } = useDetailsStateContext();

  const stats = useProtocolOverTimeConfig({
    address: state.protocol?.address!,
    chainId: state.protocol?.chainId!,
    enabled: Boolean(
      state.protocol && state.protocol?.type === ProtocolType.OVERTIME,
    ),
  });

  const navigate = useNavigate();

  if (!state.protocol) return <></>;

  return (
    <>
      <div className="flex flex-row">
        <span
          onClick={() => {
            navigate('/');
          }}
          className="flex cursor-pointer flex-row items-center gap-2"
        >
          <FaArrowLeft /> <span>Back</span>
        </span>
      </div>
      <div
        className="relative flex h-auto w-full flex-col justify-end rounded-lg border bg-cover bg-center bg-no-repeat md:h-96"
        style={
          state.scheme
            ? {
                color: state.scheme.readableTextColor,
                background: state.scheme.gradientBackground,
                borderColor: state.scheme.borderColor,
              }
            : {}
        }
      >
        {state.owner == address && (
          <span className="absolute right-3 top-3 z-10 opacity-70">
            <Link to={`/admin/${state.protocol.address}`}>
              <FaGear className="size-6" />
            </Link>
          </span>
        )}
        <div
          style={{
            backgroundImage: `radial-gradient(circle at center, #00000000 , #00000088),  url(${state.protocol.heroImageUrl || '/hero-banner-placeholder.png'})`,
          }}
          className="absolute inset-0 rounded-lg bg-cover bg-center opacity-80"
        />
        <div className="grid grid-cols-12 gap-6 p-6">
          <div className="relative z-10 col-span-12">
            <div className="flex flex-row items-center gap-4">
              {Boolean(
                state.protocol.logoImageUrl ||
                  state.protocol.stakingToken.imageUrl,
              ) ? (
                <img
                  src={
                    state.protocol.logoImageUrl ||
                    state.protocol.stakingToken.imageUrl ||
                    ''
                  }
                  width={64}
                  height={64}
                  alt="as"
                  className="rounded-full"
                />
              ) : (
                <span className="flex size-16 flex-row items-center justify-center rounded-full bg-yieldz-light-500 text-3xl text-yieldz-800 dark:bg-yieldz-contrast-500">
                  {state.protocol!.stakingToken.symbol &&
                    state.protocol!.stakingToken.symbol[0]}
                </span>
              )}
              <div className="flex flex-col">
                <span className="flex flex-row items-center gap-2 text-2xl">
                  <span className="font-bold">
                    {state.protocol.stakingToken.symbol}
                  </span>{' '}
                  <ProtocolTypeIcon type={state.protocol.type} />
                </span>
                <span>on {getChainById(state.protocol.chainId).name}</span>
              </div>
            </div>
          </div>
          <div className="relative z-10 col-span-12 flex flex-col justify-end gap-2 rounded-lg bg-yieldz-light-500/50 p-2 md:col-span-4 dark:bg-yieldz-light-500/20">
            <span className="text-xs">You can earn</span>
            <span className="flex flex-row items-center gap-2">
              {state.protocol!.rewardToken.imageUrl ? (
                <img
                  src={state.protocol!.rewardToken.imageUrl}
                  width={24}
                  height={24}
                  alt="as"
                  className="rounded-full"
                />
              ) : (
                <span className="flex size-6 flex-row items-center justify-center rounded-full bg-yieldz-light-500 text-sm text-yieldz-800 dark:bg-yieldz-contrast-500">
                  {state.protocol!.rewardToken.symbol &&
                    state.protocol!.rewardToken.symbol[0]}
                </span>
              )}
              <span className="font-bold">
                {state.protocol.rewardToken.symbol}
              </span>
            </span>
          </div>

          <div className="relative z-10 col-span-12 flex flex-col justify-end rounded-lg bg-yieldz-light-500/50 p-2 md:col-span-4 dark:bg-yieldz-light-500/20">
            <span className="w-full text-xs">APY</span>
            <span className="text-2xl">
              {state.protocol?.type === ProtocolType.OVERTIME
                ? `${toReadableNumber(
                    calculateAPY(
                      stats.data?.totalRewards!,
                      stats.data?.lockPeriod!,
                      state.staked,
                    ),
                    -2,
                    {
                      compact: true,
                    },
                  )}%`
                : state.protocol.apy
                  ? +state.protocol.apy > 1000000
                    ? `>1000000%`
                    : `${state.protocol.apy}%`
                  : 'n/a'}
            </span>
          </div>

          {/* <div
            className="relative z-10 col-span-6 flex flex-col justify-end rounded-lg p-2 md:col-span-4"
            style={
              state.scheme
                ? {
                    backgroundColor: `${state.scheme.secondaryTextColor}33`,
                  }
                : {}
            }
          >
            <span
              style={
                state.scheme
                  ? {
                      color: state.scheme.secondaryTextColor,
                    }
                  : {}
              }
              className="w-full text-xs"
            >
              TVL
            </span>
            <span className="text-2xl">
              {state.protocol.tvl
                ? `$${toReadableNumber(state.protocol.tvl, 0, {
                    compact: true,
                  })}`
                : 'n/a'}
            </span>
          </div> */}
        </div>
      </div>
    </>
  );
};
