import abi from "./../abis/staking-over-time-reward.abi.json";
import { Abi, Address } from "viem";
import { useReadContracts } from "wagmi";

type Status = {
  isAnnounced: boolean;
  isOpened: boolean;
  isStarted: boolean;
  isFinished: boolean;
  isPurgePossible: boolean;
};

type useProtocolOverTimeConfigProps = {
  chainId: number;
  address: Address;
  enabled?: boolean;
};
export const useProtocolOverTimeConfig = ({
  address,
  chainId,
  enabled = true,
}: useProtocolOverTimeConfigProps) =>
  useReadContracts({
    scopeKey: ["overtimeconfig", address, chainId].join("-"),
    contracts: [
      { address, chainId, abi: [...abi] as Abi, functionName: "rewardToken" },
      { address, chainId, abi: [...abi] as Abi, functionName: "totalRewards" },
      { address, chainId, abi: [...abi] as Abi, functionName: "lockPeriod" },
      { address, chainId, abi: [...abi] as Abi, functionName: "getStatus" },
    ],
    query: {
      enabled: enabled && Boolean(address && chainId),
      select: ([rewardToken, totalRewards, lockPeriod, getStatus]) => ({
        rewardToken: (rewardToken.status === "success"
          ? rewardToken.result
          : "") as Address,
        totalRewards: (totalRewards.status === "success"
          ? totalRewards.result
          : 0n) as bigint,
        lockPeriod: (lockPeriod.status === "success"
          ? lockPeriod.result
          : 0n) as bigint,
        getStatus: (getStatus.status === "success"
          ? getStatus.result
          : {
              isAnnounced: false,
              isFinished: false,
              isOpened: false,
              isPurgePossible: false,
              isStarted: false,
            }) as Status,
      }),
    },
  });
