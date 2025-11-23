import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { fetchFeeForChain } from "../helpers/api/protocols";

export const useGetReferralFee = (chainId: number) => {
  const [data, setData] = useState(0n);

  const {
    isLoading,
    isSuccess,
    data: queryData,
    ...rest
  } = useQuery({
    queryKey: ["referralFee", chainId],
    staleTime: 36e5,
    queryFn: async () => fetchFeeForChain(chainId),
  });

  useEffect(() => {
    if (!isLoading && isSuccess && queryData) {
      queryData
        .clone()
        .json()
        .then(({ fee }: { fee: string }) => {
          setData(BigInt(fee));
        });
    }
  }, [isLoading, isSuccess, queryData]);

  return { isLoading, isSuccess, data, ...rest };
};
