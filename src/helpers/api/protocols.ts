import qs from "query-string";
import { Address } from "viem";
import apiUrl from "./api";

const endpoint = "protocols";

type FetchProtocolsProps = {
  page: number;
  searchTerm: string | null;
  networks: number[];
  apy: number | null;
  testnet?: boolean;
};

export const fetchProtocols = async ({
  apy,
  networks,
  page = 1,
  searchTerm,
  testnet = false,
}: FetchProtocolsProps) =>
  fetch(
    `${apiUrl}/${endpoint}?${qs.stringify(
      {
        page,
        networks,
        searchTerm,
        ...(apy ? { apy } : {}),
        ...(testnet ? { testnet } : {}),
      },
      {
        skipEmptyString: true,
        skipNull: true,
      }
    )}`
  );

export const fetchProtocol = async (address: Address) =>
  fetch(`${apiUrl}/${endpoint}/${address}`);

export const fetchProtocolNetworks = async () =>
  fetch(`${apiUrl}/${endpoint}/networks`);

export const fetchProtocolTypes = async (chainId: number) =>
  fetch(`${apiUrl}/${endpoint}/types/${chainId}`);

export const bumpProtocol = async (chainId: number, txHash: Address) =>
  fetch(`${apiUrl}/${endpoint}/bump/${chainId}/${txHash}`);

export const fetchFeeForChain = async (chainId: number) =>
  fetch(`${apiUrl}/${endpoint}/fee/${chainId}`);
