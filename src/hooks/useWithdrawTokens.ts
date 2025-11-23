import stakingAbi from "./../abis/staking-simple.abi.json";
import { isUndefined } from "lodash";
import { Abi, Address } from "viem";
import { useExecuteFunction } from "./useExecuteFunction";
import { useGetReferralFee } from "./useReferralFee";

type useWithdrawTokensProps = {
  address: Address;
  chainId: number;
  amount: bigint;
  staker: Address;
};

export const useWithdrawTokens = ({
  address,
  chainId,
  amount,
  staker,
}: useWithdrawTokensProps) => {
  const fee = useGetReferralFee(chainId);
  return useExecuteFunction({
    address,
    chainId,
    abi: [...stakingAbi] as Abi,
    functionName: "withdraw",
    args: [
      staker,
      amount,
      fee && fee.data ? [import.meta.env.VITE_REFERRAL_ADDRESS] : [],
    ],
    eventNames: ["Update"],
    account: staker,
    enabled:
      !isUndefined(amount) &&
      typeof amount == "bigint" &&
      amount > 0n &&
      fee.isSuccess,
    ...(fee && fee.data ? { value: fee.data } : {}),
  });
};
