import { useNavigate } from "react-router";
import { generateColorScheme } from "./../../helpers/colors";
import { getChainById } from "./../../helpers/networks";
import { Protocol, ProtocolType } from "./../../types/protocol";
import { ProtocolTypeIcon } from "./../shared/type-icon";
import { useProtocolOverTimeConfig } from "../../hooks/useProtocolOverTimeConfig";
import { Countdown } from "../shared/Countdown";
import { useProtocolOverTimeLock } from "../../hooks/useProtocolOverTimeLock";

type OverviewTileProps = {
  protocol: Protocol;
};

export const OverviewTile = ({ protocol }: OverviewTileProps) => {
  const scheme = generateColorScheme(protocol.color || "#7c45eb");
  const navigate = useNavigate();

  const { data: dataOverTimeConfig } = useProtocolOverTimeConfig({
    address: protocol.address,
    chainId: protocol.chainId,
    enabled: protocol.type === ProtocolType.OVERTIME,
  });

  const { data: dataOverTimeLock } = useProtocolOverTimeLock({
    address: protocol.address,
    chainId: protocol.chainId,
    enabled: protocol.type === ProtocolType.OVERTIME,
  });

  return (
    <div
      className="group relative grid min-h-52 grid-cols-2 gap-6 rounded-lg border p-4 hover:cursor-pointer lg:p-6"
      style={{
        color: scheme?.readableTextColor,
        background: scheme?.gradientBackground,
        borderColor: scheme?.borderColor,
      }}
      onClick={() => {
        navigate(`/details/${protocol.address}`);
      }}
      key={protocol.address}
    >
      <div
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0, 0.1), rgba(0,0,0, 0.1)), radial-gradient(circle at center, #00000000 , #000000FF),  url(${
            protocol.heroImageUrl || "/hero-banner-placeholder.png"
          })`,
        }}
        className="absolute inset-0 rounded-lg bg-cover bg-center opacity-80 group-hover:opacity-60"
      />
      {protocol.chainId && getChainById(protocol.chainId).testnet && (
        <span className="text-xs bg-yieldz-light-500/30 text-yieldz-light-500/80 dark:bg-yieldz-dark-600/80 dark:text-yieldz-light-500/50 px-2 py-1 rounded-bl-lg rounded-tr-lg absolute top-0 right-0">
          testnet
        </span>
      )}
      <div className="relative z-10 col-span-2">
        <div className="flex flex-row gap-4">
          {Boolean(protocol.logoImageUrl || protocol.stakingToken.imageUrl) ? (
            <img
              src={
                protocol.logoImageUrl || protocol.stakingToken.imageUrl || ""
              }
              width={64}
              height={64}
              alt="as"
              className="rounded-full"
            />
          ) : (
            <span className="flex size-16 flex-row items-center justify-center rounded-full bg-yieldz-light-500 text-3xl text-yieldz-800 dark:bg-yieldz-contrast-500">
              {protocol.stakingToken.symbol && protocol.stakingToken.symbol[0]}
            </span>
          )}
          <div className="flex flex-col">
            <span className="flex flex-row items-center gap-2 text-2xl">
              <span className="font-bold">{protocol.stakingToken.symbol}</span>{" "}
              <ProtocolTypeIcon type={protocol.type} />
              {dataOverTimeConfig && (
                <span className="text-xs">
                  {!dataOverTimeConfig.getStatus.isOpened && (
                    <span className="bg-yellow-600 px-3 py-1 rounded-badge">
                      upcoming
                    </span>
                  )}
                  {dataOverTimeConfig.getStatus.isOpened &&
                    !dataOverTimeConfig.getStatus.isStarted && (
                      <span className="bg-blue-600 px-3 py-1 rounded-badge">
                        deposit
                      </span>
                    )}
                  {dataOverTimeConfig.getStatus.isStarted && (
                    <span className="bg-green-700 px-3 py-1 rounded-badge">
                      running
                    </span>
                  )}
                </span>
              )}
            </span>
            <span>on {getChainById(protocol.chainId).name}</span>
          </div>
        </div>
      </div>
      <div className="relative z-10 col-span-2 flex flex-col justify-end gap-2 rounded-lg bg-yieldz-light-500/50 p-2 dark:bg-yieldz-light-500/20">
        <span className="w-full text-xs opacity-75">You can earn</span>
        <span className="flex flex-row items-center gap-2">
          {protocol.rewardToken.imageUrl ? (
            <img
              src={protocol.rewardToken.imageUrl}
              width={24}
              height={24}
              alt="as"
              className="rounded-full"
            />
          ) : (
            <span className="flex size-6 flex-row items-center justify-center rounded-full bg-yieldz-light-500 text-sm text-yieldz-800 dark:bg-yieldz-contrast-500">
              {protocol.rewardToken.symbol && protocol.rewardToken.symbol[0]}
            </span>
          )}
          <span className="font-bold">{protocol.rewardToken.symbol}</span>
        </span>
      </div>
      {/* <div className="flex flex-col">
        <span
          style={{
            color: scheme?.secondaryTextColor,
          }}
          className="w-full text-xs"
        >
          Rewarded
        </span>
        <span className="text-lg">
          {toReadableNumber(protocol.rewards, protocol.rewardToken.decimals, {
            compact: true,
          })}
        </span>
      </div> */}

      <div
        className={`relative z-10 ${
          (!dataOverTimeLock || !dataOverTimeLock.timeEnd) && "col-span-2"
        } flex flex-col justify-end rounded-lg bg-yieldz-light-500/50 p-2 dark:bg-yieldz-light-500/20`}
      >
        <span className="w-full text-xs opacity-75">APY</span>
        <span className="text-2xl">
          {protocol.apy
            ? +protocol.apy > 1000000
              ? `>1000000%`
              : `${protocol.apy}%`
            : "n/a"}
        </span>
      </div>

      {dataOverTimeLock && dataOverTimeLock.timeEnd > 0 && (
        <div className="relative z-10 flex flex-col justify-end rounded-lg bg-yieldz-light-500/50 p-2 dark:bg-yieldz-light-500/20">
          <span className="w-full text-xs opacity-75">Ends</span>
          <span className="text-2xl">
            <Countdown
              tsNow={Date.now()}
              tsEnd={dataOverTimeLock.timeEnd * 1000}
            />
          </span>
        </div>
      )}
      {/* <div
        className="relative z-10 flex flex-col justify-end rounded-lg p-2"
        style={{ backgroundColor: `${scheme?.secondaryTextColor}33` }}
      >
        <span
          style={
            {
              // color: scheme?.secondaryTextColor,
            }
          }
          className="w-full text-xs opacity-75"
        >
          TVL
        </span>
        <span className="text-2xl">
          {protocol.tvl
            ? `$${toReadableNumber(protocol.tvl, 0, {
                compact: true,
              })}`
            : `n/a`}
        </span>
      </div> */}
    </div>
  );
};
