import { Abi, Address } from "viem";
import stakingAbi from "./../abis/staking-simple.abi.json";
import { isAddress } from "./../helpers/addresses";
import { useExecuteFunctionWithTokenTransfer } from "./useExecuteFunctionWithTokenTransfer";
import { useGetReferralFee } from "./useReferralFee";

type useDepositTokensProps = {
  address: Address;
  chainId: number;
  token: Address;
  amount: bigint;
  staker: Address;
};

export const useDepositTokens = ({
  address,
  chainId,
  token,
  amount,
  staker,
}: useDepositTokensProps) => {
  const fee = useGetReferralFee(chainId);
  return useExecuteFunctionWithTokenTransfer({
    address,
    chainId,
    abi: [...stakingAbi] as Abi,
    functionName: "deposit",
    args: [
      staker,
      amount,
      amount,
      fee && fee.data ? [import.meta.env.VITE_REFERRAL_ADDRESS] : [],
    ],
    eventNames: ["Update"],
    transferAmount: amount,
    transferToken: token,
    account: staker,
    enabled: Boolean(amount > 0n && isAddress(token)) && fee.isSuccess,
    ...(fee && fee.data ? { value: fee.data } : {}),
  });
};
