import { useCallback, useEffect } from "react";
import { toast } from "react-toastify";
import { isAddressEqual } from "viem";
import { Tile } from "../layout/tile";
import { Button } from "../shared/Button";
import { formatCompactNumber, toReadableNumber } from "./../../helpers/numbers";
import { useAccount } from "./../../hooks/useAccount";
import { useClaimRewards } from "./../../hooks/useClaimRewards";
import { useProtocolDetails } from "./../../hooks/useProtocolDetails";
import { useRestakeRewards } from "./../../hooks/useRestakeRewards";
import {
  ActionTypes,
  useDetailsStateContext,
} from "./../../state/details/DetailsStateProvider";
import { LineChart } from "./stats/LineChart";

export const DetailsStats = () => {
  const { isConnected, address } = useAccount();
  const { state, dispatch } = useDetailsStateContext();
  const {
    onchain: { refetch: refetchOnChain },
  } = useProtocolDetails();

  //
  // hooks
  //

  const claim = useClaimRewards({
    address: state.protocol?.address!,
    chainId: state.protocol?.chainId!,
    receiver: address!,
    enabled: Boolean(
      state.walletRewards && state.walletRewards > 0n && state.protocol
    ),
  });

  const restake = useRestakeRewards({
    address: state.protocol?.address!,
    chainId: state.protocol?.chainId!,
    enabled: Boolean(
      state.walletRewards &&
        state.walletRewards > 0n &&
        state.protocol &&
        isAddressEqual(
          state.protocol.rewardToken.address,
          state.protocol.stakingToken.address
        )
    ),
  });

  //
  // handlers
  //

  const handleClaim = useCallback(() => {
    claim.write && claim.write();
  }, [claim.write]);

  const handleRestake = useCallback(() => {
    restake.write && restake.write();
  }, [restake.write]);

  useEffect(() => {
    if (claim.execution.isSuccess) {
      toast.success("🚀 successfully claimed");
      refetchOnChain && refetchOnChain();
      dispatch({ type: ActionTypes.ReloadWalletData });
    }
  }, [claim.execution.isSuccess]);

  useEffect(() => {
    if (restake.execution.isSuccess) {
      toast.success("🚀 successfully restaked");
      refetchOnChain && refetchOnChain();
      dispatch({ type: ActionTypes.ReloadWalletData });
    }
  }, [restake.execution.isSuccess]);

  if (!state.protocol) return <></>;

  return (
    <div className="grid grid-cols-6 gap-8">
      <Tile className="col-span-3 flex flex-col gap-2">
        <span className="w-full text-xs">
          Your staked {state.protocol.stakingToken.symbol}
        </span>
        <span className="text-3xl">
          {toReadableNumber(
            state.walletStaked,
            state.protocol.stakingToken.decimals,
            { compact: true }
          )}
        </span>
      </Tile>

      <Tile className="col-span-3 flex flex-col gap-2">
        <span className="w-full text-xs">
          Your earned {state.protocol.rewardToken.symbol}
        </span>
        <span className="text-3xl">
          {toReadableNumber(
            state.walletEarned,
            state.protocol.rewardToken.decimals,
            { compact: true }
          )}
        </span>
      </Tile>

      <Tile className="col-span-6 flex flex-col gap-2">
        <span className="w-full text-xs">
          Unclaimed {state.protocol.rewardToken.symbol}
        </span>
        <span className="text-3xl">
          {toReadableNumber(
            state.walletRewards,
            state.protocol.rewardToken.decimals,
            { compact: true }
          )}
        </span>
        <Button
          onClick={handleClaim}
          disabled={
            !isConnected ||
            state.walletRewards === 0n ||
            claim.execution.isPending
          }
          className="mt-2 !p-2 !text-xl"
        >
          {claim.execution.isPending && <span>Open wallet to confirm...</span>}

          {!claim.execution.isPending && (
            <span>Claim {state.protocol.rewardToken.symbol}</span>
          )}
        </Button>
        {Boolean(
          state.walletRewards &&
            state.walletRewards > 0n &&
            state.protocol &&
            isAddressEqual(
              state.protocol.rewardToken.address,
              state.protocol.stakingToken.address
            )
        ) && (
          <Button
            onClick={handleRestake}
            disabled={restake.execution.isPending}
            className="mt-2 !p-2 !text-xl"
          >
            {restake.execution.isPending ? (
              <span>Open wallet to confirm...</span>
            ) : (
              <span>Restake</span>
            )}
          </Button>
        )}
      </Tile>

      <Tile className="col-span-3 flex flex-col gap-2">
        <span className="w-full text-xs">
          Total Staked {state.protocol.stakingToken.symbol}
        </span>
        <span className="text-3xl">
          {toReadableNumber(
            state.staked,
            state.protocol.stakingToken.decimals,
            { compact: true }
          )}
        </span>
      </Tile>
      <Tile className="col-span-3 flex flex-col gap-2">
        <span className="w-full text-xs">
          Total Earned {state.protocol.rewardToken.symbol}
        </span>
        <span className="text-3xl">
          {toReadableNumber(
            state.rewards,
            state.protocol.rewardToken.decimals,
            { compact: true }
          )}
        </span>
      </Tile>
      <Tile className="col-span-6 flex flex-col gap-2">
        <span className="w-full font-bold">APY</span>
        <div>
          {state.isLoadingChartDataAPY ? (
            <div className="flex h-[300px] w-full flex-row items-center justify-center gap-4 py-2">
              <span className="loading loading-spinner loading-sm"></span>{" "}
              Loading APY Chart
            </div>
          ) : !state.chartDataAPY || !Object.keys(state.chartDataAPY).length ? (
            <span>No data available yet</span>
          ) : (
            <LineChart
              xAxis={[
                {
                  data: Object.keys(state.chartDataAPY).map((k) => Number(k)),
                  scaleType: "point",
                  valueFormatter: (val, context) => {
                    const d = new Date(Number(val) * 1000);
                    return context.location == "tick"
                      ? d.toLocaleString(navigator.language, {
                          hour: "2-digit",
                        })
                      : d.toLocaleString(navigator.language, {
                          month: "long",
                          day: "2-digit",
                          year: "numeric",
                          hour: "numeric",
                        });
                  },
                },
              ]}
              yAxis={[
                {
                  valueFormatter: (val) => `${formatCompactNumber(val)} %`,
                },
              ]}
              series={[
                {
                  data: Object.keys(state.chartDataAPY).map((k: any) =>
                    Number(state.chartDataAPY![k])
                  ),
                  valueFormatter: (val) =>
                    val === null ? "" : `${toReadableNumber(val)} %`,
                },
              ]}
            />
          )}
        </div>
      </Tile>
      <Tile className="col-span-6 flex flex-col gap-2">
        <span className="w-full font-bold">
          Staked {state.protocol.stakingToken.symbol}
        </span>
        <div>
          {state.isLoadingChartDataStaked ? (
            <div className="flex h-[300px] w-full flex-row items-center justify-center gap-4 py-2">
              <span className="loading loading-spinner loading-sm"></span>{" "}
              Loading Staked Chart
            </div>
          ) : !state.chartDataStaked ||
            !Object.keys(state.chartDataStaked).length ? (
            <span>No data available yet</span>
          ) : (
            <LineChart
              xAxis={[
                {
                  data: Object.keys(state.chartDataStaked).map((k) =>
                    Number(k)
                  ),
                  scaleType: "point",
                  valueFormatter: (val, context) => {
                    const d = new Date(Number(val) * 1000);
                    return context.location == "tick"
                      ? d.toLocaleString(navigator.language, {
                          hour: "2-digit",
                        })
                      : d.toLocaleString(navigator.language, {
                          month: "long",
                          day: "2-digit",
                          year: "numeric",
                          hour: "numeric",
                        });
                  },
                },
              ]}
              yAxis={[
                {
                  valueFormatter: (val) => `${formatCompactNumber(val)}`,
                },
              ]}
              series={[
                {
                  data: Object.keys(state.chartDataStaked).map((k: any) =>
                    Number(state.chartDataStaked![k])
                  ),
                  valueFormatter: (val) =>
                    val === null ? "" : `${toReadableNumber(val)}`,
                },
              ]}
            />
          )}
        </div>
      </Tile>
      <Tile className="col-span-6 flex flex-col gap-2">
        <span className="w-full font-bold">Stakers</span>
        <div>
          {state.isLoadingChartDataStakers ? (
            <div className="flex h-[300px] w-full flex-row items-center justify-center gap-4 py-2">
              <span className="loading loading-spinner loading-sm"></span>{" "}
              Loading Stakers Chart
            </div>
          ) : !state.chartDataStakers ||
            !Object.keys(state.chartDataStakers).length ? (
            <span>No data available yet</span>
          ) : (
            <LineChart
              xAxis={[
                {
                  data: Object.keys(state.chartDataStakers).map((k) =>
                    Number(k)
                  ),
                  scaleType: "point",
                  valueFormatter: (val, context) => {
                    const d = new Date(Number(val) * 1000);
                    return context.location == "tick"
                      ? d.toLocaleString(navigator.language, {
                          hour: "2-digit",
                        })
                      : d.toLocaleString(navigator.language, {
                          month: "long",
                          day: "2-digit",
                          year: "numeric",
                          hour: "numeric",
                        });
                  },
                },
              ]}
              yAxis={[
                {
                  valueFormatter: (val) => `${formatCompactNumber(val)}`,
                },
              ]}
              series={[
                {
                  data: Object.keys(state.chartDataStakers).map((k: any) =>
                    Number(state.chartDataStakers![k])
                  ),
                },
              ]}
            />
          )}
        </div>
      </Tile>
    </div>
  );
};
